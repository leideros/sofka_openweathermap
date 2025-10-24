# Proyecto de Pruebas de API con Playwright y Cucumber

Este proyecto contiene pruebas automatizadas para la API de [OpenWeatherMap](https://openweathermap.org/api) utilizando Playwright, Cucumber y TypeScript.

## 1. Prerrequisitos

Asegúrate de tener instalado lo siguiente en tu sistema:

*   **Node.js:** Se recomienda la versión `20.x` o superior.
*   **npm:** Generalmente se instala junto con Node.js.

### Dependencias del Proyecto

Las versiones específicas de las dependencias clave se encuentran en el archivo `package.json`:

*   **Cucumber:** `10.9.0`
*   **Playwright Test:** `1.56.0`
*   **TypeScript:** `5.9.3`
*   **ts-node:** `10.9.2`

## 2. Configuración del Proyecto

Sigue estos pasos para configurar el entorno de pruebas:

**Paso 1: Clonar el Repositorio**

```bash
git clone https://github.com/leideros/sofka_openweathermap.git
cd sofka_openweathermap
```

**Paso 2: Instalar Dependencias**

Ejecuta el siguiente comando en la raíz del proyecto para instalar todas las dependencias necesarias:

```bash
npm install
```

**Paso 3: Configurar la API Key**

Este proyecto requiere una clave (API Key) de OpenWeatherMap para funcionar.

1.  Obtén tu API Key gratuita desde [OpenWeatherMap](https://home.openweathermap.org/api_keys).
2.  Abre el archivo de configuración en `src/config/environment.ts`.
3.  Reemplaza el valor de la propiedad `API_KEY` con tu propia clave.

```typescript
// src/config/environment.ts
export const environment = {
  BASE_URL: 'https://api.openweathermap.org',
  API_KEY: 'TU_PROPIA_API_KEY_AQUI' // <-- Reemplaza este valor
};
```

## 3. Ejecución de las Pruebas

Una vez que el proyecto esté configurado, puedes ejecutar todas las pruebas de Cucumber con el siguiente comando:

```bash
npm test
```

Este comando ejecutará `cucumber-js`, que encontrará y correrá todos los escenarios definidos en los archivos `.feature` del directorio `features/`. Los resultados se mostrarán en la terminal.
