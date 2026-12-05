export const productosQueries = {
    getAllProducts: `SELECT* FROM productos ORDER BY ID ASC`,

    getAProductsById: `SELECT* FROM productos
                    WHERE id =$1`,

    creatAProducts: `INSERT INTO productos (nombre, descripcion, precio, categoria, imagen_url)
                     VALUES ($1, COALESCE($2, 'Sin descripción'), $3, COALESCE($4, 'General'), $5)
                     RETURNING *`,

    updateAProducts: `UPDATE productos
                      SET nombre = $1,
                          descripcion = $2,
                          precio = $3,
                          categoria = COALESCE($4, categoria),
                          imagen_url = COALESCE($5, imagen_url)
                      WHERE id = $6
                      RETURNING *`,

    deleteAProductsById: `DELETE FROM productos
                        WHERE id = $1
                        RETURNING *`,
};
