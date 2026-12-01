import { productModel } from "../models/productoModel.js";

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
            ok:true,
            msg:'recibiendo un producto'
        });
    }
    catch (error){
        //llamada a bbdd
        return resp.status(500).json ({
            ok:false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
    
        });
    }    
};

export const creatAproduct = async (req, resp) => {
    try { 
        //{llama la bbdd y le solicita un producto para crear id}  
        const { nombre, descripcion } = req.body;

        if (!nombre || !descripcion) {
            return resp.status(400).json({
                ok: false,
                msg: 'El nombre y la descripción son obligatorios...'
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
        //'23505'error de duplicado en pgAdm.(https://www.postgresql.org/docs/current/errcodes-appendix.html). preguntar al profesor.
        /*if (error.code === '23505') {*/
        return resp.status(500).json ({
            ok: false,
            msg: 'Error de servidor, póngase en contacto con el administrador...'
        });
    }
};

export const updateProduct = async (req, resp)=> {
    try {
        //{id:1, nombre:'producto1', descripcion:'descripción de producto'}
        const { id } = req.params;
        const { nombre, descripcion } = req.body; 
        //{llama la bbdd y le solicita un producto por id}        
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