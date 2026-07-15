# 🎓 G10 ONE AI FOR TECH - Fase Certificación

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-000000?style=for-the-badge&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)

Portal interactivo desarrollado en React para orientar a los estudiantes de la **Generación 10 (G10) del programa Oracle Next Education (ONE) - Trilha AI for Tech** en su **Fase de Certificación**: la obtención obligatoria de la certificación oficial **OCI AI Foundations Associate** de Oracle.

Este proyecto reutiliza la misma arquitectura y stack del sitio de [localizador de formaciones](../tech-builder-latam-master), adaptando el contenido al nuevo objetivo de la fase.

---

## 📖 Sobre el proyecto

A diferencia de la fase anterior (formaciones opcionales), en esta fase **la certificación es obligatoria** para todos los estudiantes de ONE G10. El sitio guía al estudiante en dos etapas:

1. **Preparación en Alura Latam**: ruta de aprendizaje ["OCI AI"](https://cursos.alura.com.br/app/learning-guide/alura/oci-ai-one) organizada según los dominios oficiales del examen.
2. **Examen oficial en Oracle University myLearn**: registro, curso oficial y presentación del examen en [mylearn.oracle.com](https://mylearn.oracle.com/ou/home).

---

## ✨ Funcionalidades

- **🧭 Proceso de certificación en 3 pasos:** preparación en Alura, registro/agenda en Oracle myLearn y presentación del examen.
- **🔍 Filtro dinámico por dominio del examen:** filtra los 7 dominios oficiales del examen OCI AI Foundations Associate (1Z0-1122) por categoría.
- **📊 Panel de estadísticas del examen:** dominios evaluados, número de preguntas y duración del examen.
- **📚 Detalle de cada dominio:** cada dominio se puede expandir para ver sus subtemas y su peso porcentual en el examen.
- **🎨 Mismo diseño y arquitectura** que el sitio de formaciones: modo oscuro, glassmorphism, gradientes y micro-animaciones.

---

## 🛠️ Tecnologías utilizadas

- **Core:** [React](https://react.dev/) (Hooks: `useState`, `useMemo`)
- **Estilización:** [Tailwind CSS](https://tailwindcss.com/)
- **Animaciones:** [Framer Motion](https://www.framer.com/motion/)
- **Componentes de UI:** [Shadcn UI](https://ui.shadcn.com/) (Card, Button)
- **Íconos:** [Lucide React](https://lucide.dev/)
- **Build tool:** [Vite](https://vite.dev/)

---

## 📂 Estructura del componente

El archivo principal es [sitio_certificacion_g_10_es.jsx](src/components/sitio_certificacion_g_10_es.jsx). Contiene dos estructuras de datos principales:

1. **`domains`**: los 7 dominios oficiales del examen OCI AI Foundations Associate, con su peso porcentual, categoría y subtemas.
2. **`steps`**: los 3 pasos del proceso de certificación (preparación, registro, examen).

---

## 🚀 Cómo instalar y ejecutar

```bash
npm install
npm run dev
```

Para generar el build de producción:

```bash
npm run build
npm run preview
```

---

## ⚠️ Nota sobre los datos del examen

Los detalles del examen (número de preguntas, duración, nota mínima y costo) se muestran como referencia informativa a partir de los dominios publicados por Oracle University. **Verifica siempre los datos vigentes directamente en [Oracle myLearn](https://mylearn.oracle.com/ou/home)** antes de agendar tu examen, ya que Oracle puede actualizarlos.

---

*Desarrollado para apoyar la fase de certificación del programa Oracle Next Education (ONE) - Alura.*
