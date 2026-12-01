//importamos pg desestructurando pool
import {Pool} from 'pg';
//vamos a instanciar
export const pool = new Pool({
  // obs: en producción, estos datos deben guardarse en un archivo .env
  user: process.env.USER,
  host: process.env.HOST,
  database: process.env.DATABASE,
  password: process.env.PASSWORD,
  port: process.env.DB_PORT, // Puerto por defecto de PostgreSQL(docker)
  // SSL: obligatorio en Supabase/producción (DB_SSL=true); desactivado en local
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
});

/*
async function probarConexion() {
  try {
    const resp = await pool.query("SELECT NOW()");
    console.log("Base de datos PostgreSQL local conectada:", resp.rows[0].now);
  } catch (error) {
   console.log(error)
    console.error("Error al conectar a PostgreSQL:", error);
  }
}

probarConexion();
*/
