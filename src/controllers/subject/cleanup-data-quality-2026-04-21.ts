// Data quality cleanup — 2026-04-21
// 8 DELETE correlativas + 1 label fix + 16 typo fixes

export const CORRELATIVES_TO_DELETE: [number, number][] = [
  // Psicología (177): wrong parents
  [4203, 4202],  // Grupos: remove Salud Pública (should be Psicoanálisis, already added)
  [4219, 4218],  // Clínica Adultos: remove Psic. del Trabajo
  // Prof. Psicología (180): wrong parent
  [4353, 4349],  // Historia Psicología: remove Psic. Social
  // Cs. Educación (168): 3711 should only have Pedagogía (3707)
  [3711, 3697],  // remove ICSE
  [3711, 3698],  // remove IPC
  [3711, 3699],  // remove Sociología
  [3711, 3700],  // remove Psicología
  [3711, 3701],  // remove Filosofía
];

export const LABEL_FIXES: { id: number; oldLabel: string; newLabel: string }[] = [
  { id: 4094, oldLabel: 'Materia ', newLabel: 'Materia' },
];

export const TYPO_FIXES: { id: number; oldName: string; newName: string }[] = [
  // Derecho (85)
  { id: 845, oldName: 'Epsitemología y Metodología de la Investigación ', newName: 'Epistemología y Metodología de la Investigación' },
  // Lic. Trabajo Social (121)
  { id: 2309, oldName: 'lntroduccion al Pensamiento Cientifico ', newName: 'Introducción al Pensamiento Científico' },
  { id: 2310, oldName: 'lntroduccion al Conocimiento de la Sociedad y Estado', newName: 'Introducción al Conocimiento de la Sociedad y el Estado' },
  { id: 2311, oldName: 'Sociologia ', newName: 'Sociología' },
  { id: 2312, oldName: ' Economia ', newName: 'Economía' },
  { id: 2313, oldName: 'Psicologia', newName: 'Psicología' },
  { id: 2314, oldName: 'Antropologia ', newName: 'Antropología' },
  { id: 2315, oldName: 'Epistemologia de las Ciencias Sociales', newName: 'Epistemología de las Ciencias Sociales' },
  { id: 2316, oldName: 'Sociologia II', newName: 'Sociología II' },
  { id: 2317, oldName: 'Psicologia lnstitucional', newName: 'Psicología Institucional' },
  { id: 2318, oldName: 'Antropologia Soclal I', newName: 'Antropología Social I' },
  { id: 2321, oldName: 'Economia Politica ', newName: 'Economía Política' },
  { id: 2334, oldName: 'Psicologia del desarrollo y de la subjetividad', newName: 'Psicología del desarrollo y de la subjetividad' },
  { id: 2336, oldName: 'Antropologia Social II', newName: 'Antropología Social II' },
  { id: 2345, oldName: ' Asignatura Electlva II', newName: 'Asignatura Electiva II' },
];
