export const productosQueries = {
    getAllProducts: `SELECT* FROM productos ORDER BY ID ASC`,

    getAProductsById: `SELECT* FROM productos
                    WHERE id =$1`,

    creatAProducts: `INSERT INTO productos (nombre, descripcion)
                    VALUES ($1, $2)
                    RETURNING*`,

    updateAProducts: `UPDATE productos
                    SET nombre = $1, descripcion = $2
                    WHERE id = $3
                    RETURNING*`,

    deleteAProductsById: `DELETE FROM productos
                        WHERE id = $1
                        RETURNING *`,
};
