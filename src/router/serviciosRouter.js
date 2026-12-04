import express from 'express';
import { check, param } from "express-validator";
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateJWT } from '../middlewares/validateJwt.js';
import { isAdminRole } from '../middlewares/isAdminRole.js';
import { creatAService, deleteServicioById, getAllServices, getAServiceById, updateService } from '../controllers/servicioController.js';


const routerServicios = express.Router()

/**
 * @swagger
 * /servicios:
 *   get:
 *     summary: Lista todos los servicios
 *     tags: [Servicios]
 *     responses:
 *       200:
 *         description: Array con todos los servicios
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: recibiendo servicios...
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
//GET ALL SERVICES <urlBase>/api/v1/servicios
routerServicios.get('/servicios', getAllServices);

    

/**
 * @swagger
 * /servicios/{id}:
 *   get:
 *     summary: Obtiene un servicio por su ID
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     responses:
 *       200:
 *         description: Servicio encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: recibiendo un servicio...
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
//GET A SERVICE BY ID <urlBase>/api/v1/servicios
routerServicios.get('/servicios/:id', [
    param("id", "El ID del servicio debe ser un número entero").isInt(), validateInputs], getAServiceById
);



/**
 * @swagger
 * /servicios:
 *   post:
 *     summary: Crea un servicio
 *     tags: [Servicios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       201:
 *         description: Servicio creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: creando un servicio...
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         $ref: '#/components/responses/SolicitudInvalida'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
//CREATE A SERVICE <urlBase>/api/v1/servicios
routerServicios.post('/servicios', [
    validateJWT,
    //nombre
    check("nombre").not().isEmpty().withMessage("El nombre del servicio es obligatorio"), // o .notEmpty()
    //descripcion
    check("descripcion").not().isEmpty().withMessage("la descripción del servicio es obligatoria"), // o .notEmpty()
    validateInputs], creatAService
);



/**
 * @swagger
 * /servicios/{id}:
 *   put:
 *     summary: Actualiza un servicio por su ID
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioUpdate'
 *     responses:
 *       200:
 *         description: Servicio actualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio actualizado correctamente...
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         $ref: '#/components/responses/SolicitudInvalida'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
//UPDATE A SERVICE BY ID <urlBase>/api/v1/servicios
routerServicios.put('/servicios/:id', [
    validateJWT,
    //nombre
    check("nombre").not().isEmpty().withMessage("El nombre del servicio es obligatorio"), // o .notEmpty()
    //descripcion
    check("descripcion").not().isEmpty().withMessage("La descripción del servicio es obligatoria"), // o .notEmpty()
    //id
    param("id", "El ID del servicio debe ser un número entero").isInt(), 
    validateInputs], updateService
);



/**
 * @swagger
 * /servicios/{id}:
 *   delete:
 *     summary: Elimina un servicio por su ID
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     responses:
 *       200:
 *         description: Servicio eliminado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio eliminado correctamente...
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
//ELIMINAR A SERVICE BY ID <urlBase>/api/v1/servicios
routerServicios.delete('/servicios/:id', [
    validateJWT,
    isAdminRole,
    //id
    param("id", "El ID del servicio debe ser un número entero").isInt(),
    validateInputs], deleteServicioById
);



export default routerServicios;