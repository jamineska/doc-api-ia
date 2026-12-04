import 'dotenv/config'
import express from 'express';
import helmet from "helmet";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { corsOptions } from './config/corsConfig.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swaggerConfig.js';


import serviciosRouter from './router/serviciosRouter.js';
import productosRouter from './router/productosRouter.js';
import userRouter from './router/userRouter.js';

const app = express();
const port = process.env.PORT || 3000;


//RUTAS
app.use(express.json());
app.use(cookieParser());
app.use(helmet());
app.use(cors(corsOptions));
app.use('/api/v1', serviciosRouter);
app.use('/api/v1', productosRouter);
app.use('/api/v1/users', userRouter);


//DOCUMENTACIÓN SWAGGER <urlBase>/api-docs
//Se retira la CSP solo en esta ruta porque Swagger UI usa scripts inline.
app.use('/api-docs', (req, res, next) => {
    res.removeHeader('Content-Security-Policy');
    next();
}, swaggerUi.serve, swaggerUi.setup(swaggerSpec));


//GET ALL SERVICES <urlBase>/api/v1/productos


app.listen(port,() => {
    console.log(`servidor a la escucha del puerto ${port}`);
})
