# Security Fixes — 2026-04-23

Auditoría de seguridad identificó 7 vulnerabilidades críticas. Todas fixeadas y desplegadas el mismo día.

## FIX 1 — SQL Injection en userRepository
- **Commit**: `858ef23`
- **Archivo**: `src/modules/database/repositories/userRepository.service.ts`
- **Problema**: `findById()`, `update()`, `delete()` usaban string interpolation en `.where()` — inyección SQL via uid
- **Fix**: Reemplazado con TypeORM parameterized queries (`:id`, `:roleId`)
- **Impacto**: Cualquier endpoint que recibiera un ID de usuario era vulnerable

## FIX 2 — DELETE /user/:id sin autenticación
- **Commit**: `0efbf53`
- **Archivo**: `src/controllers/user/user.controller.ts`
- **Problema**: `@UseGuards` estaba comentado — cualquier request podía borrar cualquier cuenta
- **Fix**: Agregado `@UseGuards(JwtAuthGuard)` + ownership check (`req.user.userId !== id` → 403)
- **Impacto**: Account deletion sin autenticación

## FIX 3 — forgotPassword devolvía token en response
- **Commit**: `a47df50`
- **Archivo**: `src/controllers/auth/auth.service.ts`
- **Problema**: `return token` exponía el reset token en la respuesta HTTP (además de enviarlo por mail)
- **Fix**: Reemplazado con `return { message: 'Código de recuperación enviado' }`
- **Impacto**: Account takeover sin acceso al email de la víctima

## FIX 4 — Firestorage sin auth + sin validación
- **Commit**: `73137cc`
- **Archivo**: `src/controllers/firestorage/firestorage.controller.ts`
- **Problema**: `POST /firestorage/:bucket` sin auth, sin validación de MIME/tamaño, path traversal via originalname
- **Fix**: `@UseGuards(JwtAuthGuard)` en todos los endpoints + validación MIME (images+PDF), max 5MB, bucket whitelist, sanitización de filename
- **Impacto**: Upload arbitrario de malware, path traversal, storage exhaustion

## FIX 5 — Offer/Resource approval sin auth
- **Commit**: `8436a97`
- **Archivos**: `src/controllers/offer/offer.controller.ts`, `src/controllers/resource/resource.controller.ts`
- **Problema**: `PATCH /offer/:id/change-approved-status` y `PATCH /resource/:id/change-approved-status` sin `@UseGuards`
- **Fix**: Agregado `@UseGuards(JwtAuthGuard)`
- **Impacto**: Cualquier request podía aprobar/desaprobar ofertas y recursos

## FIX 6 — Endpoints admin sin verificación de rol
- **Commit**: `49b7477`
- **Archivos**: `src/controllers/auth/admin.guard.ts` (nuevo), `src/controllers/subject/subject.controller.ts`, `src/controllers/subject/subject.module.ts`
- **Problema**: 19 endpoints admin (create, update, delete, seed, cleanup, fix, propagate, load) solo verificaban JWT pero no rol — cualquier estudiante autenticado podía ejecutar operaciones destructivas
- **Fix**: Creado `AdminGuard` que verifica `role_id=1` en DB. Aplicado a los 19 endpoints
- **Impacto**: Estudiantes podían correr migraciones, limpiezas masivas, y modificar datos de producción

## FIX 7 — Debug logs exponen credenciales
- **Commit**: `441a97a`
- **Archivos**: `src/main.ts`, `src/controllers/auth/auth.service.ts`, `src/controllers/ai/ai.service.ts`
- **Problema**: Logs de producción exponían: request body de login (email+password), hash preview de bcrypt, resultado de password comparison, prefijo de API key de Anthropic
- **Fix**: Eliminados todos los console.log de debug en auth y AI
- **Impacto**: Credenciales de usuarios visibles en logs del servidor

## Vulnerabilidades pendientes (no críticas)

- **Alto**: Sin rate limiting en auth endpoints (brute force) — requiere instalar `@nestjs/throttler`
- **Alto**: Ownership check faltante en PUT /posts, /comments, /opinions, /votes
- **Alto**: GET /user/all sin auth (user enumeration)
- **Medio**: JWT sin revocación (12h de validez)
- **Medio**: CORS `origin: '*'`
- **Medio**: JWT token almacenado en AsyncStorage (plaintext) en la app mobile
- **Bajo**: Sin certificate pinning en la app mobile
