import { productModel } from "../models/productoModel.js";

/**
 * Obtiene todos los productos de la base de datos.
 * @param {import('express').Request} req - Petición HTTP.
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con { ok, msg, data }.
 */
export const getAllProducts = async (req, resp) => {
    try {
        //llamada a bbdd
        const productos = await productModel.findAllProducts();
        return resp.status(200).json({
        ok: true,
        msg: 'recibiendo todos los productos...',
        data: productos
        });
    }catch (error) {
        //llamada a bbdd
        return resp.status(500).json({
            ok:false,
            msg: 'Error de servidor, póngase en contacto con el admisnitrador...'
        });
    }
};


/**
 * Obtiene un producto por su ID.
 * @param {import('express').Request} req - Petición HTTP (req.params.id).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el producto o 404 si no existe.
 */
export const getAProductById = async  (req, resp) => {
    try {
        const {id} = req.params; 
        //llama la bbdd y le solicita un producto por id               
        const producto = await productModel.findProductById(id);        
       
        if (!producto) {
            return resp.status(404).json({
                ok: false,
                msg: 'El producto no existe...'
            });
        }
        return resp.status(200).json ({
            ok: true,
            msg:'recibiendo un producto',
            data: producto
        });
    }
    catch (error){
        //llamada a bbdd
        return resp.status(500).json ({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
    
        });
    }    
};

/**
 * Crea un producto con los datos del cuerpo de la petición.
 * @param {import('express').Request} req - Petición HTTP (req.body: nombre obligatorio, descripcion opcional).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el producto creado (201) o error (400/500).
 */
export const creatAproduct = async (req, resp) => {
    try { 
        //{llama la bbdd y le solicita un producto para crear id}  
        const { nombre, descripcion } = req.body;

        if (!nombre) {
            return resp.status(400).json({
                ok: false,
                msg: 'El nombre es obligatorio...'
            });
        }        
       
        const nuevoProducto = await productModel.creatProduct(nombre, descripcion);              
        return resp.status(201).json({
            ok: true,
            msg: 'Producto creado correctamente...',
            data: nuevoProducto
        });    
    }catch (error){
        //llamada a bbdd
        console.log(error);
        //'23505'error de duplicado en pgAdm.(https://www.postgresql.org/docs/current/errcodes-appendix.html).
        /*if (error.code === '23505') {*/
        return resp.status(500).json ({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
        });
    }
};

/**
 * Actualiza un producto existente.
 * @param {import('express').Request} req - Petición HTTP (req.params.id, req.body).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el producto actualizado o 400/404/500.
 */
export const updateProduct = async (req, resp)=> {
    try {
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'}
        const { id } = req.params;
        const { nombre, descripcion } = req.body; 
        //{llama la bbdd y le solicita un producto por id}        

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: 'El nombre y la descripción son obligatorios...'
            });
        }

        const productoActualizado = await productModel.updateById(id, nombre, descripcion);
      
       
        if (!productoActualizado) {
            return resp.status(404).json({
                ok: false,
                msg: 'El producto no existe...',
            });
        }
        return resp.status(200).json({
            ok: true,
            msg:'actualizando un producto...',
            data: productoActualizado
        });
    }catch(error){
        //llamada a bbdd
        return resp.status(500).json({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
        });
    }
};

/**
 * Elimina un producto por su ID.
 * @param {import('express').Request} req - Petición HTTP (req.params.id).
 * @param {import('express').Response} resp - Respuesta HTTP.
 * @returns {Promise<import('express').Response>} JSON con el producto eliminado o 404/500.
 */
export const deleteProductById = async (req, resp) => {
    try {        
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'} 
        //{llama la bbdd y le solicita un producto por id}  
        const {id} = req.params;
        const productoEliminado = await productModel.deleteProductById(id);
        
        if (!productoEliminado) {
            return resp.status(404).json({
                ok: false,
                msg: 'El producto no existe...'
            });
        }

        return resp.status(200).json ({
            ok: true,
            msg: 'eliminando un producto...',
            data: productoEliminado
        });
    }
    catch (error){
        return resp.status(500).json ({
            ok: false,
            msg:'Error de servidor, póngase en contacto con el administrador...'
        });
    }

};