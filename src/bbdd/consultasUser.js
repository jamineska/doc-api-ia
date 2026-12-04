export const userQueries = {
    
    //Todos los usuarios (excluyendo el password)
    getAllUsers: `SELECT uid, name, email, role FROM users`,

    // Buscar usuario por email (útil para login y verificar si ya existe al registrar)
    getUserByEmail: `SELECT uid, name, email, password, role FROM users WHERE email = $1`,

    // Obtener datos básicos del usuario por ID (sin devolver la contraseña)
    getUserById: `SELECT uid, email, role FROM users WHERE uid = $1`,

    // Crear un nuevo usuario (recibe nombre, email, contraseña ya hasheada con bcrypt y rol)
    createUser: `INSERT INTO users (name, email, password, role)
                    VALUES ($1, $2, $3, COALESCE($4, 'user')) 
                    RETURNING uid, name, email, role`,

    // Actualizar datos del usuario
    updateUser: `UPDATE users 
                SET name = $1, email = $2, role = COALESCE($3, role)
                WHERE uid = $4
                RETURNING uid, name, email, role`,
    // Eliminar usuario por ID
    deleteUserById: `DELETE FROM users
                    WHERE uid = $1
                    RETURNING uid, name, email, role`,
};