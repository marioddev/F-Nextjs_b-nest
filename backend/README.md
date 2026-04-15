# 📂 Backend - Sistema de Administración de Pacientes

Este es el núcleo de servicios del sistema, construido con **NestJS** y diseñado bajo los principios de la **Arquitectura de Onion (Cebolla)**. Esta arquitectura garantiza que la lógica de negocio esté aislada de las preocupaciones externas (como bases de datos o frameworks).

## 🏗️ Arquitectura de Onion

El proyecto se divide en las siguientes capas concéntricas:

1.  **Dominio (`src/domain`)**: El centro de la cebolla. Contiene las entidades (`Paciente`), las interfaces de los repositorios (puertos) y las excepciones de negocio. No depende de ninguna librería externa (Plain Old JavaScript/TypeScript).
2.  **Aplicación (`src/application`)**: Contiene los **Casos de Uso**. Aquí se orquesta la lógica de negocio (ej: `CrearPacienteUseCase`). Depende únicamente de la capa de dominio, lo que permite cambiar la infraestructura sin tocar la lógica.
3.  **Infraestructura (`src/infrastructure`)**: La capa externa que interactúa con el mundo exterior:
    *   **Persistencia**: Implementación del repositorio usando **Prisma ORM** y **PostgreSQL**.
    *   **Web**: Controladores de **NestJS** para manejar peticiones HTTP.
    *   **Validación**: Uso de **Zod** para validar DTOs (Data Transfer Objects) en la entrada de datos.

## 🛠️ Herramientas Principales

*   **NestJS**: Framework progresivo de Node.js para construir aplicaciones eficientes y escalables.
*   **Prisma ORM**: ORM de nueva generación que ofrece seguridad de tipos total.
*   **Zod**: Validación de esquemas en tiempo de ejecución.
*   **PostgreSQL**: Motor de base de datos relacional robusto.

## 🚀 Comandos Útiles

```bash
# Instalación de dependencias
npm install

# Generar el cliente de Prisma (necesario después de instalar)
npx prisma generate

# Sincronizar el esquema con la base de datos física
npx prisma db push

# Levantar servidor en modo desarrollo (con auto-reload)
npm run start:dev
```
