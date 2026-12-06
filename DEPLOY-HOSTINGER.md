# Despliegue en Hostinger — Connectastudio

Sitio estático (SPA de React) + un único archivo PHP para el formulario.

## Generar el paquete

```bash
npm run build
```

Esto regenera `public/sitemap.xml` y compila a `dist/`. El zip listo para subir
es `connectastudio-hostinger.zip` (se recrea con el comando de la sección
"Regenerar el zip" más abajo).

## Subir

1. hPanel → **Archivos → Administrador de archivos**
2. Entra en `public_html/`
3. **Borra el contenido anterior** (si es un redespliegue)
4. Sube `connectastudio-hostinger.zip`
5. Clic derecho → **Extraer**
6. Borra el zip del servidor

El contenido va en la **raíz** de `public_html/`, no dentro de una subcarpeta.
Debe quedar `public_html/index.html`, no `public_html/dist/index.html`.

## Verificar tras subir

- [ ] `https://connectastudio.com` carga
- [ ] **Recarga forzada en `/proyectos`** — si da 404, el `.htaccess` no se subió
- [ ] El CSS y el JS cargan (si el sitio sale sin estilos, revisa `assets/`)
- [ ] Envía una prueba desde `/contacto` y confirma que llega el correo
- [ ] `https://connectastudio.com/sitemap.xml` devuelve XML

## Requisito del formulario

`contact.php` usa `mail()` de PHP. Para que funcione:

En hPanel → **Emails → Cuentas de correo**, deben existir:

- `hola@connectastudio.com` — buzón que **recibe** los mensajes
- `no-reply@connectastudio.com` — remitente

El `From` tiene que ser una dirección del propio dominio o Hostinger rechaza el
envío. El correo de quien escribe va en `Reply-To`, así que puedes responder
directamente desde el mensaje recibido.

Si quieres cambiar el buzón de destino, edita las constantes `MAIL_TO` /
`MAIL_FROM` al principio de [public/contact.php](public/contact.php) — no en
`dist/`, que se sobrescribe en cada build.

## El .htaccess

Es el archivo crítico y **empieza por punto**, así que el Administrador de
archivos de hPanel lo oculta por defecto (hay que activar "mostrar archivos
ocultos" para verlo). Se encarga de:

- Fallback SPA → sin él, cualquier ruta que no sea `/` da 404 al recargar
- Excluir del fallback `contact.php`, `sitemap.xml` y `robots.txt`
- Compresión y caché inmutable de los assets con hash (el HTML nunca se cachea)
- Cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`, …)

## Regenerar el zip

El zip debe llevar rutas con `/` y conservar el `.htaccess`. `Compress-Archive`
a secas genera rutas con `\` que el descompresor de hPanel no interpreta como
carpetas, y el sitio queda sin CSS. Usa esto en PowerShell:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
$src = "$PWD\dist"; $out = "$PWD\connectastudio-hostinger.zip"
if (Test-Path $out) { Remove-Item $out -Force }
$zip = [System.IO.Compression.ZipFile]::Open($out, 'Create')
try {
  $srcFull = (Resolve-Path $src).Path.TrimEnd('\') + '\'
  Get-ChildItem $src -Recurse -File -Force | ForEach-Object {
    $rel = $_.FullName.Substring($srcFull.Length).Replace('\','/')
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, 'Optimal') | Out-Null
  }
} finally { $zip.Dispose() }
```

## Tras el primer despliegue

- **SSL**: hPanel → Seguridad → SSL. Instala el certificado gratuito y activa
  "Forzar HTTPS". Los `<loc>` del sitemap ya son `https://`.
- **Search Console**: envía `https://connectastudio.com/sitemap.xml`.

## Notas

- No subas `.env`, `node_modules/` ni el código fuente. El zip solo lleva
  `dist/`, que es exactamente lo que debe ser público.
- El `.htaccess` ya bloquea el acceso a `.env`, `*.log`, `*.md` y `package.json`
  por si alguno acabara subido por error.
- `_redirects` viaja en el zip pero es de Netlify; en Apache es inerte. No
  molesta y evita mantener dos builds distintos.
