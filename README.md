# PRACTICA API

API REST desarrollada con Node.js y Express, conectado a una base de datos relacional PostgreSQL (pg) bajo arquitetura modular (rutas, controladores y modelos) para la gestión CRUD completa de productos y servicios.

## Puesta en marcha

1. Clona el repositorio:

```bash
git clone https://github.com/jamineska/api-postgred-sql

```
2. Instala dependencias

```bash
    npm i
```
3. Renombra el archivo `.env.template` por `.env` y sustituye los datos:

```javaScript

PORT='el nuemro del puerto'
API_KEY='la apikey de xxxx'
USER = 'tu_usuario_postgres'
HOST= 'localhost'
DATABASE= 'nombre_de_tu_bbdd'
PASSWORD= 'tu_contraseña'
DB_PORT= 'el nuemro del puerto'

```
4. Arranca el servidor en modo desarrollo:
```bash
npm run dev
```
### Ejemplo de petición (`POST / PUT`)

```json
{
  "nombre": "Ejemplo",
  "descripcion": "Descripción del producto o servicio"
}
```
## Endpoints disponibles (`http://localhost:<PORT>/api/v1`)

* **Productos:** `GET /productos` | `GET /productos/:id` | `POST /productos` | `PUT /productos/:id` | `DELETE /productos/:id`
* **Servicios:** `GET /servicios` | `GET /servicios/:id` | `POST /servicios` | `PUT /servicios/:id` | `DELETE /servicios/:id`