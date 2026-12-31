import * as jwt from 'jsonwebtoken';
import { of } from 'rxjs';
jest.mock('config', () => ({ get: () => 'clave-de-prueba' }));
import { stripSecrets, publicOpinion, StripSecretsInterceptor } from './privacy';

const student = {
  id: 7, username: 'ana', name: 'Ana', lastname: 'P', email: 'ana@x.com', phone: '11', instagram: '@ana',
  birthdate: '2000-01-01', password: '$2b$hash', resetCode: '1', device_token: 't', career_id: 1, faculty_id: 1,
  image: { id: 3, url: 'foto' },
};
const op = (anonymous: any) => ({ id: 1, anonymous, title: 't', student_id: 7, created_at: new Date(0), student: { ...student } });

describe('publicOpinion', () => {
  it.each([1, true])('anónima (%p) en la web: sin identidad ni ids', (a) => {
    const r = publicOpinion(op(a));
    const json = JSON.stringify(r);
    for (const leak of ['Ana', '"ana"', 'ana@x.com', '@ana', 'hash', '2000-01-01', 'foto', '"phone"']) expect(json).not.toContain(leak);
    expect(r.student_id).toBeNull();
    expect(r.student.id).toBeNull();
    expect(r.student.name.charAt(0)).toBe('A');
    expect(r.student.faculty_id).toBe(1);
  });
  it.each([0, false, null])('con nombre (%p): muestra nombre y foto, nada privado', (a) => {
    const r = publicOpinion(op(a));
    expect(r.student).toEqual({ id: 7, username: 'ana', name: 'Ana', lastname: 'P', image: { id: 3, url: 'foto' }, career_id: 1, faculty_id: 1 });
  });
  it('en la app, la anónima conserva el id pero no el nombre', () => {
    const r = publicOpinion(op(1), { keepIds: true, viewerId: 99 });
    expect(r.student_id).toBe(7);
    expect(r.student.name).toBe('Anónimo');
  });
  it('el autor ve su propia opinión anónima con su nombre', () => {
    expect(publicOpinion(op(1), { keepIds: true, viewerId: 7 }).student.name).toBe('Ana');
  });
  it('sin student no falla', () => {
    expect(publicOpinion({ id: 1, anonymous: 1, student_id: 7 })).toEqual({ id: 1, anonymous: 1, student_id: null });
    expect(publicOpinion(null)).toBeNull();
  });
});

describe('stripSecrets', () => {
  it('saca secretos a cualquier nivel, sin tocar el original ni las fechas', () => {
    const src = { data: [{ user: { ...student }, at: new Date(0) }], token: 'jwt', n: null };
    const r: any = stripSecrets(src);
    expect(JSON.stringify(r)).not.toMatch(/hash|resetCode|device_token|"password"/);
    expect(r.data[0].user.email).toBe('ana@x.com');
    expect(r.data[0].at).toBeInstanceOf(Date);
    expect(r.token).toBe('jwt');
    expect(src.data[0].user.password).toBe('$2b$hash');
  });
  it('deja pasar textos, buffers y nada', () => {
    const b = Buffer.from('x');
    expect(stripSecrets(b)).toBe(b);
    expect(stripSecrets('hola')).toBe('hola');
    expect(stripSecrets(undefined)).toBeUndefined();
  });
});

describe('StripSecretsInterceptor', () => {
  const run = (req: any, body: any) =>
    new Promise<any>((ok) =>
      new StripSecretsInterceptor()
        .intercept({ switchToHttp: () => ({ getRequest: () => req }) } as any, { handle: () => of(body) })
        .subscribe(ok),
    );
  const body = () => [{ id: 1, user: { ...student }, partner: { name: 'Marca', email: 'marca@x.com' } }];
  it('sin sesión: saca email, teléfono y redes del usuario, deja el contacto de la marca', async () => {
    const [r] = await run({ path: '/comments', headers: {} }, body());
    expect(r.user).toEqual({ id: 7, username: 'ana', name: 'Ana', lastname: 'P', career_id: 1, faculty_id: 1, image: student.image });
    expect(r.partner.email).toBe('marca@x.com');
  });
  it('un token inventado no cuenta como sesión', async () => {
    const [r] = await run({ path: '/comments', headers: { authorization: 'Bearer ' + jwt.sign({}, 'otra') } }, body());
    expect(r.user.email).toBeUndefined();
  });
  it('con sesión válida conserva el email, nunca la contraseña', async () => {
    const [r] = await run({ path: '/comments', headers: { authorization: 'Bearer ' + jwt.sign({}, 'clave-de-prueba') } }, body());
    expect(r.user.email).toBe('ana@x.com');
    expect(r.user.password).toBeUndefined();
  });
  it('en /auth el usuario recibe sus datos', async () => {
    expect((await run({ path: '/auth/login', headers: {} }, body()))[0].user.email).toBe('ana@x.com');
  });
});
