import bcrypt from "bcryptjs";
import { userModel } from "../models/userModel.js";

export const getAllUsers = async (req, resp) => {
    try {
        //llamada a bbdd
        const usuarios = await userModel.findAllUsers();
        resp.status(200).json({
            ok: true,
            msg: "recibiendo usuarios...",
            data: usuarios
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const getUserById = async (req, resp) => {
    try {
        //llamada a bbdd
        const { id } = req.params;
        const usuario = await userModel.findUserById(id);

        if (!usuario) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            msg: "Recibiendo usuario...",
            data: usuario
        });

        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

export const createUser = async (req, resp) => {
    try {
        //llamada a bbdd
        const { name, email, password, role } = req.body; 
        
        // Verificar si el correo ya está registrado
        const existeUsuario = await userModel.findUserByEmail(email);
        if (existeUsuario) {
            return resp.status(400).json({
                ok: false,
                msg: "El correo electrónico ya está registrado"
            });
        }

        // Encriptar la contraseña antes de guardarla
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const creado = await userModel.createNewUser({
            name,
            email,
            password: hashedPassword,
            role: role || 'user'
        });

         resp.status(201).json({
            ok: true,
            msg: "Usuario creado...",
            data: creado
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, póngase en contacto con el administrador..."
        });
    }
        
};



export const getUserByEmail = async (req, resp) => {
    try {
        const { email } = req.params;
        const usuario = await userModel.findUserByEmail(email);

        if (!usuario) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado con ese email"
            });
        }

        // Eliminamos el password del objeto antes de enviarlo por seguridad
        const { password, ...usuarioSinPassword } = usuario; //desestructurando objetos con el operador rest 

        resp.status(200).json({
            ok: true,
            msg: "Recibiendo usuario por email...",
            data: usuarioSinPassword
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, póngase en contacto con el administrador..."
        });
    }
};


export const updateUser = async (req, resp) => {
    try {
        const { id } = req.params;
        const { name, email, role } = req.body;

        //llamada a bbdd
        const actualizado = await userModel.changeUser({id, name, email, role});

        if (!actualizado) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado para actualizar"
            });
        }

        resp.status(200).json({
            ok: true,
            msg: "Actulizado usuario...",
            data: actualizado
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const deleteUserById = async (req, resp) => {
    try {
        //llamada a bbdd
        const { id } = req.params;
        const eliminado = await userModel.deleteUser(id);

        if (!eliminado) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado para eliminar"
            });
        }
        resp.status(200).json({
            ok: true,
            msg: "Eliminado usuario...",
            data: eliminado
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

