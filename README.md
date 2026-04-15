# Sistema de Administración de Pacientes (Fullstack Example)

Este repositorio es un ejemplo profesional de una arquitectura escalable utilizando **React (Next.js)** para el frontend y **Node.js (NestJS)** para el backend. El objetivo es demostrar el uso de la **Arquitectura de Onion** y patrones modernos de desarrollo.

## 🚀 Tecnologías y Arquitectura

### 🏗️ Backend (NestJS + Node.js)

El backend está diseñado siguiendo los principios de la **Arquitectura de Onion**, lo que permite un desacoplamiento total entre la lógica de negocio y las herramientas externas.

* **Capas de Arquitectura:**
  * **Dominio (`src/domain`)**: El corazón del sistema. Contiene entidades puras (`Paciente`) e interfaces de repositorios. Sin dependencias de frameworks.
  * **Aplicación (`src/application`)**: Casos de uso (`CrearPacienteUseCase`, `ListarPacientesUseCase`). Orquesta el flujo de datos.
  * **Infraestructura (`src/infrastructure`)**: Implementaciones técnicas. Aquí reside **Prisma ORM**, los controladores de la API y la validación con **Zod**.
* **Base de Datos**: PostgreSQL gestionado a través de Docker.
* **Validación**: Esquemas de Zod para asegurar que los datos de entrada cumplan estrictamente con los contratos de la API.

### 💻 Frontend (Next.js + React)

El frontend utiliza las últimas características de **Next.js 14/15** y los mejores patrones de la comunidad.

* **App Router**: Uso de Server Components para mejorar el SEO y el rendimiento.
* **TanStack Query (React Query)**: Gestión de estado asíncrono, caché automática e hidratación.
* **Hydration / Prefetching**: Ejemplo de cómo realizar pre-búsqueda de datos en el servidor para evitar "loaders" molestos en el primer renderizado.
* **Custom Hooks**: Lógica de fetching y mutaciones encapsulada para mantener componentes de UI limpios y enfocados.
* **Estilos**: Tailwind CSS para una interfaz moderna y responsiva.

---

## 🛠️ Requisitos Previos

* **Node.js**: Versión 20.x o superior (recomendado).
* **Docker**: Para ejecutar la base de datos PostgreSQL.
* **NPM / PNPM**: Gestor de paquetes.

---

## 📦 Instalación y Configuración

### 1. Clonar y Configurar Base de Datos

Desde la raíz del proyecto, inicia la base de datos:

```bash
docker-compose up -d
```

### 2. Configuración del Backend

```bash
cd backend
npm install
# Crear tablas en la DB
npx prisma db push
# Iniciar en modo desarrollo
npm run start:dev
```

### 3. Configuración del Frontend

```bash
cd ../frontend
npm install
npm run dev
```

---

## 📂 Estructura del Entorno

```text
.
├── backend/            # NestJS API (Onion Architecture)
│   ├── prisma/         # Esquema de base de datos
│   └── src/
│       ├── domain/     # Entidades e Interfaces
│       ├── application/# Casos de Uso
│       └── infrastructure/ # Adaptadores, DB y Controllers
├── frontend/           # Next.js App (React)
│   ├── src/
│   │   ├── app/        # App Router y Providers
│   │   ├── hooks/      # Lógica de Negocio (React Query)
│   │   └── lib/        # Clientes de API y Type Utilities
└── docker-compose.yml  # Configuración de PostgreSQL
```

---

## 📝 Nota sobre el Ejemplo

Este proyecto sirve como punto de partida para sistemas empresariales que requieren mantenibilidad a largo plazo. La separación clara de responsabilidades en el backend permite cambiar de base de datos o framework sin tocar la lógica de negocio, mientras que el frontend demuestra una gestión de datos eficiente y rápida.
