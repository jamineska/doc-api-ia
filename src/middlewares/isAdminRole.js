export const isAdminRole = (req, resp, next) => {
    // Este middleware se ejecuta DESPUÉS de validateJWT, por eso ya existe req.role
    if (req.role !== 'admin') {
        return resp.status(403).json({
            ok: false,
            msg: 'Acceso denegado: se requieren permisos de administrador'
        });
    }

    next();
};