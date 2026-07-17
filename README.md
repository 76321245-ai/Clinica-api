# Clínica API

Sistema web con API RESTful para la gestión de pacientes, odontólogos, citas, tratamientos y pagos de una clínica odontológica, desarrollado con Laravel.

## Requisitos

- PHP 8.2+
- Composer
- MySQL 8.0
- Servidor local (Laragon, XAMPP o equivalente)

## Instalación

Clonar el repositorio y entrar al directorio:

```bash
git clone https://github.com/76321245-ai/Clinica-api.git
cd Clinica-api
```

Instalar dependencias de PHP:

```bash
composer install
```

Copiar el archivo de entorno y generar la clave de la aplicación:

```bash
cp .env.example .env
php artisan key:generate
```

Configurar la base de datos en `.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=clinica
DB_USERNAME=root
DB_PASSWORD=
```

Crear la base de datos y las tablas ejecutando el script incluido:

```
database/clinica.sql
```

(ábrelo con HeidiSQL, MySQL Workbench o phpMyAdmin — crea la base `Clinica`, sus tablas, llaves foráneas, restricciones y datos de ejemplo).

Crear un usuario para iniciar sesión (no hay registro público):

```bash
php artisan tinker
```

```php
$user = new \App\Models\User();
$user->name = 'Admin';
$user->email = 'admin@clinica.com';
$user->password = '123456'; // se hashea automáticamente
$user->save();
exit
```

Iniciar el servidor de desarrollo:

```bash
php artisan serve
```

La aplicación estará disponible en `http://127.0.0.1:8000`.

## Autenticación

El sistema usa el sistema de autenticación nativo de Laravel (guard `web`), con sesiones y contraseñas hasheadas (bcrypt). No es autenticación por token: el acceso a los módulos y a las rutas de la API depende de tener una sesión iniciada en el navegador.

**Iniciar sesión**

```
POST /login
Content-Type: application/x-www-form-urlencoded

email=admin@clinica.com
password=123456
```

Respuesta exitosa: redirección a `/` (Dashboard) con la sesión ya iniciada.

**Cerrar sesión**

```
POST /logout
```

Todas las rutas de vistas y de la API (excepto `/login`) requieren sesión activa; de lo contrario redirigen a `/login`.

## Endpoints

### Vistas

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/login` | Formulario de inicio de sesión |
| GET | `/` | Dashboard |
| GET | `/pacientes` | Vista del módulo Pacientes |
| GET | `/odontologos` | Vista del módulo Odontólogos |
| GET | `/citas` | Vista del módulo Citas |
| GET | `/tratamientos` | Vista del módulo Tratamientos |
| GET | `/pagos` | Vista del módulo Pagos |

### API — Pacientes

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/pacientes` | Listar todos los pacientes |
| POST | `/api/pacientes` | Registrar un paciente |
| GET | `/api/pacientes/{id}` | Ver un paciente |
| PUT | `/api/pacientes/{id}` | Actualizar un paciente |
| DELETE | `/api/pacientes/{id}` | Eliminar un paciente |

### API — Odontólogos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/odontologos` | Listar todos los odontólogos |
| POST | `/api/odontologos` | Registrar un odontólogo |
| GET | `/api/odontologos/{id}` | Ver un odontólogo |
| PUT | `/api/odontologos/{id}` | Actualizar un odontólogo |
| DELETE | `/api/odontologos/{id}` | Eliminar un odontólogo |

### API — Citas

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/citas` | Listar todas las citas (incluye datos de paciente y odontólogo) |
| POST | `/api/citas` | Registrar una cita |
| GET | `/api/citas/{id}` | Ver una cita |
| PUT | `/api/citas/{id}` | Actualizar una cita |
| DELETE | `/api/citas/{id}` | Eliminar una cita |

### API — Tratamientos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/tratamientos` | Listar todos los tratamientos (incluye cita, paciente y odontólogo) |
| POST | `/api/tratamientos` | Registrar un tratamiento |
| GET | `/api/tratamientos/{id}` | Ver un tratamiento |
| PUT | `/api/tratamientos/{id}` | Actualizar un tratamiento |
| DELETE | `/api/tratamientos/{id}` | Eliminar un tratamiento |

### API — Pagos

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/pagos` | Listar todos los pagos (incluye tratamiento, cita y paciente) |
| POST | `/api/pagos` | Registrar un pago (importe > 100) |
| GET | `/api/pagos/{id}` | Ver un pago |
| PUT | `/api/pagos/{id}` | Actualizar un pago |
| DELETE | `/api/pagos/{id}` | Eliminar un pago |

## Pruebas

```bash
php artisan test --verbose
```

Con cobertura (requiere Xdebug o PCOV):

```bash
php artisan test --coverage --verbose
```

## Notas

- Las claves primarias de `paciente`, `odontologo`, `cita`, `tratamiento` y `pago` no son autoincrementales; se ingresan manualmente siguiendo el formato definido en cada tabla (por ejemplo `O001`, `C001`, `T001`, `P001`).
- El frontend (Blade + JavaScript) consume estos mismos endpoints mediante `fetch`, sin recargar la página en cada operación.
- No existe registro público de usuarios; los usuarios se crean manualmente vía `php artisan tinker`.
