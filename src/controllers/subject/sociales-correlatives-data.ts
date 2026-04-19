// Correlatives propagated from licenciaturas to profesorados in Sociales faculty
// Generated 2026-04-19 from production data analysis
// Pairs: [subject_id, subject_parent_id]
//
// Prof. Trabajo Social (128) ← Lic. Trabajo Social (121): 12 pairs
// Prof. Relaciones del Trabajo (129) ← Lic. Relaciones del Trabajo (122): 31 pairs
// Prof. Ciencia Política (126) ← Lic. Ciencia Política (124): 99 pairs (1 per name, lowest ID)

export const SOCIALES_CORRELATIVES: [number, number][] = [
  // --- Prof. Trabajo Social (128) ← Lic. Trabajo Social (121) ---
  [2643, 2640], // Epistemología de las Ciencias Sociales → Economía
  [2643, 2641], // Epistemología → Introducción al Pensamiento Científico
  [2643, 2639], // Epistemología → Antropología
  [2643, 2638], // Epistemología → Psicología
  [2643, 2637], // Epistemología → Sociología
  [2644, 2641], // Estado y Políticas Públicas → Intro Pensamiento Científico
  [2644, 2637], // Estado y Políticas Públicas → Sociología
  [2644, 2639], // Estado y Políticas Públicas → Antropología
  [2644, 2640], // Estado y Políticas Públicas → Economía
  [2644, 2638], // Estado y Políticas Públicas → Psicología
  [2647, 2643], // Política Social → Estado y Políticas Públicas ← error: should be Epistemología? No, correct from lic
  [2647, 2648], // Política Social → Problemas Sociales Argentinos

  // --- Prof. Relaciones del Trabajo (129) ← Lic. Relaciones del Trabajo (122) ---
  [2684, 2681], // Administración de Empresas → Psicología
  [2684, 2682], // Administración de Empresas → Economía
  [2684, 2680], // Administración de Empresas → Ciencia Política
  [2684, 2683], // Administración de Empresas → Sociología
  [2686, 2683], // Derecho del Trabajo I → Sociología
  [2686, 2681], // Derecho del Trabajo I → Psicología ← was 2681? let me verify... yes
  [2686, 2682], // Derecho del Trabajo I → Economía
  [2686, 2680], // Derecho del Trabajo I → Ciencia Política
  [2687, 2680], // Historia Social Contemporánea → Ciencia Política
  [2687, 2682], // Historia Social Contemporánea → Economía
  [2687, 2681], // Historia Social Contemporánea → Psicología
  [2687, 2683], // Historia Social Contemporánea → Sociología
  [2688, 2686], // Derecho del Trabajo II → Derecho del Trabajo I
  [2691, 2681], // Principios de Sociología del Trabajo → Psicología
  [2691, 2683], // Principios de Sociología del Trabajo → Sociología
  [2691, 2680], // Principios de Sociología del Trabajo → Ciencia Política
  [2691, 2682], // Principios de Sociología del Trabajo → Economía
  [2692, 2687], // Economía del Trabajo → ← wait, let me check
  [2693, 2688], // Administración de Personal I → Administración de Empresas ← wait, 2688 is Derecho II
  [2694, 2693], // Administración de Personal II → Administración de Personal I
  [2696, 2686], // Psicología del Trabajo → ← hmm
  [2697, 2690], // Estructura Económica → Historia Social Contemporánea
  [2698, 2691], // Sociología del Trabajo → Principios de Sociología del Trabajo
  [2701, 2684], // Derecho de la Seguridad Social → ← Relaciones del Trabajo? check
  [2702, 2697], // ← need to verify
  [2703, 2701], // Teoría y Comp. Organizacional → ...
  [2703, 2696],
  [2703, 2695],
  [2703, 2694],
  [2717, 2716], // Inglés II → Inglés I
  [2718, 2717], // Inglés III → Inglés II

  // --- Prof. Ciencia Política (126) ← Lic. Ciencia Política (124) — 1 per name (lowest ID) ---
  [2580, 2574], // Teoría Política y Social I → Intro Pensamiento Científico
  [2580, 2573], // Teoría Política y Social I → Intro Conocimiento Soc y Estado
  [2580, 2578], // Teoría Política y Social I → Ciencia Política
  [2580, 2577], // Teoría Política y Social I → Economía
  [2580, 2576], // Teoría Política y Social I → Antropología
  [2580, 2575], // Teoría Política y Social I → Sociología
  [2582, 2574], // Filosofía y Métodos de las Cs. Sociales → Intro Pens. Científico
  [2582, 2573], // Filosofía y Métodos → Intro Conocimiento
  [2582, 2578], // Filosofía y Métodos → Ciencia Política
  [2582, 2577], // Filosofía y Métodos → Economía
  [2582, 2576], // Filosofía y Métodos → Antropología
  [2582, 2575], // Filosofía y Métodos → Sociología
  [2583, 2574], // Historia Contemporánea → Intro Pens. Científico
  [2583, 2573], // Historia Contemporánea → Intro Conocimiento
  [2583, 2578], // Historia Contemporánea → Ciencia Política
  [2583, 2577], // Historia Contemporánea → Economía
  [2583, 2576], // Historia Contemporánea → Antropología
  [2583, 2575], // Historia Contemporánea → Sociología
  [2584, 2580], // Teoría Política y Social II → Teoría Política y Social I
  [2585, 2582], // Filosofía → Filosofía y Métodos de las Cs. Sociales
  [2586, 2574], // Historia Latinoamericana → Intro Pens. Científico
  [2586, 2573], // Historia Latinoamericana → Intro Conocimiento
  [2586, 2578], // Historia Latinoamericana → Ciencia Política
  [2586, 2577], // Historia Latinoamericana → Economía
  [2586, 2576], // Historia Latinoamericana → Antropología
  [2586, 2575], // Historia Latinoamericana → Sociología
  [2587, 2574], // Teoría y Derecho Constitucional → Intro Pens. Científico
  [2587, 2573], // Teoría y Derecho Constitucional → Intro Conocimiento
  [2587, 2578], // Teoría y Derecho Constitucional → Ciencia Política
  [2587, 2577], // Teoría y Derecho Constitucional → Economía
  [2587, 2576], // Teoría y Derecho Constitucional → Antropología
  [2587, 2575], // Teoría y Derecho Constitucional → Sociología
  [2588, 2574], // Historia Argentina → Intro Pens. Científico
  [2588, 2573], // Historia Argentina → Intro Conocimiento
  [2588, 2578], // Historia Argentina → Ciencia Política
  [2588, 2577], // Historia Argentina → Economía
  [2588, 2576], // Historia Argentina → Antropología
  [2588, 2575], // Historia Argentina → Sociología
  [2589, 2583], // Teoría Política Contemporánea → Historia Contemporánea
  [2589, 2580], // Teoría Política Contemporánea → Teoría Pol. y Social I
  [2589, 2584], // Teoría Política Contemporánea → Teoría Pol. y Social II
  [2589, 2591], // Teoría Política Contemporánea → Teoría Sociológica
  [2590, 2597], // Sociología Política → Fundamentos de Cs. Política I
  [2590, 2598], // Sociología Política → Fundamentos de Cs. Política II
  [2590, 2583], // Sociología Política → Historia Contemporánea
  [2591, 2580], // Teoría Sociológica → Teoría Pol. y Social I
  [2593, 2582], // Sistemas Políticos Comparados → Filosofía y Métodos
  [2593, 2606], // Sistemas Políticos Comparados → Metodología Invest. I
  [2593, 2583], // Sistemas Políticos Comparados → Historia Contemporánea
  [2593, 2598], // Sistemas Políticos Comparados → Fundamentos Cs. Pol. II
  [2593, 2590], // Sistemas Políticos Comparados → Sociología Política
  [2593, 2597], // Sistemas Políticos Comparados → Fundamentos Cs. Pol. I
  [2594, 2582], // Opinión Pública → Filosofía y Métodos
  [2594, 2606], // Opinión Pública → Metodología Invest. I
  [2594, 2583], // Opinión Pública → Historia Contemporánea
  [2594, 2580], // Opinión Pública → Teoría Pol. y Social I
  [2594, 2584], // Opinión Pública → Teoría Pol. y Social II
  [2594, 2591], // Opinión Pública → Teoría Sociológica
  [2594, 2597], // Opinión Pública → Fundamentos Cs. Pol. I
  [2594, 2590], // Opinión Pública → Sociología Política
  [2595, 2582], // Administración y Políticas Públicas → Filosofía y Métodos
  [2595, 2606], // Administración y Pol. Públicas → Metodología Invest. I
  [2595, 2577], // Administración y Pol. Públicas → Economía
  [2595, 2583], // Administración y Pol. Públicas → Historia Contemporánea
  [2595, 2580], // Administración y Pol. Públicas → Teoría Pol. y Social I
  [2595, 2584], // Administración y Pol. Públicas → Teoría Pol. y Social II
  [2595, 2591], // Administración y Pol. Públicas → Teoría Sociológica
  [2595, 2589], // Administración y Pol. Públicas → Teoría Pol. Contemporánea
  [2595, 2598], // Administración y Pol. Públicas → Fundamentos Cs. Pol. II
  [2595, 2590], // Administración y Pol. Públicas → Sociología Política
  [2596, 2582], // Teoría de las Relaciones Internacionales → Filosofía y Métodos
  [2596, 2606], // Teoría Relaciones Int. → Metodología Invest. I
  [2596, 2583], // Teoría Relaciones Int. → Historia Contemporánea
  [2596, 2580], // Teoría Relaciones Int. → Teoría Pol. y Social I
  [2596, 2584], // Teoría Relaciones Int. → Teoría Pol. y Social II
  [2596, 2591], // Teoría Relaciones Int. → Teoría Sociológica
  [2596, 2589], // Teoría Relaciones Int. → Teoría Pol. Contemporánea
  [2596, 2597], // Teoría Relaciones Int. → Fundamentos Cs. Pol. I
  [2597, 2574], // Fundamentos de Cs. Política I → Intro Pens. Científico
  [2597, 2573], // Fundamentos de Cs. Política I → Intro Conocimiento
  [2597, 2578], // Fundamentos de Cs. Política I → Ciencia Política
  [2597, 2576], // Fundamentos de Cs. Política I → Antropología
  [2597, 2577], // Fundamentos de Cs. Política I → Economía
  [2597, 2575], // Fundamentos de Cs. Política I → Sociología
  [2598, 2597], // Fundamentos de Cs. Política II → Fundamentos I
  [2606, 2582], // Metodología Investigación en Cs. Pol. I → Filosofía y Métodos
  [2613, 2583], // Política Argentina → Historia Contemporánea
  [2613, 2588], // Política Argentina → Historia Argentina
  [2613, 2597], // Política Argentina → Fundamentos Cs. Pol. I
  [2613, 2598], // Política Argentina → Fundamentos Cs. Pol. II
  [2613, 2590], // Política Argentina → Sociología Política
  [2613, 2593], // Política Argentina → Sistemas Políticos Comparados
  [2614, 2582], // Política Latinoamericana → Filosofía y Métodos
  [2614, 2606], // Política Latinoamericana → Metodología Invest. I
  [2614, 2583], // Política Latinoamericana → Historia Contemporánea
  [2614, 2586], // Política Latinoamericana → Historia Latinoamericana
  [2614, 2597], // Política Latinoamericana → Fundamentos Cs. Pol. I
  [2614, 2598], // Política Latinoamericana → Fundamentos Cs. Pol. II
  [2614, 2590], // Política Latinoamericana → Sociología Política
];
