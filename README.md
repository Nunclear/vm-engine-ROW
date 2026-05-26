# Visual Novel Scripting Editor

Editor visual de ejemplo para crear novelas visuales usando nodos.

## Requisitos para modo web

- Node.js 18 o superior
- npm

## Ejecutar en navegador

```bash
npm install
npm run dev
```

Abre la URL que muestre Vite, normalmente `http://localhost:1420`.

## Ejecutar como escritorio con Tauri

Tauri necesita Rust/Cargo instalado en tu sistema. En Windows también necesitas Microsoft C++ Build Tools y WebView2.

Comprueba primero:

```bash
cargo --version
rustc --version
```

Luego ejecuta:

```bash
npm run tauri dev
```

## Nota sobre Tailwind

Este ejemplo usa Tailwind CSS 3.x para mantener la configuración clásica con PostCSS:

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
```

Si ya instalaste dependencias con Tailwind 4.x, borra `node_modules` y `package-lock.json` antes de reinstalar.

En Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
npm run dev
```

En CMD:

```bat
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```
