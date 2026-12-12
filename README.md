# Aura Stetic Spa

Aplicación web SPA de reserva y administración de citas para un centro de estética.

## Servicios

- Frontend Angular estático; Nginx lo sirve en el stack Docker local.
- API Node.js con Express.
- PostgreSQL persistente.
- API pública desplegada: https://aura-spa-api.onrender.com
- Salud de la API: https://aura-spa-api.onrender.com/api/salud

## Requisitos

- Docker Desktop con Docker Compose.
- Git.
- Node.js 22 o superior para ejecución sin contenedores.

## Ejecución local completa

1. Copia la plantilla de variables:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Cambia `POSTGRES_PASSWORD` en `.env`.

3. Construye e inicia los tres servicios:

   ```powershell
   docker compose up --build
   ```

4. Abre:

   - Web: http://localhost:8080
   - API: http://localhost:3000/api/reservas
   - Salud: http://localhost:3000/api/salud

Comandos útiles:

```powershell
docker compose ps
docker compose logs api
docker compose restart api
docker compose down
docker compose down -v
```

`down -v` elimina también los datos locales. No lo uses si deseas conservarlos.

## Ejecución local sin Docker

API:

```powershell
cd api
npm ci
npm test
npm run dev
```

Web:

```powershell
cd web
npm ci
npm start
```

La web local se abre en http://localhost:4200.

## Variables de entorno

Consulta `.env.example`. El archivo `.env` real no debe versionarse.

| Variable | Uso |
|---|---|
| `POSTGRES_DB` | Nombre de la base PostgreSQL |
| `POSTGRES_USER` | Usuario de PostgreSQL |
| `POSTGRES_PASSWORD` | Contraseña de PostgreSQL |
| `API_PORT` | Puerto publicado de la API |
| `WEB_PORT` | Puerto publicado del frontend |
| `CORS_ORIGINS` | Orígenes web separados por comas |
| `API_URL` | URL base de la API compilada en Angular |

## Despliegue actual

- **Frontend:** Angular compilado y publicado en MochaHost/Plesk bajo `https://spa.tymesa.ec`, subdominio de `tymesa.ec`; el dominio raíz se administra fuera de MochaHost.
- **API:** servicio Docker `aura-spa-api` en Render, disponible en `https://aura-spa-api.onrender.com`.
- **Base de datos:** PostgreSQL administrada en Render (`aura-spa-db`).

### API y PostgreSQL en Render

1. Configura el servicio web de la API para construir desde el contexto `api/` usando `api/Dockerfile`.
2. Configura `/api/salud` como health check.
3. En las variables del servicio, configura `DATABASE_URL` con la URL interna de PostgreSQL, `CORS_ORIGINS=https://spa.tymesa.ec` y `NODE_ENV=production`. Render proporciona `PORT`; la API selecciona PostgreSQL cuando existe `DATABASE_URL`.
4. No publiques los valores de variables, cadenas de conexión ni contraseñas. Comprueba en el panel que la base esté disponible y realiza una prueba de persistencia después de reiniciar la API.

### Frontend estático en MochaHost/Plesk

1. En `web/`, instala dependencias y compila Angular:

   ```powershell
   npm ci
   npm run build
   ```

2. Sube el contenido de `web/dist/web/browser/` al directorio web de `spa.tymesa.ec` en Plesk.
3. La configuración de producción apunta a `https://aura-spa-api.onrender.com/api`. Verifica que el dominio use HTTPS y que el API permita el origen del frontend.

### Docker local

`docker compose up --build` levanta PostgreSQL, API y frontend para reproducir la solución localmente. Usa `docker compose ps` para comprobar los servicios y `docker compose logs api` para revisar los logs.

Railway es una alternativa de despliegue; compara las condiciones, la persistencia y los costos vigentes antes de elegir otra plataforma.



