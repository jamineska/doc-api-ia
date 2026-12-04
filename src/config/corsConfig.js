// Configuración centralizada de CORS.
// Se importa en src/app.js y se monta antes de los routers.
import 'dotenv/config';

// Lista blanca de orígenes permitidos, leída de CORS_ORIGIN (.env).
// Ejemplo en .env: CORS_ORIGIN=http://localhost:3000,http://localhost:5173
export const corsOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map(origen => origen.trim())
    .filter(Boolean);

if (corsOrigins.length === 0) {
    console.warn('CORS: no hay orígenes permitidos. Define CORS_ORIGIN en el .env.');
}

export const corsOptions = {
    origin: (origin, callback) => {
        // Sin cabecera Origin (Postman, curl, apps servidor a servidor): se permite.
        if (!origin) {
            return callback(null, true);
        }

        // Navegador: solo se permiten los orígenes de la lista blanca.
        if (corsOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.warn(`CORS: origen bloqueado -> ${origin}`);
        return callback(null, false); // false = no se añaden cabeceras CORS (el navegador bloquea)
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
    credentials: true // <-- PARA PERMITIR COOKIES
};
 