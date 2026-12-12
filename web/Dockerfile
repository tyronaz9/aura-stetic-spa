FROM node:22-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG API_URL=http://localhost:3000/api
RUN sed -i "s#apiUrl: '[^']*'#apiUrl: '${API_URL}'#" src/environments/environment.ts
RUN sed -i "s#apiUrl: '[^']*'#apiUrl: '${API_URL}'#" src/environments/environment.production.ts
RUN npm run build

FROM nginx:1.29-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/web/browser /usr/share/nginx/html

EXPOSE 80
