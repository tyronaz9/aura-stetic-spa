# Frontend web — Aura Stetic Spa

Aplicación Angular que consume la API de reservas. La guía completa del proyecto y Docker Compose está en el [README de la raíz](../README.md).

## Desarrollo local

```powershell
npm ci
npm start
```

Abre http://localhost:4200. Para probar las reservas, inicia también la API desde `api/` con `npm ci` y `npm run dev`.

## Compilación de producción

```powershell
npm ci
npm run build
```

Angular genera los archivos estáticos en `dist/web/browser/`. La configuración de producción usa la API pública `https://aura-spa-api.onrender.com/api`. Para publicar en MochaHost/Plesk, sube el contenido de esa carpeta al directorio web configurado para `spa.tymesa.ec`.

Para levantar frontend, API y PostgreSQL juntos en contenedores, usa desde la raíz `docker compose up --build`; la web local queda disponible en http://localhost:8080.

## Pruebas

```powershell
npm test
```
