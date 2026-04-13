#!/usr/bin/env python3
"""
Standalone scraper for academic_events.

Pipeline per faculty:
  1. Fetch source (HTML/xlsx/PDF)
  2. Parse into list of events
  3. DELETE existing events for that faculty
  4. INSERT new events

Usage:
  python3 scrape_academic_events.py                   # run all faculties
  python3 scrape_academic_events.py fadu              # only FADU
  python3 scrape_academic_events.py derecho economicas

Requires:
  - MySQL credentials in ~/.my.cnf (with [client] section)
  - Python deps: requests, beautifulsoup4, openpyxl, lxml
"""
import sys
import os
import re
import subprocess
import datetime as dt
from pathlib import Path
from typing import Any

try:
    import requests
    from bs4 import BeautifulSoup
    import openpyxl
except ImportError:
    print("Missing deps. Run: pip3 install --user requests beautifulsoup4 openpyxl lxml")
    sys.exit(1)

# ============================================================================
# Config
# ============================================================================
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
HEADERS = {"User-Agent": UA, "Accept-Language": "es-AR,es;q=0.9,en;q=0.8"}
TIMEOUT = 30
CACHE_DIR = Path("/tmp/cal_sources")
CACHE_DIR.mkdir(exist_ok=True)

MYSQL_BIN = "/opt/homebrew/opt/mysql-client/bin/mysql"
MY_CNF = str(Path.home() / ".my.cnf")
DB_NAME = "defaultdb"

FACULTIES = {
    "fadu": {
        "faculty_id": 1,
        "url": "https://www.fadu.uba.ar/wp-content/uploads/2026/02/Calendario-Academico-ARQ-2026.xlsx",
    },
    "derecho": {
        "faculty_id": 2,
        "url": "https://www.derecho.uba.ar/academica/calendario_academico-2026.php",
    },
    "ingenieria": {
        "faculty_id": 3,
        "url": "https://www.fi.uba.ar/estudiantes/calendario-academico",
    },
    "medicina": {
        "faculty_id": 4,
        "url": "https://www.fmed.uba.ar/direccion-de-licenciaturas-y-tecnicaturas/calendario-academico-2026",
    },
    "economicas": {
        "faculty_id": 6,
        "url": "https://economicas.uba.ar/calendario-academico-2026/",
    },
}

# ============================================================================
# Utilities
# ============================================================================
SPANISH_MONTHS = {
    "enero": 1, "febrero": 2, "marzo": 3, "abril": 4, "mayo": 5, "junio": 6,
    "julio": 7, "agosto": 8, "septiembre": 9, "setiembre": 9, "octubre": 10,
    "noviembre": 11, "diciembre": 12,
}


def fetch(url: str, cache_name: str, binary: bool = False) -> bytes | str:
    """Fetch URL with caching in /tmp/cal_sources/<cache_name>."""
    cached = CACHE_DIR / cache_name
    if cached.exists() and cached.stat().st_mtime > (dt.datetime.now().timestamp() - 3600):
        return cached.read_bytes() if binary else cached.read_text(errors="replace")
    r = requests.get(url, headers=HEADERS, timeout=TIMEOUT)
    r.raise_for_status()
    if binary:
        cached.write_bytes(r.content)
        return r.content
    # Handle encoding: try utf-8 first, fall back to latin-1
    content = r.content
    try:
        text = content.decode("utf-8")
    except UnicodeDecodeError:
        text = content.decode("latin-1")
    cached.write_text(text)
    return text


def parse_spanish_date(text: str, ref_year: int = 2026) -> str | None:
    """
    Parse Spanish date formats. Returns ISO YYYY-MM-DD or None.
    Handles:
      - "5 de diciembre de 2025"
      - "viernes 5 de diciembre de 2025"
      - "12/03/2026"
      - "03/07" (with ref_year)
      - "DD/MM/YYYY"
    """
    if not text:
        return None
    text = text.strip().lower()
    # DD/MM/YYYY or DD/MM/YY
    m = re.search(r"\b(\d{1,2})[/\-](\d{1,2})[/\-](\d{2,4})\b", text)
    if m:
        d, mo, y = int(m.group(1)), int(m.group(2)), int(m.group(3))
        if y < 100:
            y += 2000
        if 1 <= d <= 31 and 1 <= mo <= 12:
            return f"{y:04d}-{mo:02d}-{d:02d}"
    # DD/MM without year
    m = re.search(r"\b(\d{1,2})[/\-](\d{1,2})\b", text)
    if m and "de" not in text[max(0, m.start()-3):m.end()+3]:
        d, mo = int(m.group(1)), int(m.group(2))
        if 1 <= d <= 31 and 1 <= mo <= 12:
            return f"{ref_year:04d}-{mo:02d}-{d:02d}"
    # "5 de diciembre de 2025" or "5 de diciembre"
    m = re.search(
        r"\b(\d{1,2})\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)(?:\s+de\s+(\d{4}))?",
        text,
    )
    if m:
        d = int(m.group(1))
        mo = SPANISH_MONTHS[m.group(2)]
        y = int(m.group(3)) if m.group(3) else ref_year
        if 1 <= d <= 31:
            return f"{y:04d}-{mo:02d}-{d:02d}"
    return None


def db_exec(sql: str) -> str:
    """Execute SQL via mysql client. Returns stdout."""
    r = subprocess.run(
        [MYSQL_BIN, f"--defaults-file={MY_CNF}", "-D", DB_NAME, "-e", sql],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        raise RuntimeError(f"MySQL error: {r.stderr}")
    return r.stdout


def db_bulk_replace(faculty_id: int, events: list[dict]) -> int:
    """DELETE all events for faculty, then INSERT new ones. Returns inserted count."""
    if not events:
        print(f"  No events to insert for faculty {faculty_id}")
        return 0

    def q(s: Any) -> str:
        if s is None:
            return "NULL"
        s = str(s).replace("'", "''").replace("\\", "\\\\")
        return f"'{s}'"

    values = []
    for e in events:
        values.append(
            f"({faculty_id}, {q(e['title'])}, {q(e['event_type'])}, "
            f"{q(e['start_date'])}, {q(e.get('end_date'))}, "
            f"{q(e.get('description'))}, {q(e.get('source_url'))})"
        )

    sql = (
        "START TRANSACTION;\n"
        f"DELETE FROM academic_events WHERE faculty_id = {faculty_id};\n"
        "INSERT INTO academic_events (faculty_id, title, event_type, start_date, end_date, description, source_url) VALUES\n"
        + ",\n".join(values) + ";\n"
        "COMMIT;"
    )
    db_exec(sql)
    return len(events)


# ============================================================================
# Parsers
# ============================================================================
def parse_fadu() -> list[dict]:
    """
    FADU: xlsx with one sheet per exam period + one sheet for cursadas.
    Extract high-level events:
      - 1er cuatri start/end
      - 2do cuatri start/end
      - 5-6 exam periods (Mayo, Julio, Sep, Dic, Feb1, Feb2)
    """
    url = FACULTIES["fadu"]["url"]
    content = fetch(url, "fadu.xlsx", binary=True)
    xlsx_path = CACHE_DIR / "fadu.xlsx"
    xlsx_path.write_bytes(content)
    wb = openpyxl.load_workbook(xlsx_path, data_only=True)

    events = []

    # === Cursadas from "Calendario Académico" sheet ===
    if "Calendario Académico" in wb.sheetnames:
        ws = wb["Calendario Académico"]
        # Scan all data cells, collect min/max dates per cuatrimestre heuristically
        # Cols 2,3 typically have 1er cuatri start/end; cols 8,9 have 2do cuatri
        start1, end1, start2, end2 = [], [], [], []
        for row in ws.iter_rows(min_row=4, values_only=True):
            for i, val in enumerate(row):
                if isinstance(val, dt.datetime):
                    d = val.date()
                    if d.year == 2026:
                        if d.month <= 7:  # 1er cuatri
                            if d.month <= 4:
                                start1.append(d)
                            else:
                                end1.append(d)
                        elif d.month >= 8 and d.month <= 12:  # 2do cuatri
                            if d.month <= 9:
                                start2.append(d)
                            else:
                                end2.append(d)
        if start1 and end1:
            events.append({
                "title": "Inicio de cursada 1er cuatrimestre",
                "event_type": "classes",
                "start_date": min(start1).isoformat(),
                "end_date": None,
                "description": "Comienzo del primer cuatrimestre",
                "source_url": url,
            })
            events.append({
                "title": "Fin de cursada 1er cuatrimestre",
                "event_type": "classes",
                "start_date": max(end1).isoformat(),
                "end_date": None,
                "description": "Última semana del primer cuatrimestre",
                "source_url": url,
            })
        if start2 and end2:
            events.append({
                "title": "Inicio de cursada 2do cuatrimestre",
                "event_type": "classes",
                "start_date": min(start2).isoformat(),
                "end_date": None,
                "description": "Comienzo del segundo cuatrimestre",
                "source_url": url,
            })
            events.append({
                "title": "Fin de cursada 2do cuatrimestre",
                "event_type": "classes",
                "start_date": max(end2).isoformat(),
                "end_date": None,
                "description": "Última semana del segundo cuatrimestre",
                "source_url": url,
            })

    # === Exam periods from per-month sheets ===
    month_sheets = [s for s in wb.sheetnames if s.strip() != "Calendario Académico"]
    for sheet_name in month_sheets:
        ws = wb[sheet_name]
        header_lines = []
        for row in ws.iter_rows(min_row=1, max_row=5, values_only=True):
            for val in row:
                if isinstance(val, str) and val.strip():
                    header_lines.append(val.strip())
        header_text = " | ".join(header_lines)
        is_libre = "libre" in header_text.lower()

        # Extract inscription dates: "Inscripción a Examen: DD y DD/MM[/YYYY]"
        insc_match = re.search(
            r"Inscripci[oó]n a Examen:\s*(\d{1,2})\s*y\s*(\d{1,2})[/\-](\d{1,2})(?:[/\-](\d{4}))?",
            header_text, re.IGNORECASE,
        )
        # Extract exam period: "Exámenes: del DD al DD/MM[/YYYY]"
        exam_match = re.search(
            r"Ex[aá]menes:\s*del\s*(\d{1,2})\s*al\s*(\d{1,2})[/\-](\d{1,2})(?:[/\-](\d{4}))?",
            header_text, re.IGNORECASE,
        )

        year = 2026
        if "2027" in header_text:
            year = 2027

        if insc_match:
            d1, d2, mo, y = insc_match.groups()
            y = int(y) if y else year
            events.append({
                "title": f"Inscripción a exámenes {sheet_name.strip()}",
                "event_type": "inscription",
                "start_date": f"{y:04d}-{int(mo):02d}-{int(d1):02d}",
                "end_date": f"{y:04d}-{int(mo):02d}-{int(d2):02d}",
                "description": f"Período de inscripción para exámenes de {sheet_name.strip()}",
                "source_url": url,
            })
        if exam_match:
            d1, d2, mo, y = exam_match.groups()
            y = int(y) if y else year
            events.append({
                "title": f"Exámenes {'libres ' if is_libre else ''}{sheet_name.strip()}",
                "event_type": "exams_libre" if is_libre else "exams",
                "start_date": f"{y:04d}-{int(mo):02d}-{int(d1):02d}",
                "end_date": f"{y:04d}-{int(mo):02d}-{int(d2):02d}",
                "description": f"Período de exámenes {'libres ' if is_libre else 'regulares '}de {sheet_name.strip()}",
                "source_url": url,
            })

    return events


def parse_derecho() -> list[dict]:
    """
    Derecho: HTML with dates in Spanish prose ("jueves 5 de febrero de 2026").
    Strategy: find section headers + following dates, label by section keyword.
    """
    url = FACULTIES["derecho"]["url"]
    text = fetch(url, "derecho.html")
    soup = BeautifulSoup(text, "lxml")
    for tag in soup(["script", "style", "nav", "header", "footer"]):
        tag.decompose()

    events = []

    # Walk through strong/bold labels and following text
    for el in soup.find_all(["strong", "b"]):
        label = el.get_text(strip=True).lower().rstrip(":")
        # Get the text after this label (sibling text until next strong/break)
        after_text = ""
        nxt = el.next_sibling
        count = 0
        while nxt and count < 8:
            if hasattr(nxt, "get_text"):
                after_text += " " + nxt.get_text(" ", strip=True)
            else:
                after_text += " " + str(nxt)
            nxt = nxt.next_sibling if hasattr(nxt, "next_sibling") else None
            count += 1
        after_text = re.sub(r"\s+", " ", after_text).strip()

        if not any(kw in label for kw in [
            "inscripci", "ciclo de clases", "dictado", "publicaci",
            "ingresantes", "renuncias", "inicio curso", "fin de",
            "ex[aá]menes", "curso"
        ]):
            continue

        # Try to find 1 or 2 dates in after_text
        date1 = parse_spanish_date(after_text, ref_year=2026)
        # Try to find a second date after "al"
        date2 = None
        al_match = re.search(r"al\s+(.*?)$", after_text)
        if al_match:
            date2 = parse_spanish_date(al_match.group(1), ref_year=2026)

        if not date1:
            continue

        # Categorize
        event_type = "inscription"
        if "ciclo de clases" in label or "dictado" in label:
            event_type = "classes"
        elif "ex" in label and "libre" in label:
            event_type = "exams_libre"
        elif "ex" in label:
            event_type = "exams"
        elif "curso" in label and "verano" in label:
            event_type = "intensive"
        elif "curso" in label and "invierno" in label:
            event_type = "intensive"

        title = el.get_text(strip=True).rstrip(":")
        events.append({
            "title": title[:255],
            "event_type": event_type,
            "start_date": date1,
            "end_date": date2,
            "description": after_text[:500] if len(after_text) > 10 else None,
            "source_url": url,
        })

    # Deduplicate by (title, start_date)
    seen = set()
    deduped = []
    for e in events:
        key = (e["title"], e["start_date"])
        if key not in seen:
            seen.add(key)
            deduped.append(e)
    return deduped


def _parse_date_range(line: str, ref_year: int = 2026) -> tuple[str, str | None] | None:
    """Parse 'del DD/MM[/YYYY] al DD/MM[/YYYY]' or 'DD/MM/YYYY al DD/MM/YYYY'. Returns (start, end)."""
    m = re.search(
        r"(\d{1,2})/(\d{1,2})(?:/(\d{2,4}))?\s+al\s+(\d{1,2})/(\d{1,2})(?:/(\d{2,4}))?",
        line, re.I,
    )
    if m:
        d1, m1, y1, d2, m2, y2 = m.groups()
        y1 = int(y1) if y1 else ref_year
        y2 = int(y2) if y2 else y1
        return (
            f"{y1:04d}-{int(m1):02d}-{int(d1):02d}",
            f"{y2:04d}-{int(m2):02d}-{int(d2):02d}",
        )
    return None


def _classify(label: str) -> str:
    low = label.lower()
    if "libre" in low:
        return "exams_libre"
    if "ex" in low and ("men" in low or "parc" in low):
        return "exams"
    if any(k in low for k in ["intensiv", "verano", "invierno"]):
        return "intensive"
    if any(k in low for k in ["clase", "cursad", "dictado", "ciclo"]):
        return "classes"
    if "inscripci" in low or "publicaci" in low or "resultado" in low:
        return "inscription"
    return "classes"


def _label_date_walker(lines: list[str], source_url: str, ref_year: int = 2026) -> list[dict]:
    """
    Walk through lines. For each line ending in ':', look ahead 1-3 lines
    for a date (range or single) and build an event with label+date.
    """
    events = []
    n = len(lines)
    for i, line in enumerate(lines):
        label = line.strip().rstrip(":").strip()
        if not label or len(label) > 200:
            continue
        if not (line.endswith(":") or (i + 1 < n and lines[i + 1].strip().startswith(("Jueves", "Viernes", "Lunes", "Martes", "Miércoles", "Sábado", "Domingo", "del ", "desde ", "a partir ")))):
            continue
        # Look ahead up to 3 lines for a date
        for ahead in range(1, 4):
            if i + ahead >= n:
                break
            candidate = lines[i + ahead].strip()
            if not candidate or candidate.endswith(":"):
                continue
            # Try range
            rng = _parse_date_range(candidate, ref_year)
            if rng:
                events.append({
                    "title": label[:255],
                    "event_type": _classify(label),
                    "start_date": rng[0],
                    "end_date": rng[1],
                    "description": candidate[:500],
                    "source_url": source_url,
                })
                break
            # Try "desde el X hasta el Y" (Spanish range)
            m = re.search(
                r"desde\s+el\s+(.+?)\s+hasta\s+el\s+(.+?)(?:,|\.|$)",
                candidate, re.I,
            )
            if m:
                d1 = parse_spanish_date(m.group(1), ref_year)
                d2 = parse_spanish_date(m.group(2), ref_year)
                if d1:
                    events.append({
                        "title": label[:255],
                        "event_type": _classify(label),
                        "start_date": d1,
                        "end_date": d2,
                        "description": candidate[:500],
                        "source_url": source_url,
                    })
                    break
            # Try single date
            d = parse_spanish_date(candidate, ref_year)
            if d:
                events.append({
                    "title": label[:255],
                    "event_type": _classify(label),
                    "start_date": d,
                    "end_date": None,
                    "description": candidate[:500],
                    "source_url": source_url,
                })
                break
    # Deduplicate
    seen = set()
    out = []
    for e in events:
        key = (e["title"][:80], e["start_date"])
        if key not in seen:
            seen.add(key)
            out.append(e)
    return out


def parse_economicas() -> list[dict]:
    """
    Económicas: HTML with structured labels + dates on next lines.
    """
    url = FACULTIES["economicas"]["url"]
    text = fetch(url, "economicas.html")
    soup = BeautifulSoup(text, "lxml")
    for tag in soup(["script", "style", "nav", "header", "footer"]):
        tag.decompose()
    content = soup.get_text("\n", strip=True)
    lines = [l.strip() for l in content.split("\n") if l.strip()]
    return _label_date_walker(lines, url, ref_year=2026)


def parse_medicina() -> list[dict]:
    """
    Medicina: landing page has links to 2 sub-pages (inscripción carreras + materias).
    Fetch those and extract dates.
    """
    landing_url = FACULTIES["medicina"]["url"]
    text = fetch(landing_url, "medicina.html")
    soup = BeautifulSoup(text, "lxml")
    base = "https://www.fmed.uba.ar"

    events = []
    subpages = []
    for a in soup.find_all("a", href=True):
        href = a["href"]
        txt = a.get_text(strip=True)
        if "1o-cuatrimestre-2026" in href and "licenciaturas-y-tecnicaturas" in href:
            full = href if href.startswith("http") else base + href
            if full not in [s[0] for s in subpages]:
                subpages.append((full, txt))

    for url, label in subpages:
        try:
            sub_text = fetch(url, f"medicina_{hash(url) & 0xFFFF}.html")
        except Exception as e:
            print(f"  [medicina] Could not fetch {url}: {e}")
            continue
        sub_soup = BeautifulSoup(sub_text, "lxml")
        for tag in sub_soup(["script", "style", "nav", "header", "footer"]):
            tag.decompose()
        main = sub_soup.find("main") or sub_soup.find("article") or sub_soup.body
        if not main:
            continue
        sub_content = main.get_text("\n", strip=True)
        lines = [l.strip() for l in sub_content.split("\n") if l.strip()]
        events.extend(_label_date_walker(lines, url, ref_year=2026))

    # Deduplicate
    seen = set()
    deduped = []
    for e in events:
        key = (e["title"][:80], e["start_date"])
        if key not in seen:
            seen.add(key)
            deduped.append(e)
    return deduped


def parse_ingenieria() -> list[dict]:
    """
    Ingeniería: collapsible AJAX sections — content not in static HTML.
    STUB — returns no events. Needs JS rendering (Playwright) or manual entry.
    """
    print("  [ingenieria] WARNING: Ingeniería calendario is loaded via JS (collapsible sections).")
    print("  [ingenieria] Static HTML scraping returns 0 events. Use Playwright or manual entry.")
    return []


# ============================================================================
# Main dispatcher
# ============================================================================
PARSERS = {
    "fadu": parse_fadu,
    "derecho": parse_derecho,
    "economicas": parse_economicas,
    "medicina": parse_medicina,
    "ingenieria": parse_ingenieria,
}


def run_faculty(name: str) -> None:
    if name not in FACULTIES:
        print(f"Unknown faculty: {name}")
        return
    print(f"\n=== {name.upper()} ===")
    try:
        events = PARSERS[name]()
        print(f"  Parsed {len(events)} events")
        for e in events[:10]:
            print(f"    [{e['event_type']}] {e['start_date']}"
                  f"{' → '+e['end_date'] if e.get('end_date') else ''}"
                  f" — {e['title'][:80]}")
        if len(events) > 10:
            print(f"    ... ({len(events)-10} more)")

        if os.environ.get("DRY_RUN") == "1":
            print("  DRY_RUN=1 — skipping DB write")
            return

        faculty_id = FACULTIES[name]["faculty_id"]
        inserted = db_bulk_replace(faculty_id, events)
        print(f"  ✓ Inserted {inserted} events for faculty_id={faculty_id}")
    except Exception as e:
        print(f"  ✗ ERROR: {e}")
        import traceback
        traceback.print_exc()


def main():
    targets = sys.argv[1:] if len(sys.argv) > 1 else list(FACULTIES.keys())
    for name in targets:
        run_faculty(name)


if __name__ == "__main__":
    main()
