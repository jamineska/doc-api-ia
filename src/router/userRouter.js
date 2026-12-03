import express from 'express';
import { check, param } from "express-validator";
import { validateInputs } from '../middlewares/validateInputs.js';
import { createUser, deleteUserById, getAllUsers, getUserByEmail, getUserById, updateUser } from '../controllers/userController.js';


const router = express.Router();

// Obtener todos los usuarios
router.get('/', getAllUsers);

// Buscar usuario por email (va antes de /:id para evitar conflictos)
router.get('/email/:email', [
    param('email', 'El email debe ser válido').isEmail(),
    validateInputs
], getUserByEmail);

// Obtener usuario por ID
router.get('/:id', [
    param('id', 'El ID debe ser un número entero válido').isInt(),
    validateInputs
], getUserById);

// Crear un nuevo usuario
router.post('/', [
    check('name', 'El nombre es obligatorio').trim().notEmpty(),
    check('email', 'Debe ser un correo electrónico válido').isEmail().normalizeEmail(),
    check('password', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
    check('role', 'El rol no es válido').optional().isIn(['user', 'admin']),
    validateInputs
], createUser);

// Actualizar un usuario
router.put('/:id', [
    param('id', 'El ID debe ser un número entero válido').isInt(),
    check('name', 'El nombre es obligatorio').trim().notEmpty(),
    check('email', 'Debe ser un correo electrónico válido').isEmail().normalizeEmail(),
    check('role', 'El rol no es válido').optional().isIn(['user', 'admin']),
    validateInputs
], updateUser);

// Eliminar un usuario
router.delete('/:id', [
    param('id', 'El ID debe ser un número entero válido').isInt(),
    validateInputs
], deleteUserById);

export default router;