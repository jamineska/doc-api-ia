import express from 'express';
import { check, param } from "express-validator";
import { validateInputs } from '../middlewares/validateInputs.js';
import { validateJWT } from '../middlewares/validateJwt.js';
import { isAdminRole } from '../middlewares/isAdminRole.js';
import { uploadProductImg} from '../middlewares/uploadImg.js';
import { creatAproduct, deleteProductById, getAllProducts, getAProductById, updateProduct } from '../controllers/productoController.js'


const routerProductos = express.Router();



/**
 * @swagger
 * /productos:
 *   get:
 *     summary: Lista todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Array con todos los productos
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
 *                   example: recibiendo todos los productos...
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
routerProductos.get('/productos', getAllProducts);

/**
 * @swagger
 * /productos/{id}:
 *   get:
 *     summary: Obtiene un producto por su ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto encontrado (el controlador actual no incluye el campo data)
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
 *                   example: recibiendo un producto
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
routerProductos.get('/productos/:id', [
    param("id", "El ID del servicio debe ser un número entero").isInt(), validateInputs
], getAProductById);

/**
 * @swagger
 * /productos:
 *   post:
 *     summary: Crea un producto
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       201:
 *         description: Producto creado correctamente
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
 *                   example: Producto creado correctamente...
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         $ref: '#/components/responses/SolicitudInvalida'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
routerProductos.post('/productos', [
    validateJWT, uploadProductImg,
    //nombre
    check("nombre").not().isEmpty().withMessage("El nombre del servicio es obligatorio"), // o .notEmpty()
    //descripcion
    check("descripcion").not().isEmpty().withMessage("La descripcón del servicio es obligatoria"), // o .notEmpty()
    validateInputs
], creatAproduct);

/**
 * @swagger
 * /productos/{id}:
 *   put:
 *     summary: Actualiza un producto por su ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/ProductoUpdate'
 *     responses:
 *       200:
 *         description: Producto actualizado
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
 *                   example: actualizando un producto...
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         $ref: '#/components/responses/SolicitudInvalida'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
routerProductos.put('/productos/:id', [
    validateJWT, uploadProductImg,
    //nombre
    check("nombre").not().isEmpty().withMessage("El nombre del servicio es obligatorio"), // o .notEmpty()
    //descripcion
    check("descripcion").not().isEmpty().withMessage("La descripción del servicio es obligatoria"), // o .notEmpty()
    //id
    param("id", "El ID del servicio debe ser un número entero").isInt(), validateInputs
], updateProduct);

/**
 * @swagger
 * /productos/{id}:
 *   delete:
 *     summary: Elimina un producto por su ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del producto
 *     responses:
 *       200:
 *         description: Producto eliminado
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
 *                   example: eliminando un producto...
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
routerProductos.delete('/productos/:id', [
    validateJWT,
    isAdminRole,
//id
    param("id", "El ID del servicio debe ser un número entero").isInt(), validateInputs
], deleteProductById);

export default routerProductos;