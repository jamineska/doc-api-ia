export const userQueries = {
    
    //Todos los usuarios (excluyendo el password)
    getAllUsers: `SELECT id, name, email, role FROM users`,

    // Buscar usuario por email (útil para login y verificar si ya existe al registrar)
    getUserByEmail: `SELECT id, name, email, password, role FROM users WHERE email = $1`,

    // Obtener datos básicos del usuario por ID (sin devolver la contraseña)
    getUserById: `SELECT id, email, role FROM users WHERE id = $1`,

    // Crear un nuevo usuario (recibe nombre, email, contraseña ya hasheada con bcrypt y rol)
    createUser: `INSERT INTO users (name, email, password, role)
                    VALUES ($1, $2, $3, COALESCE($4, 'user')) 
                    RETURNING id, name, email, role`,

    // Actualizar datos del usuario
    updateUser: `UPDATE users 
                SET name = $2, email = $3, role = COALESCE($4, role)
                WHERE id = $1
                RETURNING id, name, email, role`,
    // Eliminar usuario por ID
    deleteUserById: `DELETE FROM users
                    WHERE id = $1
                    RETURNING id, name, email, role`,
};