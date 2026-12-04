import express from 'express';
import { check, param } from "express-validator";
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateJWT } from '../middlewares/validateJwt.js';
import { isAdminRole } from '../middlewares/isAdminRole.js';
import { createUser, deleteUserById, getAllUsers, getUserByEmail, getUserById, getUserProfile, loginUser, logoutUser, renewToken, updateUser } from '../controllers/userController.js';


const router = express.Router();

// 1. RUTAS ESTÁTICAS:

// Obtener todos los usuarios
router.get('/', getAllUsers);


// Crear un nuevo usuario
router.post('/', [
    check('name', 'El nombre es obligatorio').trim().notEmpty(),
    check('email', 'Debe ser un correo electrónico válido').isEmail().normalizeEmail(),
    check('password', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
    check('role', 'El rol no es válido').optional().isIn(['user', 'admin']),
    validateInputs
], createUser);


// Iniciar sesión
router.post('/login', [
    check('email', 'Debe ser un correo electrónico válido').isEmail().normalizeEmail(),
    check('password', 'La contraseña es obligatoria').notEmpty(),
    validateInputs
], loginUser);


// Cerrar sesión
router.post('/logout', logoutUser);


// Renovar token (ruta protegida)
router.get('/renew', validateJWT, renewToken);

// Perfil (ruta protegida)
router.get('/profile', [validateJWT, isAdminRole], getUserProfile);

// 2. RUTAS DINÁMICAS

// Buscar usuario por email (va antes de /:id para evitar conflictos)
router.get('/email/:email', [
    param('email', 'El email debe ser válido').isEmail(),
    validateInputs
], getUserByEmail);



// Obtener usuario por ID
router.get('/:uid', [
    param('uid', 'El UID debe ser un número entero válido').isInt(),
    validateInputs
], getUserById);



// Actualizar un usuario
router.put('/:uid', [
    param('uid', 'El UID debe ser un número entero válido').isInt(),
    check('name', 'El nombre es obligatorio').trim().notEmpty(),
    check('email', 'Debe ser un correo electrónico válido').isEmail().normalizeEmail(),
    check('role', 'El rol no es válido').optional().isIn(['user', 'admin']),
    validateInputs
], updateUser);



// Eliminar un usuario
router.delete('/:uid', [
    param('uid', 'El UID debe ser un número entero válido').isInt(),
    validateInputs
], deleteUserById);




export default router;