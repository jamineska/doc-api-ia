import { validationResult } from "express-validator";

export const validateInputs = (req, res, next) => {
const errores = validationResult (req)
//console.log(errores)

if(!errores.isEmpty()) {
    return res.status(400).json({
        ok: false,
        error: errores.mapped()
        
    });
}
    next(); //returnar errores
}
