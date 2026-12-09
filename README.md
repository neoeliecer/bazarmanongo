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

## 📁 Estructura

- `index.html` — contenido de la página
- `styles.css` — estilos y diseño navideño
- `script.js` — filtros de participantes, efecto de nieve y contador de visitantes

## 👁 Contador de visitantes

- **Worker:** `bazar-contador` (Cloudflare Workers) en `https://bazar-contador.matrixpaginas.workers.dev/`
- **Almacenamiento:** namespace KV `bazar-contador`
- Cuenta una vez por navegador (localStorage); usa `?action=increment` para sumar
