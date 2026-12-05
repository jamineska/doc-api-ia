import {pool} from "../config/pgConnect.js";
import { userQueries } from "../bbdd/consultasUser.js";


export const userModel = {
    // obtener todos los usuarios
    async findAllUsers () {
        try {
        const query = userQueries.getAllUsers;
        const result = await pool.query (query);
        return result.rows;

        } catch (error) {
            console.log(error);
            throw error
        }
        
    },


    // buscar usuario por email
    async findUserByEmail (email) {
        try {
        const query = userQueries.getUserByEmail;
        const result = await pool.query (query,[email]);
        return result.rows[0];

        } catch (error) {
            console.log(error);
            throw error
        }
        
    },

    // buscar usuario por id
    async findUserById (id) {
        try {
        const query = userQueries.getUserById;
        const result = await pool.query (query,[id]);
        return result.rows[0];

        } catch (error) {
            console.log(error);
            throw error
        }
        
    },

    // crear nuevo usuario
    async createNewUser ({name, email, password, role= 'user'}) {
        try {
        const query = userQueries.createUser;
        const values = [name, email, password, role= 'user'];
        const result = await pool.query (query,values);
        return result.rows[0];

        } catch (error) {
            console.log(error);
            throw error
        }
    },


    // actualizar usuario
    async changeUser ({id, name, email, role}) {
        try {
        const query = userQueries.updateUser;
        // Posición 0 ($1) = id, Posición 1 ($2) = name, Posición 2 ($3) = email, Posición 3 ($4) = role
        const parametros = [id, name, email, role]; 
        const result = await pool.query (query, parametros);
        return result.rows[0];

        } catch (error) {
            console.log(error);
            throw error
        }
        
    },

    // deleteUserById
    async deleteUser (id) {
        try {
        const query = userQueries.deleteUserById;
        const result = await pool.query (query,[id]);
        return result.rows[0];

        } catch (error) {
            console.log(error);
            throw error
        }        
    }
};