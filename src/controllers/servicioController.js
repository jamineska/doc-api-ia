import { servicioModel } from "../models/servicioModel.js";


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
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};


export const getAServiceById = async (req, resp) => {
    try {
       const {id} = req.params;
        const servicio = await servicioModel.findServiceById(id);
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
    } catch {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el admininstrador..."
        });
    }
};

export const creatAService = async (req, resp) => {
    try {      
         const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: "El nombre y la descripción son obligatorios..."
            });
        }
        const nuevoServicio = await servicioModel.creatService(nombre, descripcion);
        return resp.status(200).json({
            ok: true,
            msg: "creando un servicio...",
            data: nuevoServicio
        });
    } catch {
        console.log(error);
            //llamada a bbdd
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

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

    }catch {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: true,
            msg: "Error de servidor, pongase en contacto con el administrador..."
        });
    }
};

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
    }catch {
        console.log(error);
        //llamada a bbdd
        resp.status(500).json({
            ok: false,
            msg: "Error de servidor, pongase en contacto con el admininstrador..."
        });
    }
};