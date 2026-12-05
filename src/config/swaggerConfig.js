// Configuración de Swagger / OpenAPI 3.0.0.
// Se importa en src/app.js y se expone la UI en /api-docs.
import 'dotenv/config';
import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Productos y Servicios',
            version: '1.0.0', // SemVer: MAYOR.MENOR.PARCHE
            description: 'API REST con Node.js, Express, PostgreSQL y Supabase Storage para la gestión CRUD de productos y servicios.',
            license: {
                name: 'ISC'
            }
        },
        servers: [
            {
                url: process.env.API_URL || 'http://localhost:3000/api/v1',
                description: 'Servidor de la API'
            }
        ],
        tags: [
            { name: 'Productos', description: 'Operaciones CRUD sobre productos' },
            { name: 'Servicios', description: 'Operaciones CRUD sobre servicios' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            },
            schemas: {
                Producto: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        nombre: { type: 'string', example: 'Teclado Mecánico RGB' },
                        descripcion: { type: 'string', example: 'Teclado mecánico USB con switches rojos' },
                        precio: { type: 'number', format: 'float', example: 79.99 },
                        categoria: { type: 'string', example: 'Periféricos' },
                        imagen_url: {
                            type: 'string',
                            nullable: true,
                            example: 'https://supabase.co'
                        }
                    }
                },
                Servicio: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer', example: 1 },
                        nombre: { type: 'string', example: 'Mantenimiento' },
                        descripcion: { type: 'string', example: 'Mantenimiento preventivo' }
                    }
                },
                ProductoInput: {
                    type: 'object',
                    description: 'Cuerpo multipart/form-data para crear un producto.',
                    required: ['nombre', 'descripcion', 'precio'],
                    properties: {
                        nombre: { type: 'string', example: 'Teclado Mecánico RGB' },
                        descripcion: { type: 'string', example: 'Teclado mecánico USB con switches rojos' },
                        precio: { type: 'number', example: 79.99 },
                        categoria: { type: 'string', example: 'Periféricos' },
                        imagen: { type: 'string', format: 'binary', description: 'Archivo de imagen (JPG, PNG o WEBP, máx. 5MB)' }
                    }
                },
                ProductoUpdate: {
                    type: 'object',
                    description: 'Cuerpo multipart/form-data para actualizar un producto.',
                    required: ['nombre', 'descripcion'],
                    properties: {
                        nombre: { type: 'string', example: 'Teclado Mecánico RGB' },
                        descripcion: { type: 'string', example: 'Teclado mecánico USB con switches rojos' },
                        precio: { type: 'number', example: 89.99 },
                        categoria: { type: 'string', example: 'Periféricos' },
                        imagen: { type: 'string', format: 'binary', description: 'Nueva imagen opcional (JPG, PNG o WEBP, máx. 5MB)' }
                    }
                },
                ServicioInput: {
                    type: 'object',
                    description: 'Cuerpo para crear un servicio. La descripción es opcional.',
                    required: ['nombre'],
                    properties: {
                        nombre: { type: 'string', example: 'Mantenimiento' },
                        descripcion: {
                            type: 'string',
                            example: 'Mantenimiento preventivo',
                            description: 'Opcional en POST; si se omite se guarda "Sin descripción".'
                        }
                    }
                },
                ServicioUpdate: {
                    type: 'object',
                    description: 'Cuerpo para actualizar un servicio (nombre y descripción obligatorios).',
                    required: ['nombre', 'descripcion'],
                    properties: {
                        nombre: { type: 'string', example: 'Mantenimiento' },
                        descripcion: { type: 'string', example: 'Mantenimiento preventivo' }
                    }
                }
            },
            responses: {
                SolicitudInvalida: {
                    description: 'Faltan campos obligatorios en el cuerpo de la petición',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    ok: { type: 'boolean', example: false },
                                    msg: { type: 'string', example: 'El nombre es obligatorio...' }
                                }
                            }
                        }
                    }
                },
                NoEncontrado: {
                    description: 'El recurso solicitado no existe',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    ok: { type: 'boolean', example: false },
                                    msg: { type: 'string', example: 'El recurso no existe...' }
                                }
                            }
                        }
                    }
                },
                ErrorServidor: {
                    description: 'Error interno del servidor',
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    ok: { type: 'boolean', example: false },
                                    msg: { type: 'string', example: 'Error de servidor, póngase en contacto con el administrador...' }
                                }
                            }
                        }
                    }
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: [path.join(__dirname, '../router/*.js').replace(/\\/g, '/')]
};

export const swaggerSpec = swaggerJsdoc(options);