// Correlatives for Lic. en Ciencias de Datos (career 148, Exactas)
// Source: https://lcd.exactas.uba.ar/materias/
// Generated 2026-04-20 from official plan
// Pairs: [subject_id, subject_parent_id]
//
// 4 subjects require full CBC (7 each = 28 pairs)
// 10 subjects have specific prerequisites (18 pairs)
// Total: 46 pairs

export const CS_DATOS_148_CORRELATIVES: [number, number][] = [
  // Álgebra I (4860) → CBC completo
  [4860, 4853], [4860, 4854], [4860, 4855], [4860, 4856],
  [4860, 4857], [4860, 4858], [4860, 4859],
  // AED I (4861) → CBC completo
  [4861, 4853], [4861, 4854], [4861, 4855], [4861, 4856],
  [4861, 4857], [4861, 4858], [4861, 4859],
  // Análisis I (4862) → CBC completo
  [4862, 4853], [4862, 4854], [4862, 4855], [4862, 4856],
  [4862, 4857], [4862, 4858], [4862, 4859],
  // Electiva Intro Cs. Naturales (4863) → CBC completo
  [4863, 4853], [4863, 4854], [4863, 4855], [4863, 4856],
  [4863, 4857], [4863, 4858], [4863, 4859],
  // Análisis II (4864) → Análisis I
  [4864, 4862],
  // AED II (4865) → AED I + Álgebra I
  [4865, 4861], [4865, 4860],
  // Lab Datos (4866) → AED I
  [4866, 4861],
  // Análisis Avanzado (4867) → Análisis II + Álgebra I
  [4867, 4864], [4867, 4860],
  // Álgebra Lineal Computacional (4868) → Álgebra I + AED II
  [4868, 4860], [4868, 4865],
  // Probabilidad (4869) → Análisis Avanzado
  [4869, 4867],
  // AED III (4870) → AED II
  [4870, 4865],
  // Intro Estadística y Ciencia de Datos (4871) → Lab Datos + Probabilidad + Álg. Lineal Comp.
  [4871, 4866], [4871, 4869], [4871, 4868],
  // Intro IO y Optimización (4872) → AED III + Análisis II + Álg. Lineal Comp.
  [4872, 4870], [4872, 4864], [4872, 4868],
  // Intro Modelado Continuo (4873) → Análisis Avanzado + Álg. Lineal Comp.
  [4873, 4867], [4873, 4868],
];
