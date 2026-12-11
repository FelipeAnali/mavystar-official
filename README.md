# MavyStar Official — Página oficial de la modelo

Página estática (HTML + CSS + JS puro) lista para GitHub Pages. Es la página
oficial de promoción de una sola modelo y todos sus botones llevan a su sala en
Stripchat con el enlace de afiliado.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Estructura de la página: age gate, perfil, bio, horario, galería, pasos, footer y modales legales |
| `styles.css` | Estilos pensados primero para celular |
| `script.js` | **Bloque CONFIG**: lo único que hay que editar (enlace, perfil y horario) |
| `assets/` | Fotos |

## 1. Fotos para `/assets/`

| Archivo | Uso | Tamaño recomendado |
|---|---|---|
| `featured-model.jpg` | Foto principal (perfil) | 800 × 1000 px (vertical 4:5) |
| `gallery-1.jpg` | Galería | 600 × 800 px (vertical 3:4) |
| `gallery-2.jpg` | Galería | 600 × 800 px |
| `gallery-3.jpg` | Galería | 600 × 800 px |

- Solo fotos promocionales que ella haya aprobado. Sin desnudez: es lo que
  exigen las políticas de JuicyAds y la revisión de Stripcash.
- Exporta en JPG con calidad de 75 a 80 %. Cada foto debería pesar menos de
  200 KB para que cargue rápido en datos móviles. Sirve squoosh.app.
- Usa los nombres exactos, en minúscula. Si falta una foto, la página muestra
  un recuadro con el nombre del archivo que hay que subir.

## 2. Qué editar en `script.js` (bloque CONFIG)

- `AFFILIATE_URL`: el deep link de Stripcash a su sala. Mientras te aprueban
  queda `https://stripchat.com/`.
- `SUBID_PARAM`: el nombre del parámetro de sub-ID que use Stripcash. Revísalo
  en su panel.
- `MODEL`: nombre artístico, frase corta, bio, tags e idiomas.
- `SCHEDULE`: el horario **en UTC**. Colombia = UTC − 5, así que
  9:00 pm en Colombia = 02:00 UTC del día siguiente.

## 3. Seguimiento de campañas (JuicyAds)

Pon en el anuncio de JuicyAds tu URL con UTM, por ejemplo:

```
https://TU-USUARIO.github.io/mavystar-official/?utm_source=juicyads&utm_campaign=mobile-latam&utm_content=banner1
```

La página copia esos UTM al enlace de Stripchat y además envía
`subId=juicyads_mobile-latam_banner1`, así ves en Stripcash qué anuncio convierte.

## 4. Publicar en GitHub Pages

1. Crea un repositorio público, por ejemplo `mavystar-official`.
2. Sube `index.html`, `styles.css`, `script.js` y la carpeta `assets/`.
3. Ve a Settings → Pages → Branch: `main` / `(root)` → Save.
4. Al minuto queda en `https://TU-USUARIO.github.io/mavystar-official/`.

## 5. Pendiente

- Cuando Stripcash te dé el widget oficial de estado, pégalo dentro de
  `<div id="status-widget">` y quítale el atributo `hidden`. Nunca escribas
  "LIVE" a mano.
