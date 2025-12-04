# MediBack 🔒

API RESTful para el funcionamiento del sistema Gestor de inventario de Medicamentos construida con Node.js, Express y MySQL.

## 🚀 Tecnologías y Dependencias Clave

Este proyecto utiliza el siguiente stack tecnológico:

* **Backend:** **Node.js** y **Express.js** para el servidor web.
* **Base de Datos:** **MySQL** (`mysql2`) para la persistencia de datos relacionales.
* **Seguridad y Autenticación:** (Proximamente)
    * **`bcrypt`:** Utilizado para el **hash de contraseñas** de manera segura.
    * **`jsonwebtoken` (JWT):** Implementación de **autenticación basada en tokens** (Stateless).
* **Utilidades:**
    * **`dotenv`:** Gestión de variables de entorno para una configuración segura.
    * **`cors`:** Middleware para habilitar solicitudes de **CORS** (Cross-Origin Resource Sharing).
    * **`cookie-parser`:** Para manejar y analizar *cookies* en las solicitudes. (Proximamente)

## 🌟 Características de la API

* **Autenticación Segura:** Registro e inicio de sesión con **hash de contraseñas** (`bcrypt`) y emisión de **Tokens de Acceso JWT**. (Proximamente)
* **Gestión de Rutas Protegidas:** Endpoints protegidos que requieren un **Token JWT** válido. (Proximamente)
* **API CRUD Completa:** Implementación de [Creación, Lectura, Actualización y Eliminación] para los recursos principales (ej: `/api/usuarios`, `/api/productos`).
* **Configuración Flexible:** Uso de variables de entorno para la URI de la base de datos y secretos JWT.

## 💻 Instalación y Uso

Sigue estos pasos para configurar y ejecutar la API en tu entorno local.

### Prerrequisitos

Asegúrate de tener instalado lo siguiente:

* **Node.js** (versión recomendada: v18.x o superior)
* **npm** (viene con Node.js)
* Un servidor de base de datos **MySQL** en ejecución.

### Configuración

1.  Clona el repositorio:
    ```bash
    git clone [https://github.com/MarioPortilla/MediBack.git](https://github.com/MarioPortilla/MediBack.git)
    ```
2.  Instala todas las dependencias:
    ```bash
    npm install
    ```
3.  Crea un archivo de configuración llamado **`.env`** en la raíz del proyecto.
    * **Importante:** Este archivo contiene credenciales sensibles.

---

### 💾 Configuración de la Base de Datos MySQL

Para inicializar la base de datos `MediBack` y crear todas las tablas, sigue estos pasos:

1.  Asegúrate de tener un cliente MySQL (como MySQL Workbench o la terminal) abierto.
2.  Ejecuta los scripts que se encuentran en la carpeta **`db/Scripts de la Base de Datos.sql`** (o ajusta la ruta si es diferente):
    * **Crear la Base de Datos con sus Tablas y Estructura::**
        ```sql
        SOURCE db/Scripts de la Base de Datos.sql;
        ```
3.  Verifica que el nombre de la base de datos creada coincida con la variable `DB_NAME` en tu archivo `.env`.
s
---

### ⚙️ Variables de Entorno (`.env`)

Debes configurar las siguientes variables:

| Variable | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `PORT` | Puerto en el que se ejecuta el servidor. | `3000` |
| `DB_HOST` | Host de la base de datos MySQL. | `localhost` |
| `DB_USER` | Usuario de MySQL. | `root` |
| `DB_PASSWORD` | Contraseña del usuario. | `my-secret-password` |
| **`DB_NAME`** | **Nombre de la base de datos. (Debe coincidir con la creada en el paso anterior)** | `MediBack` |
| `JWT_SECRET` | Clave secreta para firmar los Tokens JWT. | `CLAVE_MUY_LARGA_Y_COMPLEJA` | (Proximamente)

### Ejecutar la Aplicación

1.  Asegúrate de que tu base de datos MySQL esté corriendo.
2.  Inicia el servidor en modo desarrollo:
    ```bash
    npm start
    ```

La API estará disponible en `http://localhost:[PUERTO_CONFIGURADO]`.

## 📌 Endpoints Principales

Aquí hay un ejemplo de las rutas de la API:

| Método | Ruta | Descripción | Requiere Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Crea una nueva cuenta de usuario. | No |
| `POST` | `/api/auth/login` | Inicia sesión y devuelve un **Token JWT**. | No |
| `GET` | `/api/users/profile` | Obtiene el perfil del usuario autenticado. | Sí |
| `POST` | `/api/posts` | Crea un nuevo post. | Sí |

---

## 👤 Contacto

* **[Mario Portilla]:** [Tu Perfil de LinkedIn o GitHub](http://www.linkedin.com/in/mario-portilla-8073bb223)

Proyecto Enlace: **https://github.com/MarioPortilla/MediBack.git**

---

¿Te gustaría que añadamos una sección de **"Estructura del Proyecto"** para indicar dónde se encuentran los scripts de la base de datos?