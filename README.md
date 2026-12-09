# Aura Stetic Spa
# Informacion
node -v  v26.13.0
ng version
git version 2.46.2.windows.1
Angular CLI       : 22.2.6
Node.js           : 26.13.0
Package Manager   : npm 11.20.0
Operating System  : win32 x64
# Despliegue en la nube (APE-4)
# Paso 1 en otro terminal ejecutar los comandos y no se debe cerrar
# dirección Aura-Stetic-Spa_55\movil>
cd movil
npm install
npx expo start -c o expo start
# Para simular en la web
npx expo start --web

# Para conbrobar los datos guardados
**API pública:** https://aura-stetic-spa-examen.onrender.com/api/reservas
**Consulta de citas por celular:** `GET /api/reservas/cliente?telefono=<numero>`
**Salud:** https://aura-stetic-spa-examen.onrender.com/api/salud



# Para visualizar los datos en aplicacion en citas
Usuario: admin
Contraseña: aura2026

En la página web, el botón **Dashboard** solicita estas credenciales antes de abrir el panel.






# Opcional
# Paso 2 en un terminal ejecutar los comandos y no se debe cerrar
# dirección Aura-Stetic-Spa_55\api>
cd api
npm test
npm start o npm run dev

# Paso 3 en otro terminar ejecutar los comandos y no se debe cerrar
# dirección Aura-Stetic-Spa_55\web>
cd web
npm ci --include=dev
npm start 

Después de ejecutar npm start tiene que dar por ejemplo un link como http://localhost:4200/ ese link copiarlo y pegarlo en el buscador siempre va a ejecutar en el puerto 4200
Para consultar citas en desarrollo local, mantén también la API del paso 2 ejecutándose en el puerto 3000.

# Paso 4 en otro terminal ejecutar los comandos y no se debe cerrar
# dirección Aura-Stetic-Spa_55\movil>
cd movil
npm install
npx expo start -c o expo start
# Para simular en la web
npx expo start --web 

Da un QR que se escanea en la aplicación Expo Go se encuentra play estore 
Genera un link como Web: http://localhost:8081 para simular en un celular se simula en el buscador 



