# Data Quality Issues — 2026-04-19

## 1. Prof. Ciencia Política (career 126): 16 nombres duplicados

Subjects loaded twice under different subject_categories (419 vs 421).
Each name appears in both categories with different IDs.

| Nombre | ID (cat 418/419) | ID (cat 421) |
|---|---|---|
| Economía | 2577, 2579 | 2600 |
| Teoría Política y Social I | 2580 | 2599 |
| Filosofía y Métodos de las Ciencias Sociales | 2582 | 2603 |
| Historia Contemporánea | 2583 | 2602 |
| Teoría Política y Social II | 2584 | 2601 |
| Filosofía | 2585 | 2612 |
| Historia Latinoamericana | 2586 | 2604 |
| Teoría y Derecho Constitucional | 2587 | 2610 |
| Historia Argentina | 2588 | 2609 |
| Teoría Política Contemporánea | 2589 | 2608 |
| Sociología Política | 2590 | 2611 |
| Teoría Sociológica | 2591 | 2605 |
| Sistemas Políticos Comparados | 2593 | 2617 |
| Opinión Pública | 2594 | 2616 |
| Administración y Políticas Públicas | 2595 | 2618 |
| Teoría de las Relaciones Internacionales | 2596 | 2615 |

**Action needed:** Merge duplicates (keep lower ID, remap subject_parents/opinions/user_subjects, delete higher ID).

## 2. Variación "Ciencia Política" vs "Ciencias Políticas" (5 no mapeables)

In Lic. Ciencia Política (career 124), subject "9. Metodología de la Investigación en Ciencias Políticas II" uses plural "Ciencias Políticas". In Prof. Ciencia Política (career 126), the equivalent is "Metodología de la Investigación en Ciencia Política II" (singular).

This mismatch prevented propagation of 5 correlatives:
- Sistemas Políticos Comparados → Metodología II
- Teoría de las Relaciones Internacionales → Metodología II
- Opinión Pública → Metodología II
- Administración y Políticas Públicas → Metodología II
- Política Latinoamericana → Metodología II

**Action needed:** Rename lic subject to singular "Ciencia Política" OR create manual correlatives for these 5.

## 3. Typos de encoding en Lic. Trabajo Social (career 121)

OCR/encoding issues in subject names (missing accents, lowercase L instead of I):

| Subject ID | Current Name | Correct Name |
|---|---|---|
| (multiple) | `Antropologia` | `Antropología` |
| (multiple) | `Economia` | `Economía` |
| (multiple) | `Sociologia` | `Sociología` |
| (multiple) | `Psicologia` | `Psicología` |
| (multiple) | `lntroduccion al Pensamiento Cientifico` | `Introducción al Pensamiento Científico` |
| (multiple) | `lntroduccion al Conocimiento de la Sociedad y Estado` | `Introducción al Conocimiento de la Sociedad y el Estado` |
| (multiple) | `Antropologia Soclal I` | `Antropología Social I` |
| (multiple) | `Psicologia lnstitucional` | `Psicología Institucional` |
| (multiple) | `Asignatura Electlva II` | `Asignatura Electiva II` |
| (multiple) | `Taller lV` | `Taller IV` |

**Action needed:** UPDATE subjects SET name = corrected WHERE name = current AND career matches.

## 4. Label con espacio trailing

| Subject ID | Current Label | Correct Label |
|---|---|---|
| 4094 | `"Materia "` (trailing space) | `"Materia"` |

**Action needed:** `UPDATE subjects SET label = TRIM(label) WHERE id = 4094`

## 5. Other pending typos (from previous audit)

| Subject ID | Current Name | Correct Name |
|---|---|---|
| 2277 | `Ciencias Politlcas` | `Ciencias Políticas` |
| 2279 | `Antropologia` | `Antropología` |

## 6. Filosofía y Letras (faculty_id=9): 4 carreras sin correlativas

Require manual loading from official plan at filo.uba.ar:

| Career ID | Carrera | Materias | % Correlativas |
|---|---|---|---|
| 168 | Lic. Ciencias de la Educación | 139 | 6% |
| 172 | Lic. en Historia | 24 | 17% |
| 165 | Tec. Bibliotecología | 20 | 15% |
| 173 | Lic. en Letras | 23 | 4% |

**Action needed:** Scrape correlatives from official plans at filo.uba.ar.

## 7. Exactas (faculty_id=8): 16 carreras placeholder vacías

Only 2 of 18 careers have subjects loaded:
- Lic. Biotecnología (146): 49 materias, 78% correlativas 🟢
- Lic. Cs. de Datos (148): 22 materias, 0% correlativas 🔴

The remaining 16 careers (IDs 147, 149-163) have 0 subjects — placeholders awaiting content.

| Career ID | Carrera | Status |
|---|---|---|
| 147 | Lic. Cs. Biológicas | ⬜ placeholder |
| 149 | Lic. Cs. de la Atmósfera | ⬜ placeholder |
| 150 | Lic. Cs. de la Computación | ⬜ placeholder |
| 151 | Lic. Cs. Físicas | ⬜ placeholder |
| 152 | Lic. Cs. Geológicas | ⬜ placeholder |
| 153 | Lic. Cs. Matemáticas | ⬜ placeholder |
| 154 | Lic. Cs. Químicas | ⬜ placeholder |
| 155 | Lic. Cs. Oceanográficas | ⬜ placeholder |
| 156 | Lic. Paleontología | ⬜ placeholder |
| 157 | Lic. Cs. y Tec. Alimentos | ⬜ placeholder |
| 158 | Prof. Biológica | ⬜ placeholder |
| 159 | Prof. Cs. Atmósfera | ⬜ placeholder |
| 160 | Prof. Cs. Computación | ⬜ placeholder |
| 161 | Prof. Cs. Geológicas | ⬜ placeholder |
| 162 | Prof. Matemática | ⬜ placeholder |
| 163 | Prof. Química | ⬜ placeholder |

**Action needed:** Load subjects + correlatives from exactas.uba.ar official plans. 6 lic↔prof pairs available for propagation once licenciaturas are loaded.

## 8. Derecho (faculty_id=2): Prof. Cs. Jurídicas typo

| Subject ID | Career | Current Name | Issue |
|---|---|---|---|
| (in career 85) | Prof. Cs. Jurídicas | `Epsitemología y Metodología de la Investigación` | Typo: "Epsitemología" → "Epistemología" |

**Action needed:** UPDATE subjects SET name = 'Epistemología y Metodología de la Investigación' WHERE name = 'Epsitemología y Metodología de la Investigación'

## 9. Exactas: Lic. Cs. de Datos (148) — 0% correlativas

22 materias loaded but 0 correlatives. Needs manual correlation from exactas.uba.ar plan.

## 10. Medicina: Lic. Producción de Bioimágenes (113) — 0% correlativas

14 materias loaded, 0 correlatives, 0 overlap with Tec. Radiólogo (111/112). Isolated career needing manual load.

## 11. Ingeniería (faculty_id=3): 0% cátedras reales

All 13 careers have 0% real chairs (all "No especificado" or "Cátedra Única"). 829 subjects total. High-impact scraping target from fiuba.uba.ar.

## 12. Medicina/Odontología/Farmacia/Veterinarias: 0% cátedras reales

All careers across these 4 faculties have 0 real chair names loaded. Combined ~856 subjects.

## 13. Sociales (faculty_id=5): encoding issues in Lic. Relaciones del Trabajo (122)

Subject names have numeric prefixes ("901-", "6-", etc.) that differ from Prof names. Covered by normalization during propagation but should be cleaned for consistency.

---

# MASTER TABLE — All 13 Faculties (2026-04-20)

| Fac | Facultad | Cars | c/Mat | Mats | %Corr | Chairs% | Main Issue | Action |
|---|---|---|---|---|---|---|---|---|
| 1 | Arquitectura | 7 | 7 | 258 | 81% | 84% | OK | None |
| 2 | Derecho | 4 | 4 | 143 | 58% | 100% | Abogacía CPOs incompletas | Manual load |
| 3 | Ingeniería | 13 | 13 | 829 | 79% | 0% | Sin cátedras | Scrape fiuba.uba.ar |
| 4 | Medicina | 15 | 15 | 446 | 81% | 0% | Sin cátedras | Scrape fmed.uba.ar |
| 5 | Sociales | 10 | 6 | 258 | 30% | 8% | Profs vacíos + encoding | Propagación (done) |
| 6 | Económicas | 6 | 6 | 293 | 68% | 65% | Corr parciales | Cross-propagation |
| 7 | Agronomía | 10 | 10 | 426 | 87% | 35% | OK | Chairs scraping |
| 8 | Exactas | 18 | 2 | 71 | 54% | 0% | 16 carreras vacías | Load from exactas.uba.ar |
| 9 | Filosofía | 11 | 11 | 595 | 53% | 1% | 4 rojas + sin cátedras | Manual load + scrape |
| 10 | Odontología | 1 | 1 | 45 | 87% | 0% | Sin cátedras | Scrape fouba.uba.ar |
| 11 | Psicología | 4 | 4 | 140 | 66% | 35% | Corr parciales | Minor propagation |
| 12 | Farmacia | 7 | 7 | 249 | 73% | 0% | Sin cátedras | Scrape ffyb.uba.ar |
| 13 | Veterinarias | 3 | 3 | 116 | 75% | 0% | Sin cátedras | Scrape fvet.uba.ar |
| | **TOTAL** | **109** | **89** | **3869** | **70%** | **20%** | | |

## 14. Psicología (177): 2 correlativas incorrectas (no borrar por ahora)

| subject_id | Materia | parent_id actual (INCORRECTO) | parent_id correcto |
|---|---|---|---|
| 4203 | Teoría y Técnica de Grupos | 4202 (Salud Pública) | 4197 (Psicoanálisis Freud) |
| 4219 | Psicología Clínica de Adultos | 4218 (Psic. del Trabajo) | (no debería tener este parent) |

**Action needed:** DELETE subject_parent WHERE (subject_id=4203 AND subject_parent_id=4202) AND (subject_id=4219 AND subject_parent_id=4218)

## 15. Prof. Psicología (180): 1 correlativa incorrecta (no borrar por ahora)

| subject_id | Materia | parent_id actual (INCORRECTO) | Correcto |
|---|---|---|---|
| 4353 | Historia de la Psicología | 4349 (Psic. Social) | Solo debería tener Proc.Psic.Básicos |

**Action needed:** DELETE subject_parent WHERE subject_id=4353 AND subject_parent_id=4349

## 16. Hallazgo: auditoría masiva usó cache outdated para amarillas

Las 17 carreras 🟡 fueron auditadas usando archivos /tmp/audit_career_*.json descargados
al inicio de la sesión. Al momento de generar INSERTs, los agentes verificaron contra el
plan oficial y encontraron 105 gaps. Sin embargo, al ejecutar el dry-run en producción,
las 105 correlativas ya existían en la DB.

Causa probable: el admin cargó correlativas vía dashboard entre la descarga de cache y
la ejecución, o la cache se generó antes de cargas previas.

Impacto: 0 (los endpoints son idempotentes, 0 inserts reales ejecutados).
Lección: siempre verificar contra API live antes de generar INSERTs, no contra cache local.
