# 🎄 Gran Bazar Navideño • Mañongo

Página web del **Gran Bazar Navideño de Mañongo**, una iniciativa de los vecinos de Mañongo para compartir sus emprendimientos con la comunidad.

## 📌 Información del evento

- **Horario:** jueves a sábado 3 pm – 9 pm · domingo 10 am – 4 pm
- **Inauguración:** jueves 3 de diciembre (3 pm – 9 pm)
- **Duración:** 6 semanas (3 dic → 8 de enero)
- **Ubicación:** Área Verde Palma Real (Ref: Los Gochos), Mañongo, Valencia, Carabobo
- **Coordenadas:** 10.242761, -67.998397

## 🛠️ Cómo ver la página

Abre `index.html` en tu navegador, o sirve la carpeta con cualquier servidor estático:

```bash
npx serve .
```

## 📲 Código QR

- El archivo `qr.png` apunta a `https://bazarmanongo.pages.dev` y se muestra en la sección **Compartir** de la página.
- Para regenerarlo (por ejemplo, si cambia el dominio):

```bash
node scripts/generate-qr.js https://nuevo-dominio.pages.dev
```

- Para imprimirlo en afiches o volantes: descárgalo desde el botón "Descargar QR" o usa el archivo `qr.png` (592×592 px).

## 📁 Estructura

- `index.html` — contenido de la página
- `styles.css` — estilos y diseño navideño
- `script.js` — filtros de participantes, efecto de nieve y contador de visitantes
- `qr.png` — código QR de la página (sección Compartir)
- `scripts/generate-qr.js` — regenera el QR

## 👁 Contador de visitantes

- **Worker:** `bazar-contador` (Cloudflare Workers) en `https://bazar-contador.matrixpaginas.workers.dev/`
- **Almacenamiento:** namespace KV `bazar-contador`
- Cuenta una vez por navegador (localStorage); usa `?action=increment` para sumar
