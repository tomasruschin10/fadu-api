# Implementación del Filtro de Facultad

## Cambios Propuestos

1. Crear un nuevo middleware `FacultyFilterMiddleware`:
   - Archivo: `src/middlewares/faculty-filter.middleware.ts`
   - Funcionalidad: Extraer el ID de la facultad de la solicitud y añadirlo a `req['facultyId']`

2. Modificar los módulos relevantes para usar el middleware:
   - Actualizar `app.module.ts` o los módulos específicos para incluir el middleware

3. Actualizar servicios para utilizar el filtro de facultad:
   - Modificar los métodos de consulta en los servicios para incluir el filtro de facultad

4. Actualizar controladores para pasar el ID de la facultad a los servicios:
   - Modificar los métodos de los controladores para extraer `facultyId` de la solicitud

## Ejemplo de Implementación

### Middleware (faculty-filter.middleware.ts)

```typescript
@Injectable()
export class FacultyFilterMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const facultyId = this.getFacultyId(req);
    if (facultyId) {
      req['facultyId'] = facultyId;
    }
    next();
  }

  private getFacultyId(req: Request): number | null {
    return req.headers['x-faculty-id'] ? Number(req.headers['x-faculty-id']) : null;
  }
}