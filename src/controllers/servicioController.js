import { servicioModel } from "../models/servicioModel.js";


/**
 * Obtiene todos los servicios de la base de datos.
 * @param {import('express').Request} req - Petición HTTP.
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con { ok, msg, data }.
 */
export const getAllServices = async (req, resp) => {
    try {
        //llamada a bbdd
        const servicios = await servicioModel.findAllService();
        resp.status(200).json({
            ok: true,
            msg: "recibiendo servicios...",
            data: servicios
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


/**
 * Obtiene un servicio por su ID.
 * @param {import('express').Request} req - Petición HTTP (req.params.id).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el servicio o 404 si no existe.
 */
export const getAServiceById = async (req, resp) => {
    try {
       const {id} = req.params;
        const servicio = await servicioModel.findOneServiceById(id);
        //llama la bbdd y le solicita un servicio por id
        if (!servicio) {
            return resp.status(404).json({
                ok: false,
                msg: "El servicio no existe..."
            });
        }

        resp.status(200).json({
            ok: true,
            msg: "recibiendo un servicio...",
            data: servicio
        });
    } catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el admininstrador..."
        });
    }
};

/**
 * Crea un servicio con los datos del cuerpo de la petición.
 * @param {import('express').Request} req - Petición HTTP (req.body: nombre obligatorio, descripcion opcional).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el servicio creado o error (400/500).
 */
export const creatAService = async (req, resp) => {
    try {      
         const { nombre, descripcion } = req.body;

        if (!nombre) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre es obligatorio..."
            });
        }
        const nuevoServicio = await servicioModel.creatService(nombre, descripcion);
        return resp.status(201).json({
            ok: true,
            msg: "creando un servicio...",
            data: nuevoServicio
        });
    } catch (error) {
        console.log(error);
            //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

/**
 * Actualiza un servicio existente.
 * @param {import('express').Request} req - Petición HTTP (req.params.id, req.body).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el servicio actualizado o 400/404/500.
 */
export const updateService = async (req, resp) => {
    try {
        //{id:1, nombre:'servicio1', descripcion:'descripción de servicio'}
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        //{llama la bbdd y le solicita un servicio por id}

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios..."
            });
        }
        const servicioActualizado = await servicioModel.updateById(id, nombre, descripcion);
        if (!servicioActualizado) {
            return resp.status(404).json({
                ok: false,
                msg: "El servicio no existe..."
            });
        }
        return resp.status(200).json({
            ok: true,
            msg: "Servicio actualizado correctamente...",
            data: servicioActualizado
        });

    }catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

/**
 * Elimina un servicio por su ID.
 * @param {import('express').Request} req - Petición HTTP (req.params.id).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el servicio eliminado o 404/500.
 */
export const deleteServicioById = async (req, resp) => {
    try {
        //{id:1, nombre:'servicio1', descripcion:'descripción de servicio'}
        //{llama la bbdd y le solicita un servicio por id}
        const { id } = req.params;
        const servicioEliminado = await servicioModel.deleteServiceById(id);
        if (!servicioEliminado) {
            return resp.status(404).json({
                ok: false,
                msg: "El servicio no existe..."
            });
        }
        return resp.status(200).json({
            ok: true,
            msg: "Servicio eliminado correctamente...",
            data: servicioEliminado
        });
    }catch (error) {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el admininstrador..."
        });
    }
};