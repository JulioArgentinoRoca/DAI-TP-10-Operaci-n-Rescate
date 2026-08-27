
| N | Archivo | Problema encontrado | Como lo detectaron | Solucion aplicada |
|---|---------|---------------------|--------------------|-------------------|
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 2 | app.js | app.use("/api/loginn", authRoutes); --> login tiene doble n | visto en el archivo al tratar de hacer requests en postman | se modifico |
| 3 | app.js | /login tiene adentro /login | queriamos hacer una request, y vimos que habia que escribir login/login | se cambio /login por /auth |
| 4 | app.js | al no mandar datos, manda un destructuring error | request a api/auth/register sin datos | se agrego app.use(express.json()); a app.js |
| 5 | toke.js | module.exports le faltaba la s al final | request en postman a /register devolvia signToken is not a function | se agrego la s |
| 6 | db.js? | al registrarse un usuario, no es guardado (no se crea) | request de register y luego de login | se invirtio el orden |
| 7 | .env, .gitignore | .env no esta incluido en el .gitignore | se ve en la carpeta | se agrego al .gitignore |
| 8 | token.js | el nombre de la variable de entorno tiene una T de mas | lo vimos (de pura suerte) | se elimino la T extra |
| 9 | authMiddleware.js | Para descodificar una web token es necesario usar la clave | Hice un (varios en realidad) request de PUT a auth/register y depsues trate de hacer otro request GET a users/me. Siempre me tiraba usuario no encontrado. Hice un console.log de los users de la db y SI que estaba mi usuario. Luego, hice un console log de la token descifrada y me tiraba esto: { role: 'user', iat: 1787866797, exp: 1787870397 }. Ya casi llorando, porque estuve un rato largo con las manos en la cabeza tratando de encontrar el error, agarre la token que me tiraba el PUT y le dije a deepseek que la trate de descifrar (queria ver si quiza, a pesar de que en el codigo se veia que la token se creaba con los datos correctos, por alguna razon la token llegaba mal) y me tiro que para conseguir el resto de la data de la token era necesaria la key. Me queria matar | se importa la key y se usa en el lugar apropiado. |
| 10 | token.js | la token sign solo guardaba el rol del usuario. | probe lo que hice en la 9, no funciono. Me puse a ver de vuelta si quiza se firmaba mal, y luego me di cuenta de que en ningun momento se guarda ningun dato que permita identificar al usuario en la token. | hice que ahora se guardase la id del usuario |
| 11? | token.js | tiempo de expiracion: 2 segundos | lo encontre cuando vi lo de arriba, pero probe a ponerle 1s y funciona igual? | ahora es de 1h |
| 12 |  | authContoller.js | "Cannot set headers after they are sent to the client" al tratar de hacer auth/login, eso me hizo chequear el authController, y me di cuenta de que antes de cada res. deberia ir un return (porque ahi termina el programa) | se agregaron los returns que faltaban |
| 13 | authContoller.js | en el compare de bcrypt la contra hasheada y la que inputeo el usuario estaban en el orden incorrecto | tratando de hacer login, me tiraba siempre credenciales invalidas, con console.log chequie que user SI estaba en la db (que era el primer .res), asi que tenia que ser el bcrypt | se invirtio el orden para que sea correcto. |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |
| 1 | node_modules, .gitignore | node modules estaba incluido | se ve en la carpeta | se agrego el .gitignore |






