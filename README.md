<a id="arriba"></a>

# Michiland - Ecommerce con Django, PostgreSQL y Bootstrap

**Alumno:** Nicolás Andrés Cárdenas Aroca  
**Módulo:** Módulo 8 - Ecommerce con Django, PostgreSQL y Bootstrap  
**Repositorio:** [Link del repositorio público en GitHub](https://github.com/NicolasCardenas02/portafolio_m8)

---

## Índice

- [Descripción general](#descripción-general)
- [Funcionalidades principales](#funcionalidades-principales)
- [Modelo de datos](#modelo-de-datos)
- [Rutas principales](#rutas-principales)
- [Base de datos](#base-de-datos)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Ejecución](#ejecución)
- [Datos iniciales](#datos-iniciales)
- [Credenciales de prueba](#credenciales-de-prueba)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Vista previa del proyecto](#vista-previa-del-proyecto)
- [Explicación técnica](#explicación-técnica)
- [Licencia](#licencia)

---

## Descripción general

Este proyecto corresponde a un ecommerce para **Michiland**, una tienda ficticia
de productos para gatos.

La aplicación permite revisar productos, iniciar sesión, usar un carrito de
compras y confirmar pedidos. También tiene un panel propio para que el
administrador pueda crear, editar y eliminar productos.

Para este módulo trabajé con **Django**, **PostgreSQL**, **Django ORM**,
sesiones, autenticación y templates con **Bootstrap**. La idea fue dejar un flujo
principal completo: catálogo, carrito y confirmación de compra.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Funcionalidades principales

### Cliente

- Inicio y cierre de sesión.
- Visualización de home y catálogo de productos.
- Filtro de productos por categoría y búsqueda por nombre.
- Vista de detalle de producto.
- Agregar productos al carrito.
- Actualizar cantidades del carrito.
- Eliminar productos del carrito.
- Validación de stock disponible.
- Confirmación de compra.
- Registro de orden y detalle de orden en PostgreSQL.
- Visualización de pedidos realizados.

### Administrador

- Inicio de sesión con usuario administrador.
- Acceso a panel de productos usando `is_staff`.
- Creación de productos.
- Edición de productos existentes.
- Eliminación de productos con pantalla de confirmación.
- Administración de nombre, descripción, categoría, precio, stock, imagen,
  estado activo y destacado.
- Acceso al panel nativo de Django Admin.

### Validaciones y mensajes

- Precio mayor a 0.
- Stock no negativo.
- Cantidad mayor a 0.
- Control de cantidades inválidas en el carrito.
- Cantidad solicitada no puede superar el stock.
- Carrito vacío no permite confirmar compra.
- Acciones del carrito mediante método `POST` y token CSRF.
- Mensajes de éxito y error para guiar al usuario.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Modelo de datos

El sistema utiliza cuatro modelos principales: `Categoria`, `Producto`, `Orden`
y `DetalleOrden`.

### Categoria

Guarda las categorías del catálogo.

Campos principales:

- `nombre`
- `descripcion`

### Producto

Guarda la información de cada producto disponible.

Campos principales:

- `categoria`
- `nombre`
- `descripcion`
- `precio`
- `stock`
- `imagen`
- `activo`
- `destacado`
- `creado`
- `actualizado`

### Orden

Guarda una compra confirmada por un usuario autenticado.

Campos principales:

- `usuario`
- `fecha`
- `total`
- `estado`

### DetalleOrden

Guarda cada producto que pertenece a una orden.

Campos principales:

- `orden`
- `producto`
- `cantidad`
- `precio_unitario`

Las relaciones implementadas son:

```text
Categoria 1:N Producto
Usuario 1:N Orden
Orden 1:N DetalleOrden
Producto 1:N DetalleOrden
```

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Rutas principales

| Ruta                              | Descripción                          | Acceso              |
| --------------------------------- | ------------------------------------ | ------------------- |
| `/`                               | Home del ecommerce                   | Público             |
| `/catalogo/`                      | Catálogo de productos                | Público             |
| `/producto/<id>/`                 | Detalle de producto                  | Público             |
| `/login/`                         | Inicio de sesión                     | Público             |
| `/logout/`                        | Cierre de sesión                     | Usuario autenticado |
| `/carrito/`                       | Carrito de compras                   | Cliente autenticado |
| `/carrito/agregar/<id>/`          | Agregar producto al carrito          | Cliente autenticado |
| `/carrito/actualizar/<id>/`       | Actualizar cantidad del carrito      | Cliente autenticado |
| `/carrito/eliminar/<id>/`         | Eliminar producto del carrito        | Cliente autenticado |
| `/checkout/confirmar/`            | Confirmar compra                     | Cliente autenticado |
| `/checkout/exito/<id>/`           | Confirmación de compra exitosa       | Cliente autenticado |
| `/mis-pedidos/`                   | Pedidos realizados por el cliente    | Cliente autenticado |
| `/panel/productos/`               | Panel de administración de productos | Administrador       |
| `/panel/productos/crear/`         | Creación de producto                 | Administrador       |
| `/panel/productos/editar/<id>/`   | Edición de producto                  | Administrador       |
| `/panel/productos/eliminar/<id>/` | Eliminación de producto              | Administrador       |
| `/admin/`                         | Panel nativo de Django Admin         | Administrador       |

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Base de datos

El proyecto utiliza PostgreSQL como motor de base de datos.

```text
Base de datos: m8_ecommerce_db
Usuario: m8_ecommerce_user
Motor: PostgreSQL
Host: localhost
Puerto: 5432
```

La configuración se maneja con variables de entorno en `.env`. En el repositorio
se deja `.env.example` como referencia para crear la configuración local.

Algunas tablas principales del proyecto son:

- `tienda_categoria`
- `tienda_producto`
- `tienda_orden`
- `tienda_detalleorden`
- Tablas internas de autenticación, sesiones y administración de Django.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Tecnologías utilizadas

- Python 3
- Django 6
- Django ORM
- PostgreSQL
- psycopg
- python-dotenv
- Bootstrap 5
- HTML con Django Templates
- CSS
- JavaScript
- Git
- GitHub

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Ejecución

Después de clonar o descomprimir el proyecto, entrar a la carpeta del proyecto:

```powershell
cd m8_ecommerce_michiland
```

Crear y activar el entorno virtual:

```powershell
python -m venv venv
.\venv\Scripts\activate
```

Instalar dependencias:

```powershell
pip install -r requirements.txt
```

Crear en PostgreSQL la base de datos y el usuario que aparecen en
`.env.example`:

```sql
CREATE DATABASE m8_ecommerce_db;
CREATE USER m8_ecommerce_user WITH PASSWORD 'colocar_password_local';
GRANT ALL PRIVILEGES ON DATABASE m8_ecommerce_db TO m8_ecommerce_user;
ALTER DATABASE m8_ecommerce_db OWNER TO m8_ecommerce_user;
```

Crear el archivo `.env` en la raíz del proyecto. Se puede usar `.env.example`
como base:

```env
SECRET_KEY=colocar_tu_secret_key
DEBUG=True

DB_NAME=m8_ecommerce_db
DB_USER=m8_ecommerce_user
DB_PASSWORD=colocar_password_local
DB_HOST=localhost
DB_PORT=5432
```

Aplicar migraciones:

```powershell
python manage.py migrate
```

Cargar datos iniciales:

```powershell
python manage.py loaddata datos_iniciales.json
```

Crear usuarios de prueba:

```powershell
python manage.py createsuperuser
python manage.py shell
```

Dentro de la shell de Django:

```python
from django.contrib.auth.models import User

User.objects.create_user(
    username="cliente",
    email="cliente@example.com",
    password="cliente12345"
)
```

Salir de la shell:

```python
exit()
```

Levantar el servidor:

```powershell
python manage.py runserver
```

Abrir en el navegador:

```text
http://127.0.0.1:8000/
http://127.0.0.1:8000/catalogo/
http://127.0.0.1:8000/admin/
```

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Datos iniciales

El proyecto incluye una fixture con categorías y productos de ejemplo:

```text
tienda/fixtures/datos_iniciales.json
```

Para cargarla en una instalación nueva:

```powershell
python manage.py loaddata datos_iniciales.json
```

La fixture solo contiene datos de catálogo. No incluye usuarios ni órdenes.

Nota: las imágenes cargadas en los productos se guardan en `media/`. Como esa
carpeta está en `.gitignore`, si el proyecto se sube a GitHub puede que las
imágenes no queden incluidas. En ese caso, se pueden volver a cargar desde el
panel de productos.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Credenciales de prueba

Estas son credenciales sugeridas para probar el proyecto en local.

### Administrador

Crear con:

```powershell
python manage.py createsuperuser
```

Ejemplo:

```text
usuario: admin
contraseña: admin12345
```

El usuario administrador debe tener `is_staff=True` para entrar al panel de
productos.

### Cliente

Crear desde la shell de Django:

```python
from django.contrib.auth.models import User

User.objects.create_user(
    username="cliente",
    email="cliente@example.com",
    password="cliente12345"
)
```

Credenciales:

```text
usuario: cliente
contraseña: cliente12345
```

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Estructura del proyecto

```text
m8_ecommerce_michiland/
│
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
│
├── static/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   └── favicon-gato.png
│   └── js/
│       └── main.js
│
├── templates/
│   ├── base.html
│   ├── includes/
│   │   ├── footer.html
│   │   ├── messages.html
│   │   └── navbar.html
│   └── registration/
│       └── login.html
│
├── tienda/
│   ├── admin.py
│   ├── apps.py
│   ├── context_processors.py
│   ├── forms.py
│   ├── models.py
│   ├── urls.py
│   ├── views.py
│   ├── fixtures/
│   │   └── datos_iniciales.json
│   ├── migrations/
│   │   └── 0001_initial.py
│   └── templates/
│       └── tienda/
│           ├── admin_productos.html
│           ├── carrito.html
│           ├── catalogo.html
│           ├── compra_exitosa.html
│           ├── detalle_producto.html
│           ├── home.html
│           ├── mis_pedidos.html
│           ├── producto_confirm_delete.html
│           └── producto_form.html
│
├── .env.example
├── .gitignore
├── manage.py
├── requirements.txt
└── README.md
```

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Vista previa del proyecto

Aquí se muestra una vista rápida de algunas pantallas del proyecto.

<details>
<summary>Home del ecommerce</summary>

![Home del ecommerce](capturas/Pestaña%20inicio.png)

</details>

<details>
<summary>Catálogo de productos</summary>

![Catálogo de productos](capturas/Pestaña%20Cátalogo.png)

</details>

<details>
<summary>Login de usuario</summary>

![Login de usuario](capturas/Pestaña%20login.png)

</details>

<details>
<summary>Carrito de compras</summary>

![Carrito de compras](capturas/Pestaña%20carrito.png)

</details>

<details>
<summary>Compra confirmada</summary>

![Compra confirmada](capturas/Pestaña%20confirmación.png)

</details>

<details>
<summary>Mis pedidos</summary>

![Mis pedidos](capturas/Pestaña%20pedidos.png)

</details>

<details>
<summary>Panel de productos</summary>

![Panel de productos](capturas/Pestaña%20panel%20productos.png)

</details>

<details>
<summary>Django Admin</summary>

![Django Admin](capturas/Pestaña%20admin.png)

</details>

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Explicación técnica

El proyecto usa Django como framework principal y PostgreSQL como base de datos.
La conexión se configura con variables de entorno usando `python-dotenv`, para
no dejar credenciales reales dentro del código.

El catálogo se arma con los modelos `Categoria` y `Producto`. Cada producto
pertenece a una categoría mediante una `ForeignKey`, lo que permite ordenar y
filtrar mejor el catálogo.

La autenticación usa el sistema que trae Django. Los clientes pueden iniciar
sesión, agregar productos al carrito y comprar. Los administradores se controlan
con `is_staff`, y con eso pueden entrar al panel de productos.

El carrito se guarda en la sesión del usuario. Mientras se navega por el sitio,
los productos quedan en `request.session`. Cuando se confirma la compra, se crea
una `Orden`, se registran los `DetalleOrden`, se descuenta el stock y se limpia
el carrito.

En el carrito se valida que la cantidad sea correcta, mayor a 0 y que no supere
el stock disponible. Las acciones que modifican datos usan `POST` y token CSRF.

El formulario `ProductoForm` valida los datos principales del producto, como el
precio y el stock. También se usan mensajes de Django para mostrar resultados de
las acciones.

La fixture `datos_iniciales.json` sirve para cargar productos y categorías de
prueba al instalar el proyecto en otro computador.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>

---

## Licencia

Proyecto académico desarrollado para el Módulo 8 - Ecommerce con Django,
PostgreSQL y Bootstrap.

<p align="right"><a href="#arriba"><strong>Volver arriba</strong></a></p>
