# MavyStar — página oficial (fase 1, pruebas)

Página estática para GitHub Pages. No necesita servidor.

## Qué cambiar y dónde (todo en `index.html`, bloque `CONFIG` al inicio del script)
- `links`: enlaces de Stripchat (afiliado Stripcash), MyClub, redes y otras salas. Hoy son genéricos.
- `saludo`: ruta del audio de bienvenida (ej. `media/saludo.mp3`). Vacío = no suena.
- `horario`: hora de inicio y fin de sus transmisiones en hora de Colombia.
- `eventos`: shows especiales (fecha, texto, horas en UTC). Al terminar, desaparecen solos.
- `momentos`: qué clips salen como historias.

## Fotos y videos
Todo está en `media/`. Para cambiar una foto, reemplaza el archivo con el mismo nombre.

## Publicar
1. Crea un repositorio (por ejemplo `mavystar-official`) y sube TODO el contenido de esta carpeta.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)`.
3. En 1–2 minutos queda en `https://<usuario>.github.io/mavystar-official/`.
