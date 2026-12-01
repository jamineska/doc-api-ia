import {pool} from "../config/pgConnect.js";
import { servicioQueries } from "../bbdd/consultaServicios.js";


export const servicioModel = {
    //getAllService
    /**
     * Consulta todos los servicios en PostgreSQL.
     * @returns {Promise<Array<Object>>} Array de filas con los servicios.
     */
    async findAllService () {
        try {
            const query = servicioQueries.getAllService;
            const result = await pool.query (query);
            return result.rows; // Devuelve el array con todos los registros
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //getAServiceById
    /**
     * Consulta un servicio por su ID.
     * @param {number|string} id - ID del servicio.
     * @returns {Promise<Object|null>} Fila del servicio o null si no existe.
     */
    async  findOneServiceById(id) {
        try {
            const query = servicioQueries.getAServiceById;
            const result = await pool.query (query, [id]);
            return result.rows[0] || null; // Devuelve un registro o null si no existe
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //creatAService
    /**
     * Inserta un nuevo servicio.
     * @param {string} nombre - Nombre del servicio.
     * @param {string} descripcion - Descripción del servicio.
     * @returns {Promise<Object>} Fila del servicio creado.
     */
    async creatService (nombre, descripcion) {
        try {
            const query = servicioQueries.creatAService;
            const values = [nombre, descripcion];
            const result = await pool.query (query, values);
            return result.rows[0]; // Devuelve los registros recien creados
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //updateAService
    /**
     * Actualiza un servicio existente.
     * @param {number|string} id - ID del servicio a actualizar.
     * @param {string} nombre - Nuevo nombre.
     * @param {string} descripcion - Nueva descripción.
     * @returns {Promise<Object|null>} Fila actualizada o null si no existe.
     */
    async updateById (id, nombre, descripcion) {
        try {
            const query = servicioQueries.updateAService;
            const values = [nombre, descripcion, id];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // Devuelve el registro cambiado o nulo si ya existe
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //deleteAServiceById
    /**
     * Elimina un servicio por su ID.
     * @param {number|string} id - ID del servicio.
     * @returns {Promise<Object|null>} Fila eliminada o null si no existe.
     */
    async deleteServiceById (id) {
        try {
            const query = servicioQueries.deleteAServiceById;
            const values = [id];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // // Si el ID no existe, devuelve null
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },
};