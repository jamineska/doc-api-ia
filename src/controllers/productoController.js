import { productModel } from "../models/productoModel.js";
import { supabase } from "../config/supabaseConfig.js"


// Función auxiliar para subir imagen a Supabase Storage
const uploadToSupabase = async (file) => {
    const fileExt = file.originalname.split('.').pop();
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}.${fileExt}`;

    const { error } = await supabase.storage
        .from('productos')
        .upload(fileName, file.buffer, {
            contentType: file.mimetype,
            upsert: false
        });

    if (error) throw new Error(`Error subiendo imagen a Supabase: ${error.message}`);

    const { data } = supabase.storage
        .from('productos')
        .getPublicUrl(fileName);

    return data.publicUrl;
};


/**
 * Obtiene todos los productos de la base de datos.
 * @param {Object} req - Petición HTTP.
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<Object>} JSON con { ok, msg, data }.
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
 * @param {Object} req - Petición HTTP (req.params.id).
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<Object>} JSON con el producto o 404 si no existe.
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
 * @param {Object} req - Petición HTTP (req.body: nombre obligatorio, descripcion opcional).
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<Object>} JSON con el producto creado (201) o error (400/500).
 */
export const creatAproduct = async (req, resp) => {
    try { 
        //{llama la bbdd y le solicita un producto para crear id}  
        const { nombre, descripcion, precio, categoria} = req.body;

        // 1. Validamos antes de subir nada a Supabase o llamar a la BBDD
        if (!nombre) {
            return resp.status(400).json({
                ok: false,
                msg: 'El nombre es obligatorio...'
            });
        }    

        // 2. Si viene archivo en la petición, lo subimos a Supabase Storage
        let imagen_url = null;
        if (req.file) {
            imagen_url = await uploadToSupabase(req.file);
        }


        // 3. Convertimos el precio (llega como texto en form-data) y guardamos en PostgreSQL
        const precioNumerico = precio ? parseFloat(precio) : 0.00;
        const nuevoProducto = await productModel.creatProduct(
            nombre,
            descripcion,
            precioNumerico,
            categoria || 'General',
            imagen_url
        );       
                      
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
 * @param {Object} req - Petición HTTP (req.params.id, req.body).
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<Object>} JSON con el producto actualizado o 400/404/500.
 */
export const updateProduct = async (req, resp)=> {
    try {
        //{id:1, nombre:'producto1', descripcion:'descripción de producto', precio: 10.50, categoria: 'General'}
        const { id } = req.params;
        const { nombre, descripcion, precio, categoria } = req.body; 

        // 1. Buscamos primero si el producto existe en la BBDD (para no subir fotos si el ID no existe y para conservar su precio/categoría si no se envían)
        const existeProducto = await productModel.findProductById(id);     
       
        if (!existeProducto) {
            return resp.status(404).json({
                ok: false,
                msg: 'Producto no encontrado...',
            });
        }

        // 2. Si el usuario adjuntó una imagen nueva en form-data, la subimos a Supabase Storage
        let imagen_url = null;
        if (req.file) {
            imagen_url = await uploadToSupabase(req.file);
        }

        // 3. Convertimos el precio a número (en form-data llega como texto) o conservamos el anterior
        const precioNumerico = precio !== undefined ? parseFloat(precio) : existeProducto.precio;

        // 4. Actualizamos el registro en PostgreSQL (si imagen_url es null, SQL conserva la imagen anterior con COALESCE)
        const productoActualizado= await productModel.updateProduct(
            id,
            nombre,
            descripcion,
            precioNumerico,
            categoria || existeProducto.categoria,
            imagen_url
        );

        return resp.status(200).json({
            ok: true,
            msg:'Producto actualizado...',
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
 * @param {Object} req - Petición HTTP (req.params.id).
 * @param {Object} resp - Respuesta HTTP.
 * @returns {Promise<Object>} JSON con el producto eliminado o 404/500.
 */
export const deleteProductById = async (req, resp) => {
    try {        
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'} 
        //{llama la bbdd y le solicita un producto por id}  
        const {id} = req.params;
        const deleteProduct = await productModel.deleteProductById(id);

        if (!deleteProduct) {
            return resp.status(404).json({
                ok: false,
                msg: "Error, producto no encontrado"
            });
        }
        
        // Si tenía imagen en Supabase, la borramos del bucket para no dejar basura
        if (deleteProduct.imagen_url) {
            const fileName = deleteProduct.imagen_url.split('/').pop();
            await supabase.storage.from('productos').remove([fileName]);
        }

        return resp.status(200).json ({
            ok: true,
            msg: 'Producto eliminado...',
            data: deleteProduct
        });
    }
    catch (error){
        return resp.status(500).json ({
            ok: false,
            msg:'Error de servidor, póngase en contacto con el administrador...'
        });
    }

};