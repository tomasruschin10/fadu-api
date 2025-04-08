# Módulo de Foro MVP

Este módulo implementa las funcionalidades básicas de un foro, incluyendo threads (hilos de discusión), posts, comentarios y sistema de votos.

## Estructura de Datos

### Thread
- Representa un tema o hilo de discusión.
- Campos:
  - `thread_id`: Identificador único
  - `name`: Nombre del thread
  - `description`: Descripción opcional
  - `created_at`: Fecha de creación
  - `updated_at`: Fecha de última actualización
  - `moderator_id`: ID del usuario moderador (opcional)

### Post
- Representa una publicación dentro de un thread.
- Campos:
  - `post_id`: Identificador único
  - `thread_id`: ID del thread al que pertenece
  - `user_id`: ID del usuario que creó el post
  - `title`: Título del post
  - `content`: Contenido del post
  - `is_pinned`: Indica si el post está fijado
  - `is_deleted`: Indica si el post ha sido eliminado (soft delete)
  - `created_at`: Fecha de creación
  - `updated_at`: Fecha de última actualización
  - `last_activity_at`: Fecha de última actividad
  - `image_id`: ID de la imagen asociada al post (opcional)

### Comment
- Representa un comentario en un post.
- Campos:
  - `comment_id`: Identificador único
  - `post_id`: ID del post al que pertenece
  - `user_id`: ID del usuario que comentó
  - `content`: Contenido del comentario
  - `is_deleted`: Indica si el comentario ha sido eliminado (soft delete)
  - `created_at`: Fecha de creación
  - `updated_at`: Fecha de última actualización

### Vote
- Representa un voto en un post.
- Campos:
  - `vote_id`: Identificador único
  - `post_id`: ID del post votado
  - `user_id`: ID del usuario que votó
  - `vote_type`: Tipo de voto (1 para positivo, -1 para negativo)
  - `created_at`: Fecha de creación

### Image
- Representa una imagen que puede ser asociada a un post.
- Campos:
  - `image_id`: Identificador único
  - `url`: URL de la imagen
  - `created_at`: Fecha de creación
## Relaciones

- Un Thread tiene muchos Posts
- Un Post pertenece a un Thread
- Un Post tiene muchos Comments
- Un Post tiene muchos Votes
- Un Post puede tener una Image (opcional)
- Un User tiene muchos Posts, Comments y Votes
- Un User puede moderar muchos Threads (opcional)
- Una Image puede estar asociada a muchos Posts

## Funcionalidades

1. **Creación de Threads**
   - Los usuarios pueden crear nuevos threads para iniciar discusiones.

2. **Creación de Posts**
   - Los usuarios pueden crear posts dentro de los threads existentes.
   - Los posts pueden incluir una imagen opcional.

3. **Comentarios**
   - Los usuarios pueden comentar en los posts existentes.

4. **Sistema de Votos**
   - Los usuarios pueden votar positiva o negativamente los posts.

5. **Conteo Dinámico**
   - El conteo de posts en threads, comentarios en posts y votos se calcula dinámicamente.

6. **Soft Delete**
   - Los posts y comentarios se marcan como eliminados en lugar de eliminarlos físicamente de la base de datos.

7. **Moderación de Threads** (opcional)
   - Los usuarios pueden ser asignados como moderadores de threads específicos.

8. **Gestión de Imágenes**
   - Los usuarios pueden adjuntar una imagen a sus posts.
## Consideraciones Técnicas

- Utilizar índices en las columnas `thread_id`, `post_id`, `user_id` y `image_id` para optimizar las consultas.
- Implementar lógica de paginación para manejar grandes volúmenes de datos.
- Considerar la implementación de caché para mejorar el rendimiento en consultas frecuentes.
- Manejar adecuadamente las transacciones al crear/actualizar múltiples entidades relacionadas.
- Implementar un sistema de almacenamiento y gestión de imágenes eficiente.

## Posibles Mejoras Futuras

- Implementar un sistema de etiquetas para los threads y posts.
- Agregar funcionalidad de búsqueda en threads y posts.
- Implementar notificaciones para nuevos comentarios o respuestas.
- Agregar sistema de reporte de contenido inapropiado.
- Implementar un sistema de reputación de usuarios basado en sus contribuciones y votos recibidos.
- Permitir múltiples imágenes por post.

## Notas de Implementación

- Asegurarse de manejar adecuadamente los permisos de usuarios para crear, editar y eliminar contenido.
- Implementar validaciones para prevenir spam y contenido inapropiado.
- Considerar la implementación de rate limiting para prevenir abusos.
- Mantener un registro de auditoría para acciones importantes (creación/eliminación de threads, moderación, etc.).
- Implementar un sistema de validación y procesamiento de imágenes (tamaño, formato, etc.).
- Considerar la implementación de un CDN (Content Delivery Network) para servir imágenes de manera eficiente.