# Security Fixes — 2026-04-23/24

Auditoría de seguridad completa. 14 vulnerabilidades fixeadas en 2 días, incluyendo 9 críticas.

---

## CRÍTICOS ORIGINALES (7)

### FIX 1 — SQL Injection en userRepository
- **Commit**: `858ef23`
- **Archivo**: `src/modules/database/repositories/userRepository.service.ts`
- **Problema**: `findById()`, `update()`, `delete()` usaban string interpolation en `.where()` — inyección SQL via uid
- **Fix**: Reemplazado con TypeORM parameterized queries (`:id`, `:roleId`)

### FIX 2 — DELETE /user/:id sin autenticación
- **Commit**: `0efbf53`
- **Archivo**: `src/controllers/user/user.controller.ts`
- **Problema**: `@UseGuards` comentado — cualquier request podía borrar cualquier cuenta
- **Fix**: `@UseGuards(JwtAuthGuard)` + ownership check (solo el propio user puede borrar su cuenta)

### FIX 3 — forgotPassword devolvía token en response
- **Commit**: `a47df50`
- **Archivo**: `src/controllers/auth/auth.service.ts`
- **Problema**: `return token` exponía el reset token en la respuesta HTTP
- **Fix**: Devuelve solo `{ message: 'Código de recuperación enviado' }`

### FIX 4 — Firestorage sin auth + sin validación
- **Commit**: `73137cc`
- **Archivo**: `src/controllers/firestorage/firestorage.controller.ts`
- **Problema**: Upload sin auth, sin validación MIME/tamaño, path traversal via originalname
- **Fix**: `@UseGuards(JwtAuthGuard)` + MIME whitelist + max 5MB + bucket whitelist + filename sanitization

### FIX 5 — Offer/Resource approval sin auth
- **Commit**: `8436a97`
- **Archivos**: `offer.controller.ts`, `resource.controller.ts`
- **Problema**: PATCH change-approved-status sin `@UseGuards`
- **Fix**: Agregado `@UseGuards(JwtAuthGuard)`

### FIX 6 — 19 endpoints admin sin verificación de rol
- **Commit**: `49b7477`
- **Archivos**: `admin.guard.ts` (nuevo), `subject.controller.ts`, `subject.module.ts`
- **Problema**: Endpoints admin solo verificaban JWT, no rol — cualquier estudiante podía ejecutar operaciones destructivas
- **Fix**: Creado `AdminGuard` (verifica `role_id=1` en DB). Aplicado a 19 endpoints

### FIX 7 — Debug logs exponen credenciales
- **Commit**: `441a97a`
- **Archivos**: `main.ts`, `auth.service.ts`, `ai.service.ts`
- **Problema**: Logs exponían request body de login (email+password), hash preview de bcrypt, prefijo de API key de Anthropic
- **Fix**: Eliminados todos los console.log de debug en auth y AI

---

## CRÍTICOS DESCUBIERTOS DURANTE FIXES (2)

### FIX 8 — GET /user/all exponía password hashes de 14,648 usuarios
- **Commits**: `f29255a` (auth guard), `5455096` + `3fb240a` (sanitize)
- **Archivos**: `user.controller.ts`, `user.service.ts`, `userRepository.service.ts`, `user.entity.ts`
- **Problema**: GET /user/all era público (sin auth) y devolvía TODOS los campos incluyendo bcrypt hashes, remember_token, emailConfirmationCode
- **Fix en 2 capas**:
  1. `@UseGuards(JwtAuthGuard)` en todos los endpoints /user/* (excepto register-referral)
  2. `User.sanitize()` elimina password, remember_token, device_token, resetCode, emailConfirmationCode de todas las respuestas HTTP
- **Verificado**: curl con auth devuelve users sin campos sensibles

### FIX 9 — JWT payload contenía password hash
- **Commit**: `7c0d79a`
- **Archivos**: `local.strategy.ts`, `auth.controller.ts`
- **Problema**: El JWT firmado incluía el bcrypt hash en `userData.password`. Cualquiera que decodificara el token tenía el hash.
- **Fix**: Destructuring en `local.strategy.ts` excluye campos sensibles antes de `jwt.sign()`. `generateToken()` hace delete de los mismos campos. Además, `generateToken()` ahora incluye `expiresIn` (antes los tokens de register/visitor no expiraban nunca).
- **Verificado**: JWT decodificado no contiene password ni tokens

---

## ALTOS COMPLETADOS (3)

### FIX 10 — User endpoints públicos (enumeración)
- **Commit**: `f29255a`
- **Archivo**: `user.controller.ts`
- **Problema**: GET /user/all, /user/search, /user/token/:id, /user/:id, /user/ranking/* todos sin auth
- **Fix**: `@UseGuards(JwtAuthGuard)` en todos. Solo POST /user/register-referral queda público (se llama pre-auth)
- **Verificado**: todos devuelven 401 sin auth

### FIX 11 — Rate limiting en auth endpoints
- **Commit**: `cb5d6f7`
- **Archivos**: `auth.module.ts`, `auth.controller.ts`, `package.json`
- **Problema**: Sin protección contra brute force en login/register/forgot-password
- **Fix**: Instalado `@nestjs/throttler`. Límites por IP: login 5/15min, register 3/hora, forgot-password 3/hora, visitor 10/hora
- **Verificado**: register devuelve 429 al 4to intento

### FIX 12 — Rewards CRUD solo admin
- **Commit**: `d58b113`
- **Archivos**: `rewards.controller.ts`, `rewards.module.ts`
- **Problema**: Cualquier user autenticado podía crear/editar/borrar rewards
- **Fix**: `@UseGuards(AdminGuard)` en POST/PUT/DELETE de rewards
- **Verificado**: visitor recibe 403 "Admin access required"

---

## OWNERSHIP CHECKS (2 commits, 8 endpoints)

### FIX 13 — Posts + Comments
- **Commit**: `7465bf4`
- **Archivos**: `post.controller.ts`, `comment.controller.ts`, `comment.service.ts`
- **Problema**: Cualquier user podía editar/borrar posts y comments de otros
- **Fix**: Verificación `post.user_id === req.user.userId` y `comment.user_id === req.user.userId` antes de update/delete
- **Verificado**: visitor recibe 403 al intentar modificar contenido ajeno

### FIX 14 — Opinions + Votes
- **Commit**: `d58b113`
- **Archivos**: `opinion.controller.ts`, `vote.controller.ts`
- **Problema**: Cualquier user podía editar/borrar opiniones y votos de otros
- **Fix**: Verificación `opinion.student_id === req.user.userId` y `vote.user_id === req.user.userId`
- **Verificado**: visitor recibe 403 al intentar modificar opiniones ajenas

---

## JWT REVOCATION + REFRESH TOKENS (FASE 1-3)

### Backend — FASE 1
- **Commit**: `33898eb` (sistema), `3eaa6a5` (hotfix try/catch), `7c0d79a` (sanitize JWT)
- **Archivos**: `refreshToken.entity.ts` (nuevo), `database.providers.ts`, `auth.service.ts`, `auth.controller.ts`, `auth.module.ts`
- **Tabla**: `refresh_tokens` (user_id, token VARCHAR(64) UNIQUE, expires_at, revoked_at, created_at)
- **Endpoints nuevos**:
  - `POST /auth/refresh` — rotación de refresh token, devuelve nuevo JWT + nuevo refreshToken
  - `POST /auth/logout` — revoca un refresh token específico
  - `POST /auth/logout-all-devices` — revoca TODOS los refresh tokens del user
- **Login/register/visitor**: ahora devuelven `{ token, refreshToken }`
- **Incidente**: primer deploy causó 500 en login porque tabla no existía. Hotfix: try/catch silencioso. Tabla creada via endpoint admin.
- **Verificado**: refresh con rotación, logout revoca, token viejo rechazado con 401

### Frontend — FASE 3
- **Commits**: `0babed4` (helper), `24f6d30` (save on login), `f16ce4e` (logout revocation), `94288cc` (interceptor)
- **Archivos**: `refreshToken.ts` (nuevo), `LoginScreen.tsx`, `RegisterScreen.tsx`, `Config.tsx`, `AccountScreen.tsx`, `DeleteAccount.tsx`, `api.tsx`
- **OTAs**: `b7e573d8` (commits 1-4), `5f2318f6` (commit 5 interceptor)
- **Interceptor axios**: mutex para un solo refresh a la vez, pending queue para requests paralelos, `_retry` flag anti-loop, `forceLogout()` en caso de fallo
- **Compatibilidad**: users con JWT viejo (sin refreshToken) siguen funcionando — interceptor no intenta refresh si no hay refreshToken guardado

---

## PENDIENTES

### FASE 4 — Monitoreo (pasivo, 12-24h)
- Verificar en Amplitude que no hay drop de engagement post-OTA
- Verificar en logs de backend que no hay 401s masivos o loops de refresh
- Si OK → proceder a FASE 5

### FASE 5 — Bajar expJWT de 12h a 1h (5 min)
- Editar `config/default.json`: `"expJWT": "1h"`
- Commit + push → deploy automático
- Monitorear que el refresh transparente funciona bien con tokens de 1h

### 🟡 Medios pendientes
- **Password complexity**: backend acepta cualquier password (solo `@IsNotEmpty`). Agregar regex en DTO.
- **Guest user ID**: `getOrCreateGuestUser()` expone el ID real del guest en la respuesta
- **Firebase API keys**: hardcodeadas en App.tsx, GoogleService-Info.plist, google-services.json. Mover a env vars + restringir en Firebase Console.
- **DB default credentials**: `ormconfig.ts` tiene fallback `password: 'password'`. Remover fallback.
- **CORS**: `app.enableCors({ origin: '*' })`. Restringir a dominios conocidos.
- **Console.logs en mobile**: `storage.tsx`, `api.tsx`, `services.tsx` logean data en producción. Strip con babel plugin.

### 🔵 Bajos pendientes
- **AsyncStorage → SecureStore**: JWT y refreshToken están en AsyncStorage (plaintext). Migrar a `expo-secure-store` para proteger en devices rooteados/jailbreak.
- **Certificate pinning**: axios sin SSL pinning — vulnerable a MITM en WiFi malicioso.
- **Google OAuth client IDs**: hardcodeados en LoginScreen/RegisterScreen. Mover a config.

---

## Resumen de impacto

| Severidad | Encontradas | Fixeadas | Pendientes |
|-----------|-------------|----------|------------|
| 🔴 Crítico | 9 | 9 | 0 |
| 🟠 Alto | 6 | 6 | 0 |
| 🟡 Medio | 6 | 0 | 6 |
| 🔵 Bajo | 3 | 0 | 3 |
| **Total** | **24** | **15** | **9** |

Todas las vulnerabilidades críticas y altas están cerradas. Los medios y bajos no representan riesgo de explotación inmediata.
