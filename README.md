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
HOST= 'http://localhost...'
DATABASE= 'nombre_de_tu_bbdd'
PASSWORD= 'tu_contraseña'
DB_PORT= 'el nuemro del puerto'
CORS_ORIGIN='http://localhost:<PORT>'
API_URL='http://localhost:<PORT>/api/v1'

```

> ⚠️ Los valores mostrados son marcadores de posición. Las credenciales reales (`USER`, `PASSWORD`) se definen únicamente en `.env`, que está excluido de git; la plantilla de variables está en `.env.template`.

4. Arranca el servidor en modo desarrollo:
```bash
npm run dev
```
### Ejemplo de petición (`POST / PUT`)

En `POST`, `descripcion` es opcional: si se omite se guarda `"Sin descripción"`. En `PUT` ambos campos son obligatorios.

```json
{
  "nombre": "Ejemplo",
  "descripcion": "Descripción del producto o servicio"
}
```
## CORS

La configuración vive en `src/config/corsConfig.js` y se monta en `src/app.js` antes de los routers. Los orígenes permitidos se definen en `CORS_ORIGIN` dentro de `.env`, separados por comas (lista blanca, sin `*`). Las peticiones sin cabecera `Origin` (Postman, curl, servidor a servidor) se permiten; las de navegador solo si su origen está en la lista. Si `CORS_ORIGIN` está vacío, no se permite ningún origen cruzado.

## Endpoints disponibles (`http://localhost:<PORT>/api/v1`)

* **Productos:** `GET /productos` | `GET /productos/:id` | `POST /productos` | `PUT /productos/:id` | `DELETE /productos/:id`
* **Servicios:** `GET /servicios` | `GET /servicios/:id` | `POST /servicios` | `PUT /servicios/:id` | `DELETE /servicios/:id`