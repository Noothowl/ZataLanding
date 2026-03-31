const router = require('express').Router();
const { deserializeUser } = require('../middlewares/deserializeUser');
const { requireAuth } = require('../middlewares/requireAuth');
const { authorize} = require('../middlewares/authorize');
const {validateResource} = require('../middlewares/validateResource');

const { createUserSchema, updateUserSchema } = require('../../dist/middlewares/schemas/user.schema');
const { deleteUserSchema, restoreUserSchema} = require('../../dist/middlewares/schemas/common.schema');
const {createManagerHandler, updateUserHandler, deleteUserHandler, restoreUserHandler, createInternalUserHandler, getAllUsersHandler, getAllActiveUsersHandler, getAllDeletedUsersHandler, getUserByIdHandler, getUsersByCompanyHandler, getMyDataHandler, getActiveUsersByCompanyHandler, getDeletedUsersByCompanyHandler} = require('../controllers/users.controller');

const ADMIN = process.env.SUPER_ADMIN_ROLE_ID;
const MANAGER = process.env.USER_MANAGER_ID;
const USER = process.env.USER_USER_ID; 


router.use(deserializeUser);
router.use(requireAuth);
//Ruta para crear un nuevo manager, solo accesible para super admins. Valida el token, autoriza el rol, valida el cuerpo de la solicitud y luego llama al controlador para crear el manager.
router.post('/managers', authorize([ADMIN]), validateResource(createUserSchema), createManagerHandler);
//Ruta para crear un nuevo usuario interno, accesible para super admins y managers. Valida el token, autoriza el rol, valida el cuerpo de la solicitud y luego llama al controlador para crear el usuario interno.
router.post('/internal', authorize([ADMIN, MANAGER]), validateResource(createUserSchema), createInternalUserHandler);
//Ruta para actualizar un usuario, accesible para super admins, managers y usuarios. Valida el token, autoriza el rol, valida el cuerpo de la solicitud y luego llama al controlador para actualizar el usuario.
router.patch('/:id', authorize([ADMIN, MANAGER, USER]), validateResource(updateUserSchema), updateUserHandler);
//Ruta para eliminar un usuario, accesible para super admins y managers. Valida el token, autoriza el rol y luego llama al controlador para eliminar el usuario.
router.delete('/:id', authorize([ADMIN, MANAGER]), validateResource(deleteUserSchema), deleteUserHandler);
//Ruta para restaurar un usuario eliminado, accesible para super admins y managers. Valida el token, autoriza el rol y luego llama al controlador para restaurar el usuario.
router.patch('/restore/:id', authorize([ADMIN, MANAGER]), validateResource(restoreUserSchema), restoreUserHandler);
//Ruta para obtener todos los usuarios, accesible para super admins. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios.
router.get('/', authorize([ADMIN]), getAllUsersHandler);
//Ruta para obtener todos los usuarios activos, accesible para super admins. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios activos.
router.get('/active', authorize([ADMIN]), getAllActiveUsersHandler);
//Ruta para obtener todos los usuarios eliminados, accesible para super admins. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios eliminados.
router.get('/deleted', authorize([ADMIN]), getAllDeletedUsersHandler);
//Ruta para obtener los datos del usuario logeado
router.get('/profile', authorize([ADMIN, MANAGER, USER]), getMyDataHandler);
//Ruta para obtener un usuario por ID, accesible para super admins, managers y usuarios. Valida el token, autoriza el rol y luego llama al controlador para obtener el usuario.
router.get('/:id', authorize([ADMIN, MANAGER, USER]), getUserByIdHandler);
//Ruta para obtener los usuarios de una empresa especifica, accesible para super admins y managers. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios de la empresa.
router.get('/company/:companyId', authorize([ADMIN, MANAGER]), getUsersByCompanyHandler);
//Ruta para obtener los usuarios activos de una empresa especifica, accesible para super admins y managers. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios activos de la empresa.
router.get('/company/active/:companyId', authorize([ADMIN, MANAGER]), getActiveUsersByCompanyHandler);
//Ruta para obtener los usuarios eliminados de una empresa especifica, accesible para super admins y managers. Valida el token, autoriza el rol y luego llama al controlador para obtener los usuarios eliminados de la empresa.
router.get('/company/deleted/:companyId', authorize([ADMIN, MANAGER]), getDeletedUsersByCompanyHandler);

module.exports = router;