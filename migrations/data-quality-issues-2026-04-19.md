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
