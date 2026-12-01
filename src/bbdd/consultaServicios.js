export const servicioQueries = {
    getAllService: `SELECT* FROM servicios ORDER BY ID ASC`,

    getAServiceById: `SELECT* FROM servicios
                    WHERE id =$1`,

    creatAService: `INSERT INTO servicios (nombre, descripcion)
                    VALUES ($1, COALESCE($2, 'Sin descripción'))
                    RETURNING*`,

    updateAService: `UPDATE servicios
                    SET nombre = $1, descripcion = $2
                    WHERE id = $3
                    RETURNING*`,

    deleteAServiceById: `DELETE FROM servicios
                        WHERE id = $1
                        RETURNING *`,
};