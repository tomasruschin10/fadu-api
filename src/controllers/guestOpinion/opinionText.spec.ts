import { textProblem } from './opinionText';

const real =
  'Pujol me gustó mucho, los docentes corrigen en serio y te explican por qué algo no funciona. Lleva bastante tiempo por semana, pero se aprende un montón.';

describe('textProblem', () => {
  it.each([
    real,
    'No la recomiendo. Cambian la consigna a mitad del trabajo, las devoluciones son cualquiera y encima te tratan mal cuando preguntás algo en clase.',
    'zafable, los tps son en grupo y el final es facil si lees los apuntes. la profe es buena onda y responde los mails bastante rapido',
  ])('deja pasar una opinión real', (t) => expect(textProblem(t)).toBeNull());
  it.each([
    'asdjkh qwoieu zmxncb laksjd qpwoei alskdj zxmcnb qowiue laksdj asdkjh qwoieu zmxncb laksjd qpwoei alskdj zxmcnb qowiue laksdj qwe asd zxc',
    'buena '.repeat(30),
    'a'.repeat(200),
    'hjhjgjhgj kjhkjh kjhkj hgjhg jhgjhg kjhkjh iuyiuy mnbmnb kjhkjh uytuyt nbvnbv kjhkj hgfhgf jhgjhg kjhkjh mnbmnb jhgjhg kjhkjh hgfhgf trytry',
    '123456 !!! 😀 '.repeat(10),
  ])('frena teclas al azar o relleno: %s', (t) => expect(textProblem(t)).not.toBeNull());
  it('pide más si es muy corta', () => expect(textProblem('Muy buena la cátedra')).toBe('corta'));
});
