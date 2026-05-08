# API Atención Total

API RESTful profesional para administrar contactos y clientes de AtenciónTotal.

## Contexto del trabajo

Este proyecto responde a la tarea de HT-04: diseñar y crear servicios API RESTful para la empresa AtenciónTotal.
El objetivo es modernizar el sistema de administración de contactos y clientes mediante una API con Node.js, Express y Docker.

### Qué incluye este trabajo

- Implementación de un API RESTful completo con CRUD para `contactos` y `clientes`.
- Arquitectura MVC con separación de `routes`, `controllers`, `services`, `models` y `middleware`.
- Almacenamiento simulado en archivos JSON.
- Manejo global de errores y validación básica de datos.
- Configuración de entorno con `.env`.
- Contenerización con Docker y docker-compose.

### Fundamentos de REST y SOAP

- REST: arquitectura basada en recursos, uso de HTTP y JSON, operaciones CRUD mediante rutas bien definidas.
- SOAP: protocolo XML para intercambio de mensajes estructurados, más verboso y basado en contratos WSDL.

## Estructura del proyecto

```
api-atenciontotal/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── contactoController.js
│   │   └── clienteController.js
│   ├── models/
│   │   ├── contactoModel.js
│   │   └── clienteModel.js
│   ├── routes/
│   │   ├── contactoRoutes.js
│   │   └── clienteRoutes.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   ├── requestLogger.js
│   │   └── validateResourceMiddleware.js
│   ├── services/
│   │   ├── contactoService.js
│   │   └── clienteService.js
│   ├── data/
│   │   ├── contactos.json
│   │   └── clientes.json
│   ├── app.js
│   └── server.js
├── docker/
│   └── Dockerfile
├── .env
├── .gitignore
├── package.json
├── docker-compose.yml
└── README.md
```

## Instalación

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

La API quedará disponible en `http://localhost:4000`.

## Endpoints de Contactos

- `GET /api/contactos` - Lista todos los contactos
- `GET /api/contactos/:id` - Obtiene un contacto por ID
- `POST /api/contactos` - Crea un contacto nuevo
- `PUT /api/contactos/:id` - Actualiza un contacto existente
- `DELETE /api/contactos/:id` - Elimina un contacto

## Endpoints de Clientes

- `GET /api/clientes` - Lista todos los clientes
- `GET /api/clientes/:id` - Obtiene un cliente por ID
- `POST /api/clientes` - Crea un cliente nuevo
- `PUT /api/clientes/:id` - Actualiza un cliente existente
- `DELETE /api/clientes/:id` - Elimina un cliente

## Probar con Postman

1. Inicia el servidor con `npm run dev`.
2. Envía peticiones al host `http://localhost:4000`.
3. Para `POST` y `PUT`, usa `Content-Type: application/json`.
4. Ejemplo de body para `POST /api/contactos`:

```json
{
  "nombre": "Luis Fernández",
  "correo": "luis.fernandez@example.com",
  "telefono": "+549117000000",
  "empresa": "AtenciónTotal",
  "estado": "activo"
}
```

## Probar desde terminal

### En PowerShell

Usa `Invoke-WebRequest` y muestra solo el contenido JSON:

```powershell
Invoke-WebRequest -Uri http://localhost:4000/api/contactos -Method GET | Select-Object -ExpandProperty Content
```

### En Git Bash / MSYS2

Usa `curl` directamente, porque `Invoke-WebRequest` no existe en Bash:

```bash
curl -X GET http://localhost:4000/api/contactos
```

Para crear un contacto en Git Bash:

```bash
curl -X POST http://localhost:4000/api/contactos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test User",
    "correo": "test@example.com",
    "telefono": "+5491111111111",
    "empresa": "Test SA",
    "estado": "activo"
  }'
```

> Nota: si ves `command not found` para `Invoke-WebRequest` o `Select-Object`, significa que estás en Bash y debes usar `curl`.

## Docker

Construir y levantar la API en contenedor:

```bash
docker compose up --build
```

La API quedará disponible en `http://localhost:4000`.

## Checklist de entrega

- [x] Implementar API RESTful con Node.js y Express
- [x] Usar arquitectura MVC (`routes`, `controllers`, `services`, `models`, `middleware`)
- [x] CRUD completo para `contactos`
- [x] CRUD completo para `clientes`
- [x] Validación básica y manejo de errores
- [x] Persistencia simulada con JSON en `src/data`
- [x] Configuración de variables de entorno con `.env`
- [x] Documentación clara en `README.md`
- [x] Contenerización con Docker y `docker-compose`
- [x] Pruebas desde PowerShell y Git Bash descritas

### Revisión final

1. Asegurar que `npm run dev` inicia sin errores.
2. Confirmar que `GET`, `POST`, `PUT`, `DELETE` funcionan en `contactos` y `clientes`.
3. Verificar Docker con `docker compose up --build`.
4. Entregar proyecto con el código y el `README.md` actualizado.
