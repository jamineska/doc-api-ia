import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { userModel } from "../models/userModel.js";

//para la cookie del token
const cookieOptions = {
    httpOnly: true, // Evita que JavaScript del navegador lea la cookie (seguridad XSS)
    secure: process.env.NODE_ENV === "production", // Solo HTTPS en producción, funciona en local
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 60 * 60 * 1000 // 1 hora en milisegundos;
};

export const getAllUsers = async (req, resp) => {
    try {
        //llamada a bbdd
        const usuarios = await userModel.findAllUsers();
        resp.status(200).json({
            ok: true,
            msg: "Usuarios recibidos...",
            data: usuarios
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador...",
            date: Date.now().toString()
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

        // Generar JWT
        const payload = { uid: creado.id, role: creado.role };
        const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });

        // Almacenar token en las cookies
        resp.cookie("token", token, cookieOptions);


        resp.status(201).json({
            ok: true,
            msg: "Usuario registrado correctamente...",
            data: creado
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, póngase en contacto con el administrador...",
            date: Date.now().toString()
        });
    }
        
};



// Login y Logout va a utilizar la referencia del email (model)
// Iniciar sesión + generar token + guardar en cookie
export const loginUser = async (req, resp) => {
    try {
        const { email, password } = req.body;

        // 1. Verificar si existe el usuario
        const usuario = await userModel.findUserByEmail(email);
        if (!usuario) {
            return resp.status(400).json({
                ok: false,
                msg: "Credenciales incorrectas"
            });
        }

        // 2. Comparar contraseña enviada con el hash de PostgreSQL
        const validPassword = await bcrypt.compare(password, usuario.password);
        if (!validPassword) {
            return resp.status(400).json({
                ok: false,
                msg: "Credenciales incorrectas"
            });
        }

        // 3. Generar JWT
        const payload = { uid: usuario.id, role: usuario.role };
        const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });

        // 4. Almacenar token en las cookies
        resp.cookie("token", token, cookieOptions);

        // Quitar password antes de devolver los datos al cliente
        const { password: _, ...usuarioSinPassword } = usuario;

        resp.status(200).json({
            ok: true,
            msg: "Inicio de sesión exitoso",
            data: usuarioSinPassword
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, póngase en contacto con el administrador...",
            date: Date.now().toString()
        });
    }
};



// Cerrar sesión (elimina la cookie)
export const logoutUser = (req, resp) => {
    resp.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    });

    resp.status(200).json({
        ok: true,
        msg: "Sesión cerrada correctamente"
    });
};


// Renovar token y cookie
export const renewToken = (req, resp) => {
    const payload = { uid: req.uid, role: req.role };
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });

    resp.cookie("token", token, cookieOptions);

    resp.status(200).json({
        ok: true,
        msg: "Nuevo Token",
        uid: req.uid,
        role: req.role,
        token
    });
};



export const getUserProfile = async (req, resp) => {
    try {
        // Usamos req.uid que viene del token validado en validateJWT
        const usuario = await userModel.findUserById(req.uid);

        if (!usuario) {
            return resp.status(404).json({
                ok: false,
                msg: "Usuario no encontrado"
            });
        }

        resp.status(200).json({
            ok: true,
            msg: "Perfil de usuario...",
            data: usuario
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
            msg: "Usuario recibido por email...",
            data: usuarioSinPassword
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, póngase en contacto con el administrador...",
            date: Date.now().toString()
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
            msg: "Usuario recibido...",
            data: usuario
        });

        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador...",
            date: Date.now().toString()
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
            msg: "Usuario actualizado...",
            data: actualizado
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador...",
            date: Date.now().toString()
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
            msg: "Usuario eliminado...",
            data: eliminado
        });
        //throw: error
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador...",
            date: Date.now().toString()
        });
    }
};

