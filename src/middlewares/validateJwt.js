import jwt from 'jsonwebtoken';

export const validateJWT = (req, resp, next) => {
    // 1. Extraer el token de las cookies enviadas por el cliente
    const { token } = req.cookies;

    // 2. Si no existe la cookie, bloquear el acceso
    if (!token) {
        return resp.status(401).json({
            ok: false,
            msg: 'Acceso denegado: no hay token en la petición'
        });
    }

    try {
        // 3. Verificar la firma y expiración del token
        const { uid, role } = jwt.verify(token, process.env.SECRET_KEY);

        // 4. Guardar (almacenar) los datos del usuario en la petición por si el controlador los necesita
        req.uid = uid;// id usuario que esta en el payload
        req.role = role; // role del usuario que esta en el payload

        // 5. Todo correcto: continuar hacia el siguiente middleware o controlador
        next();

    } catch (error) {
        return resp.status(401).json({
            ok: false,
            msg: 'Token no válido o sesión expirada'
        });
    }
};
