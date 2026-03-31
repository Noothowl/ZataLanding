const router = require('express').Router();
const {validateResource} = require('../middlewares/validateResource');
const { loginSchema } = require('../../dist/middlewares/schemas/auth.schema');
const { loginHandler, logoutHandler, renewTokenHandler } = require('../controllers/auth.controller');
router.post('/login', validateResource(loginSchema), loginHandler);
router.post('/renew', renewTokenHandler);
router.post('/logout', logoutHandler);
module.exports = router;
