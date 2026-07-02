# NodeRoute — landing

Landing estática (HTML/CSS/JS sin build). Copiar la carpeta tal cual al repo.

## Estructura
```
index.html
css/styles.css
js/main.js
assets/favicon.svg
```

## Uso
Abrir `index.html` directamente o servir con cualquier estático:
```
npx serve .
```

## Notas
- Sin dependencias de build ni framework. Fuentes vía Google Fonts (Space Grotesk, Inter, IBM Plex Mono).
- Formulario de waitlist (`#waitlist-form`) valida en cliente y hace `console.log` del payload. Punto de integración marcado en `js/main.js` para conectar el endpoint real (`/api/waitlist`).
- Paleta neutra: fondo `#F4F4F1`, tablero `#1B1D1B`, único acento `#45564C` (salvia oscuro) usado solo en CTA y detalles.
- Animación limitada a dos momentos: el tablero tipo aeropuerto (hero) y un fade-in sutil por sección al hacer scroll. Ambos respetan `prefers-reduced-motion`.
