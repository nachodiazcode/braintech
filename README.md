# BrainTech · Gatsby y WordPress

El sitio público es Gatsby. WordPress guarda lo que cambia: proyectos, cursos, preguntas frecuentes, el texto de la portada y los datos de contacto. Los mensajes del formulario quedan en WordPress como consultas.

La propuesta visual vive en Gatsby (`web/src/styles/modern.css`): papel claro, titular en Fraunces y un solo acento. El contenido que cambia sigue saliendo de WordPress. Los dibujos de cada caso están en `web/src/visuals/`.

## Ver el sitio

```bash
cd web
npm install
npm run develop
```

Abre http://127.0.0.1:8000.

Si WordPress no está corriendo, Gatsby usa `content/seed.json` y el sitio se ve igual. Cuando WordPress responde, el build toma el contenido desde GraphQL (`/graphql`) y, si eso falla, desde `/wp-json/braintech/v1/content`.

## WordPress local

Hace falta PHP, MariaDB y WP-CLI (`brew install php mariadb wp-cli`).

```bash
bash scripts/setup-wordpress.sh
bash scripts/serve-wordpress.sh
```

- Sitio de administración: http://127.0.0.1:8088
- Escritorio: http://127.0.0.1:8088/wp-admin
- Usuario: `braintech`
- Contraseña: `wordpress/LOCAL-ADMIN.txt`
- GraphQL: http://127.0.0.1:8088/graphql

En el escritorio: **BrainTech** (contacto y portada), **Proyectos**, **Cursos**, **Preguntas** y **Consultas**.

Después de editar, vuelve a levantar o construir Gatsby para que el sitio público tome los cambios.

La variable está en `web/.env.development`:

```
WORDPRESS_URL=http://127.0.0.1:8088
```

## Formulario

El navegador envía a `/api/contacto`. Esa función de Gatsby reenvía el mensaje a WordPress, que lo guarda y avisa por correo a la dirección configurada. Sin WordPress, el formulario responde igual para poder probar la página.

## Qué no está en el editor

Los dibujos de cada caso (los SVG) están en `web/src/visuals/`, con el mismo nombre que el slug del proyecto. Un proyecto nuevo sin ese archivo se publica con la ficha de texto y sin ilustración.
