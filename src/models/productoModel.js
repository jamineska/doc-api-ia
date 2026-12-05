import { productosQueries } from "../bbdd/consultaProductos.js";
import {pool} from "../config/pgConnect.js";


export const productModel = {
    //getAllProducts
    /**
     * Consulta todos los productos en PostgreSQL.
     * @returns {Promise<Array<Object>>} Array de filas con los productos.
     */
    async findAllProducts () {
        try {
            const query = productosQueries.getAllProducts;
            const result = await pool.query (query);
            return result.rows; // Devuelve el array con los registros
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //getAProductById
    /**
     * Consulta un producto por su ID.
     * @param {number|string} id - ID del producto.
     * @returns {Promise<Object|undefined>} Fila del producto o undefined si no existe.
     */
    async  findProductById(id) {
        try {
            const query = productosQueries.getAProductsById;
            const result = await pool.query (query,[id]);
            return result.rows[0]; // Devuelve un registro
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //creatAProduct
    /**
     * Inserta un nuevo producto.
     * @param {string} nombre - Nombre del producto.
     * @param {string} descripcion - Descripción del producto.
     * @returns {Promise<Object>} Fila del producto creado.
     */
    async creatProduct (nombre, descripcion, precio, categoria, imagen_url) {
        try {
            const query = productosQueries.creatAProducts;
            const values = [nombre, descripcion, precio, categoria, imagen_url];
            const result = await pool.query (query, values);
            return result.rows[0]; // Devuelve producto recien creado
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //updateAProduct
    /**
     * Actualiza un producto existente.
     * @param {number|string} id - ID del producto.
     * @param {string} nombre - Nuevo nombre.
     * @param {string} descripcion - Nueva descripción.
     * @returns {Promise<Object|null>} Fila actualizada o null si no existe.
     */
    async updateById (nombre, descripcion,  precio, categoria, imagen_url, id) {
        try {
            const query = productosQueries.updateAProducts;
            const values = [nombre, descripcion, precio, categoria, imagen_url, id];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // Devuelve el registro cambiado o nulo si ya existe
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //deleteAProductById
    /**
     * Elimina un producto por su ID.
     * @param {number|string} id - ID del producto.
     * @returns {Promise<Object|null>} Fila eliminada o null si no existe.
     */
    async deleteProductById (id) {
        try {
            const query = productosQueries.deleteAProductsById;
            const values = [id];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // // Si el ID no existe, devuelve null
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },
};