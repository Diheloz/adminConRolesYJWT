# 🚀 Checklist de Despliegue: PHP Puro + JWT + MySQL

Guía rápida para subir proyectos MVC en PHP a hostings compartidos (InfinityFree, AeonFree, cPanel).

---

## 1. Preparación en Local (Antes de subir)
- [ ] **Dependencias:** Ejecutar `composer install --no-dev --optimize-autoloader` para tener la carpeta `vendor/` lista.
- [ ] **Rutas en JS:** Verificar que todos los `fetch()` usen rutas relativas (ej. `/api/auth`, `/api/users`) y no `localhost`.
- [ ] **Mayúsculas/Minúsculas:** Confirmar que los `require_once` en PHP y los nombres de tablas en SQL coincidan exactamente con los nombres reales de carpetas y archivos (Linux distingue mayúsculas).
- [ ] **Cabeceras JWT en PHP:** Leer el token usando `$_SERVER["HTTP_AUTHORIZATION"]` o `$_SERVER["REDIRECT_HTTP_AUTHORIZATION"]` antes que `getallheaders()`.
- [ ] **Limpieza de JSON:** Asegurar que cada endpoint tenga un `exit;` después de `echo json_encode(...)` para evitar respuestas duplicadas.

---

## 2. Base de Datos en el Servidor
- [ ] Crear la base de datos en el panel del hosting y anotar: **Host**, **Nombre de BD**, **Usuario** y **Contraseña**.
- [ ] Entrar a **phpMyAdmin** e importar el archivo `.sql` local.
- [ ] Actualizar las credenciales de conexión en `config.php`.

---

## 3. Subida por FTP (FileZilla)
- [ ] Conectarse con **Host**, **Usuario**, **Contraseña** y **Puerto `21`**.
- [ ] Entrar a la carpeta **`htdocs/`** en el panel derecho (nunca subir fuera de `htdocs`).
- [ ] Subir todas las carpetas del proyecto, incluyendo **`vendor/`**.
- [ ] **Seguridad:** No subir carpetas de desarrollo como `.git/`, `.claude/` o `.vscode/`.

---

## 4. Configuración de Apache (`.htaccess` en `htdocs/`)
Crear o editar el archivo `.htaccess` dentro de `htdocs/` con estas reglas:

```apache
RewriteEngine On

# 1. Pasar el token JWT a PHP
RewriteCond %{HTTP:Authorization} ^(.*)
RewriteRule .* - [e=HTTP_AUTHORIZATION:%1]

# 2. Enviar peticiones /api/ al enrutador principal
RewriteRule ^api/(.*)\$ /Public/api/index.php [QSA,L]

# 3. Redirigir vistas y archivos estáticos a Public/
RewriteCond %{REQUEST_URI} !^/Public/
RewriteRule ^(.*)\$ /Public/\$1 [L]
```

---

## 5. Verificación Final (F12 en el Navegador)
- [ ] Abrir **DevTools (F12) -> Network** y probar el Login (debe devolver `200 OK` y redirigir).
- [ ] Probar una ruta protegida con JWT (ej. listar registros) y verificar que envíe el header `Authorization: Bearer ...`.
- [ ] **Si hay Error 500:** Activar temporalmente `ini_set('display_errors', 1);` en `Public/api/index.php` para ver el fallo en la pestaña **Response**, corregirlo y volver a quitar esas líneas.
