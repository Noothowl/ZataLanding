//Rutas publicas
const router = require('express').Router();
//Ruta de la landpage publica
router.get('/', (req, res) => {
  res.send('Landpage publica');
});

//Ruta exclusiva para usuarios registrados, ESTO DEBERIA IR EN EL USER.ROUTES
router.get('/exclusivo', (req, res) => { //To Do: agregar middleware de autenticacion
  res.send('Landpage exclusiva para usuarios registrados');
});

module.exports = router
