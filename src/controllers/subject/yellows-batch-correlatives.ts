// Batch correlatives for 8 yellow careers — 2026-04-20
// Total: 105 INSERTs across 8 careers
// Option A conservative: only INSERTs, 0 DELETEs

// Career 170 - Lic. en Filosofía (3 pairs)
// Source: RESCS-2024-1508-E-UBA-REC
// Fix: Filosofía Contemporánea missing CBC correlatives
export const FILOSOFIA_170: [number, number][] = [
  [3892, 3875],  // Filosofía Contemporánea → Filosofía
  [3892, 3873],  // Filosofía Contemporánea → IPC
  [3892, 3874],  // Filosofía Contemporánea → ICSE
];

// Career 183 - Lic. Cs. y Tecnología de Alimentos FFyB (39 pairs)
// Source: exactas.uba.ar programa de la carrera
export const CS_ALIMENTOS_183: [number, number][] = [
  [4464, 4461], [4466, 4461], [4467, 4462],
  [4468, 4461], [4468, 4463], [4468, 4464],
  [4470, 4467], [4471, 4467],
  [4474, 4467], [4474, 4470],
  [4475, 4470], [4476, 4475],
  [4477, 4474], [4477, 4475],
  [4478, 4468], [4479, 4472],
  [4481, 4479], [4482, 4472], [4482, 4478],
  [4483, 4482], [4484, 4479], [4485, 4479],
  [4486, 4479], [4487, 4486], [4488, 4479],
  [4489, 4478], [4491, 4469], [4491, 4479],
  [4492, 4478], [4493, 4489], [4494, 4481],
  [4495, 4472], [4496, 4470], [4496, 4472],
  [4497, 4468], [4497, 4470], [4497, 4474],
  [4498, 4480], [4498, 4488],
];

// Career 139 - Lic. Gestión Agroalimentos Agronomía (4 pairs)
// Source: agro.uba.ar plan
export const AGROALIM_AGRO_139: [number, number][] = [
  [3230, 3227],  // Estadística Analítica → Matemática
  [3231, 3225],  // Nutrición → Biología General
  [3229, 3225],  // Microbiología General → Biología General
  [3234, 3225],  // Química de Agroalimentos → Biomoléculas
];

// Career 189 - Lic. Gestión Agroalimentos Veterinarias (30 pairs)
// Source: fvet.uba.ar plan
export const AGROALIM_VET_189: [number, number][] = [
  [4690, 4686], [4689, 4685], [4692, 4685], [4694, 4685],
  [4695, 4689], [4698, 4689], [4696, 4693], [4697, 4693],
  [4700, 4692], [4701, 4694], [4701, 4695],
  [4702, 4700], [4702, 4701],
  [4706, 4696], [4706, 4697], [4706, 4701],
  [4707, 4704], [4699, 4688], [4705, 4699],
  [4709, 4703], [4708, 4699],
  [4703, 4696], [4703, 4697], [4703, 4700], [4703, 4701],
  [4704, 4696], [4704, 4697], [4704, 4700],
  // 2 more from info field
  [4693, 4685], [4688, 4685],
];

// Career 190 - Tec. Bioterios Veterinarias (9 pairs)
// Source: fvet.uba.ar plan
export const BIOTERIOS_VET_190: [number, number][] = [
  [4730, 4720],  // Epidemiología → Tec.Bioterio I
  [4731, 4721],  // Tec.Bioterio III → Fisiología
  [4732, 4731],  // Farmacología → Tec.Bioterio III
  [4733, 4731],  // Técnicas Laboratorio → Tec.Bioterio III
  [4734, 4727],  // Patología → Principios Nutrición
  [4734, 4730],  // Patología → Epidemiología
  [4735, 4731],  // Tec.Bioterio IV → Tec.Bioterio III
  [4736, 4735],  // Tec.Bioterio V → Tec.Bioterio IV
  [4737, 4735],  // Bioseguridad → Tec.Bioterio IV
];

// Career 177 - Lic. en Psicología (3 pairs, no DELETEs)
// Source: psi.uba.ar + guiapsic.blogspot.com
export const PSICOLOGIA_177: [number, number][] = [
  [4201, 4195],  // Metodología Investigación → Estadística
  [4203, 4197],  // Teoría y Técnica de Grupos → Psicoanálisis Freud
  [4218, 4213],  // Psicología del Trabajo → Exploración y Diag. Mod II
];

// Career 179 - Lic. en Terapia Ocupacional (1 pair)
// Source: psi.uba.ar correlatives table
export const TERAPIA_OCUP_179: [number, number][] = [
  [4334, 4324],  // Práctica Profesional IV → Práctica Profesional I
];

// Career 180 - Prof. en Psicología (16 pairs, no DELETEs)
// Source: psi.uba.ar profesorado page
export const PROF_PSICO_180: [number, number][] = [
  // Psychology subjects (same plan as Lic)
  [4354, 4348],  // Metodología → Estadística
  [4355, 4349],  // Salud Pública → Psic. Social
  [4356, 4351],  // Grupos → Psicoanálisis Freud
  [4359, 4358],  // Psicopatología → Adolescencia
  [4360, 4354],  // Exploración Mod I → Metodología
  [4361, 4360],  // Exploración Mod II → Mod I
  [4365, 4358],  // Psic. Educacional → Adolescencia
  // Pedagogical entry requirements
  [4366, 4364],  // Teorías de la Educación → Psic. Institucional
  [4366, 4365],  // Teorías de la Educación → Psic. Educacional
  [4367, 4364],  // Didáctica General → Psic. Institucional
  [4367, 4365],  // Didáctica General → Psic. Educacional
  [4368, 4364],  // Didáctica Especial → Psic. Institucional
  [4368, 4365],  // Didáctica Especial → Psic. Educacional
  [4369, 4364],  // Didáctica y Práctica → Psic. Institucional
  [4369, 4365],  // Didáctica y Práctica → Psic. Educacional
  [4369, 4368],  // Didáctica y Práctica → Didáctica Especial
];

// Combined map for endpoint
export const YELLOWS_BATCH: { careerLabel: string; pairs: [number, number][] }[] = [
  { careerLabel: '170', pairs: FILOSOFIA_170 },
  { careerLabel: '183', pairs: CS_ALIMENTOS_183 },
  { careerLabel: '139', pairs: AGROALIM_AGRO_139 },
  { careerLabel: '189', pairs: AGROALIM_VET_189 },
  { careerLabel: '190', pairs: BIOTERIOS_VET_190 },
  { careerLabel: '177', pairs: PSICOLOGIA_177 },
  { careerLabel: '179', pairs: TERAPIA_OCUP_179 },
  { careerLabel: '180', pairs: PROF_PSICO_180 },
];
