# 💻 Frontend - Sistema de Administración de Pacientes

Aplicación cliente construida con **Next.js**, diseñada para ser rápida, mantenible y con una gestión de estado eficiente.

## 🏗️ Arquitectura y Patrones

*   **App Router (Next.js)**: Estructura moderna de carpetas que utiliza Server Components por defecto.
*   **Data Fetching (SSR + Hydration)**: Implementamos el patrón de *Hydration Boundary*. Los datos se prefetchean en el servidor y se "pasan" al cliente ya cargados, eliminando parpadeos de carga (spinners) en la primera visita.
*   **TanStack Query (React Query)**: Gestión profesional de peticiones HTTP, caché inteligente y re-validación automática de datos.
*   **Desacoplamiento con Custom Hooks**: Toda la lógica de comunicación con el backend está en `src/hooks`. Los componentes de UI solo llaman a estos hooks, sin saber cómo se obtienen los datos.
*   **Tailwind CSS**: Sistema de diseño basado en utilidades para una interfaz limpia y responsiva.

## 🛠️ Herramientas Principales

*   **Next.js**: El framework de React para la web.
*   **TanStack Query v5**: La librería estándar para fetch de datos en React.
*   **Tailwind CSS**: Estilizado rápido y optimizado.
*   **Lucide React**: Colección de iconos hermosos y consistentes.
*   **Zod**: Validación de tipos para asegurar que la respuesta de la API sea la esperada.

## 🚀 Ejecución

```bash
# Instalación
npm install

# Modo desarrollo
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) para ver el resultado.
