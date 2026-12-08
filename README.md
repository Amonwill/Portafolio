# Portafolio personal

¡Bienvenido a mi portafolio personal!  
Este proyecto está desarrollado principalmente con **Vue.js**, junto a CSS y JavaScript, y tiene como objetivo mostrar mis proyectos, skills, certificaciones y forma de contacto de manera moderna y profesional.

![Vue version](https://img.shields.io/badge/Vue-%2335495e?logo=vue.js&logoColor=4FC08D&style=flat-square) 
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 🚀 **Tecnologías principales**

- **Vue.js** &nbsp;![Vue](https://img.shields.io/badge/-Vue-41B883?logo=vue.js&logoColor=white)
- **CSS3** &nbsp;![CSS3](https://img.shields.io/badge/-CSS3-1572B6?logo=css3)
- **TypeScript** &nbsp;![TS](https://img.shields.io/badge/-TypeScript-3178C6?logo=typescript&logoColor=white)
- **Sanity** (CMS) y **EmailJS** (formulario de contacto)
- **HTML5**

---

## 📁 **Estructura**
```
/
├── public/                 # Favicons y recursos estáticos
├── src/
│   ├── components/         # Una carpeta por sección (.vue + .css)
│   │   └── base/           # Componentes reutilizables (SectionHeader)
│   ├── composables/        # useAuthor, useLocale, useTheme, useScrollSpy, useWindowWidth
│   ├── config/sections.ts  # Ids de las secciones (fuente única)
│   ├── i18n/               # vue-i18n: configuración y textos (locales/en.json, es.json)
│   ├── lib/                # Cliente de Sanity y consultas GROQ
│   ├── router/             # vue-router: / y /projects/:slug
│   ├── styles/             # base, tema (claro/oscuro), globales, glass, filtros
│   ├── types/              # Tipos de los documentos de Sanity
│   ├── utils/              # Utilidades de texto y DOM
│   ├── views/Home.vue
│   ├── App.vue
│   └── main.ts
├── build/seo.ts            # Genera meta tags, páginas por proyecto, sitemap y robots
├── studio-porafolioamonwill/  # Sanity Studio (CMS)
├── .env.example
├── tsconfig*.json
└── vite.config.ts
```

---

## 🌐 **Idiomas (inglés / español)**

El sitio usa [vue-i18n](https://vue-i18n.intlify.dev/). Al entrar se elige el idioma guardado; si no hay uno, el del navegador. El botón **ES/EN** del navbar lo cambia sin recargar la página.

- **Textos de la interfaz** (menú, botones, títulos): `src/i18n/locales/en.json` y `es.json`. Para cambiar un texto, edítalo en ambos archivos.
- **Valores fijos del CMS** (tipos y estados de proyecto, áreas de certificación, categorías de tecnologías) se traducen en esos mismos archivos. Si agregas una opción nueva en el Studio, añade su traducción (la clave es el valor en minúsculas con guiones, p. ej. `Cloud & DevOps` → `cloud-devops`); si falta, se muestra el valor original.
- **Contenido de Sanity**: cada documento tiene un grupo **"Español"** con campos opcionales (`bio_es`, `desc_es`, `detailedDesc_es`, `description_es`, etc.). Si un campo en español está vacío, se muestra el texto en inglés.

> Tras cambiar los esquemas, despliega el Studio desde su carpeta: `cd studio-porafolioamonwill` y luego `npm run deploy`.

> ⚠️ En los textos de los JSON no uses `|`, `@`, `{` ni `}`: vue-i18n los interpreta como sintaxis especial.

---

## 🔗 **Enlace a cada proyecto**

Cada proyecto tiene su propia dirección, `/projects/<slug>`, que abre su ficha directamente (útil para el CV o LinkedIn). Al hacer clic en una tarjeta la URL cambia, y el botón "atrás" del navegador cierra la ficha.

- El **slug** sale del campo *URL (slug)* del Studio. Si está vacío, se genera del título (`Análisis de Ventas 2024` → `analisis-de-ventas-2024`). Para que un enlace compartido no se rompa si editas el título, pulsa **Generate** en ese campo.
- **Netlify**: `public/_redirects` hace que cualquier ruta cargue la app, así los enlaces directos nunca dan 404.

---

## 🔎 **SEO y vistas previas al compartir**

LinkedIn, WhatsApp, Facebook o X no ejecutan JavaScript: leen solo el HTML. Por eso `npm run build` (ver `build/seo.ts`) consulta Sanity y genera:

- En `index.html`: título, descripción (primer párrafo de tu bio), imagen (tu foto, recortada a 1200×630) y etiquetas Open Graph y Twitter.
- `projects/<slug>.html` por proyecto, con su propio título, descripción e imagen de portada.
- `sitemap.xml` y `robots.txt`.

Si el build no puede conectarse a Sanity, no falla: usa etiquetas genéricas y lo avisa en la consola.

> Las vistas previas se generan **al publicar**. Si cambias contenido en Sanity, vuelve a desplegar en Netlify (o automatízalo con un *build hook* de Netlify llamado desde un *webhook* de Sanity).
>
> Para comprobar cómo se ve un enlace: [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) o [opengraph.xyz](https://www.opengraph.xyz/).

### Variables de entorno en Netlify

El archivo `.env` no se sube a GitHub, así que Netlify necesita las mismas variables en **Site configuration → Environment variables**:

| Variable | Obligatoria |
|---|---|
| `VITE_SANITY_PROJECT_ID` | Sí |
| `VITE_SANITY_DATASET` | No (por defecto `production`) |
| `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` | Sí, para el formulario |
| `VITE_SITE_URL` | No (por defecto `https://amonwillportafolio.netlify.app`) |

---

## 🛠️ **Requisitos previos**

- [Node.js](https://nodejs.org/) >= 20.19 (requerido por Vite 8)
- [npm](https://www.npmjs.com/) >= 8.x (se instala con Node.js)
> Alternativamente puedes usar yarn.

---

## ⚡ **Instalación y ejecución local**

1. **Clona este repositorio:**
   ```sh
   git clone https://github.com/Amonwill/Portafolio.git
   cd Portafolio
   ```

2. **Configura las variables de entorno:** copia `.env.example` como `.env` y completa los valores de Sanity y EmailJS.

3. **Instala las dependencias:**
   ```sh
   npm install
   # o
   yarn install
   ```

4. **Inicia el servidor de desarrollo:**
   ```sh
   npm run dev
   # o
   yarn dev
   ```

5. Abre tu navegador y entra a  
   [http://localhost:5173](http://localhost:5173)  
   *(o el puerto que indique la terminal)*

---

## 🏗️ **Compilar para producción**

Genera la carpeta `dist` optimizada para desplegar en cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc):

```sh
npm run build
# o
yarn build
```

Los archivos listos estarán en la carpeta `/dist`.

---

## 📝 **Comandos útiles**

| Comando            | Acción                         |
|--------------------|-------------------------------|
| `npm run dev`      | Servidor en modo desarrollo   |
| `npm run typecheck`| Revisa los tipos con vue-tsc  |
| `npm run build`    | Revisa tipos y genera el build |
| `npm run preview`  | Prévia local de producción    |
| `npm install`      | Instala dependencias          |

---

## 🌐 **Despliegue**

Puedes desplegar tu build en cualquier servicio que soporte frontends estáticos:

- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [GitHub Pages](https://pages.github.com/)
- [Firebase Hosting](https://firebase.google.com/products/hosting)

> Sube el contenido de la carpeta `dist/`.

---

## 📷 **Capturas**
<img width="1920" height="953" alt="image" src="https://github.com/user-attachments/assets/c45fddc6-882c-4143-ada4-e91e32715b42" />

<img width="1920" height="950" alt="image" src="https://github.com/user-attachments/assets/eaae0f4d-08ca-4b14-a5be-e043a389b4dd" />

<img width="1920" height="933" alt="image" src="https://github.com/user-attachments/assets/48ce5df3-d75c-4b69-88aa-837e69fb0c78" />

<img width="1920" height="954" alt="image" src="https://github.com/user-attachments/assets/f56567e6-08b5-4703-8e96-70e3e7c57b06" />

<img width="1920" height="957" alt="image" src="https://github.com/user-attachments/assets/0ddad68d-e2f5-449e-9779-b5ef9baa437d" />

---

## 👤 **Autor**

**William Cruz Hernández**  
Portafolio: [https://github.com/Amonwill/Portafolio](https://github.com/Amonwill/Portafolio)  
Correo: [wcruzhernandez59@gmail.com](mailto:wcruzhernandez59@gmail.com)

---

## 🤝 **Contribuciones**

Las contribuciones son bienvenidas.
Haz un fork del proyecto, crea un branch con tu mejora y haz un Pull Request.

---

## 📄 **Licencia**

MIT License

---

> _Este portafolio fue realizado con ❤️ y Vue.js, mostrando lo mejor de mis proyectos y habilidades._
