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
│   ├── composables/        # useAuthor, useTheme, useScrollSpy, useWindowWidth, useGoogleTranslate
│   ├── config/sections.ts  # Ids y etiquetas de las secciones (fuente única)
│   ├── lib/                # Cliente de Sanity y consultas GROQ
│   ├── types/              # Tipos de los documentos de Sanity
│   ├── utils/              # Utilidades de texto y DOM
│   ├── views/Home.vue
│   ├── App.vue
│   └── main.ts
├── studio-porafolioamonwill/  # Sanity Studio (CMS)
├── .env.example
├── tsconfig*.json
└── vite.config.ts
```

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
