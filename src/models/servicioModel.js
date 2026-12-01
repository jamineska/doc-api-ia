import {pool} from "../config/pgConnect.js";
import { servicioQueries } from "../bbdd/consultaServicios.js";


export const servicioModel = {
    //getAllService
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
    async  findServiceById() {
        try {
            const query = servicioQueries.getAServiceById;
            const result = await pool.query (query);
            return result.rows; // Devuelve un registro
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //creatAService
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
    async updateById (nombre, descripcion) {
        try {
            const query = servicioQueries.updateAService;
            const values = [nombre, descripcion];
            const result = await pool.query (query, values);
            return result.rows[0] || null; // Devuelve el registro cambiado o nulo si ya existe
  
        } catch (error) {
            console.log(error)
            throw error
        }
    },

    //deleteAServiceById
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