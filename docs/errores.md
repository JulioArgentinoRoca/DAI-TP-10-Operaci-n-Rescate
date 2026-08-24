
| N | Archivo | Problema encontrado | Como lo detectaron | Solucion aplicada |
|---|---------|---------------------|--------------------|-------------------|
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 2 | app.js | app.use("/api/loginn", authRoutes); --> login tiene doble n | visto en el archivo al tratar de hacer requests en postman | se modifico |
| 3 | app.js | /login tiene adentro /login | queriamos hacer una request, y vimos que habia que escribir login/login | se cambio /login por /auth |
| 4 | app.js | al no mandar datos, manda un destructuring error | request a api/auth/register sin datos | se agrego app.use(express.json()); a app.js |
| 5 | toke.js | module.exports le faltaba la s al final | request en postman a /register devolvia signToken is not a function | se agrego la s |
| 6 | db.js? | al registrarse un usuario, no es guardado (no se crea) | request de register y luego de login | se invirtio el orden |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |






