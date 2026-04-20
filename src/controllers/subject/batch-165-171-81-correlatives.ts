// Batch correlatives for 3 careers — 2026-04-20
// Bibliotecología (165): 2 pairs from Plan 1999
// Geografía (171): 9 pairs from Plan 2020 (Res. RESCS-2020-557)
// Abogacía (81): 140 pairs from Res. CD 4657/07

export const BIBLIO_165_CORRELATIVES: [number, number][] = [
  [3628, 3626],  // Clasificación del Conocimiento → Fundamentos de Bibliotecología
  [3628, 3631],  // Clasificación del Conocimiento → Búsqueda y Utilización de la Información
];

export const GEOGRAFIA_171_CORRELATIVES: [number, number][] = [
  [3932, 3927],  // Geomorfología I → Geografía Física
  [3932, 3926],  // Geomorfología I → Cartografía
  [3934, 3927],  // Climatología → Geografía Física
  [3934, 3926],  // Climatología → Cartografía
  [3933, 3927],  // Geomorfología II → Geografía Física
  [3933, 3926],  // Geomorfología II → Cartografía
  [3933, 3934],  // Geomorfología II → Climatología
  [3935, 3926],  // Sensores Remotos → Cartografía
  [3935, 3927],  // Sensores Remotos → Geografía Física
];

export const ABOGACIA_81_CORRELATIVES: [number, number][] = [
  // cat 692 Notarial: requires Familia(769) + Int.Privado(771)
  [4809, 769], [4809, 771], [4808, 769], [4808, 771], [4807, 769], [4807, 771],
  // cat 691 Tributario: requires Sociedades(768) + Finanzas(770)
  [4806, 768], [4806, 770], [4805, 768], [4805, 770], [4804, 768], [4804, 770],
  // cat 690 Trabajo: requires Elem.Der.Trabajo(764)
  [4803, 764], [4802, 764], [4801, 764], [4800, 764],
  // cat 689 Empresarial: requires Sociedades(768) + Finanzas(770)
  [4799, 768], [4799, 770], [4798, 768], [4798, 770], [4797, 768], [4797, 770],
  [4796, 768], [4796, 770], [4795, 768], [4795, 770],
  // cat 688 Penal: requires Elem.Der.Penal(761)
  [4794, 761], [4793, 761], [4792, 761], [4791, 761], [4790, 761], [4789, 761],
  // cat 687 Privado: requires Familia(769) + Int.Privado(771)
  [4788, 769], [4788, 771], [4787, 769], [4787, 771], [4786, 769], [4786, 771],
  // cat 686 Público: requires Elem.Der.Adm(763) + Der.Int.Público(767)
  [4785, 763], [4785, 767], [4784, 763], [4784, 767], [4783, 763], [4783, 767],
  [4782, 763], [4782, 767], [4781, 763], [4781, 767], [4780, 763], [4780, 767],
  [4779, 763], [4779, 767], [4778, 763], [4778, 767], [4777, 763], [4777, 767],
  [4776, 763], [4776, 767],
  // cat 246 special: Der.Const.Profundizado requires Elem.Der.Adm + Der.Int.Público
  [4818, 763], [4818, 767],
  // Der.Integración: CPC completo + CPO obligatorias
  [4819, 753], [4819, 754], [4819, 755], [4819, 756], [4819, 757], [4819, 758],
  [4819, 759], [4819, 760], [4819, 761], [4819, 762], [4819, 763], [4819, 764],
  [4819, 765], [4819, 766], [4819, 767], [4819, 768], [4819, 769], [4819, 770], [4819, 771],
  // Cs.Sociales CPO: CPC completo
  [4820, 753], [4820, 754], [4820, 755], [4820, 756], [4820, 757], [4820, 758],
  [4820, 759], [4820, 760], [4820, 761], [4820, 762], [4820, 763], [4820, 764],
  [4820, 765], [4820, 766],
  // Filosofía del Derecho CPO: CPC completo
  [4821, 753], [4821, 754], [4821, 755], [4821, 756], [4821, 757], [4821, 758],
  [4821, 759], [4821, 760], [4821, 761], [4821, 762], [4821, 763], [4821, 764],
  [4821, 765], [4821, 766],
  // Der.Procesal y Clínica: CPC completo
  [4822, 753], [4822, 754], [4822, 755], [4822, 756], [4822, 757], [4822, 758],
  [4822, 759], [4822, 760], [4822, 761], [4822, 762], [4822, 763], [4822, 764],
  [4822, 765], [4822, 766],
  // Práctica Profesional: CPC completo + CPO obligatorias
  [4823, 753], [4823, 754], [4823, 755], [4823, 756], [4823, 757], [4823, 758],
  [4823, 759], [4823, 760], [4823, 761], [4823, 762], [4823, 763], [4823, 764],
  [4823, 765], [4823, 766], [4823, 767], [4823, 768], [4823, 769], [4823, 770], [4823, 771],
];
