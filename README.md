# 🎨 Frontend - Sistema Full Stack de Analítica Predictiva para la Deserción Estudiantil

## 📌 Descripción del Proyecto

Este frontend forma parte del desarrollo de un **Sistema Full Stack de analítica predictiva**, orientado a la identificación temprana del riesgo de deserción estudiantil en instituciones de educación superior.

La aplicación web permite a los usuarios interactuar con el sistema mediante una interfaz intuitiva, facilitando la visualización de datos, la carga de información académica y la interpretación de resultados predictivos generados por modelos de Machine Learning.

---

## 🎯 Objetivo del Frontend

Desarrollar una interfaz web moderna, interactiva y responsiva que permita a los usuarios visualizar, gestionar y analizar datos académicos, así como interpretar los resultados predictivos relacionados con la deserción estudiantil.

---

## 🏗️ Arquitectura del Sistema

El frontend sigue una arquitectura desacoplada, consumiendo servicios REST expuestos por el backend.

### 🔹 Componentes principales:

* **Aplicación Web**
  - Framework: Nuxt.js (basado en Vue 3)
  - Renderizado híbrido (SSR/SPA)
  - Navegación mediante Vue Router

* **Consumo de API**
  - Cliente HTTP: Axios
  - Comunicación con backend mediante endpoints REST

* **Procesamiento de Datos**
  - Uso de PapaParse para lectura de archivos CSV
  - Preparación de datos para análisis

* **UI Framework**
  - Quasar UI (integrado con Nuxt)
  - Componentes modernos y responsivos

---

## 🛠️ Tecnologías Utilizadas

* Nuxt.js ^4.4.2
* Vue.js ^3.5.30
* Vue Router
* Axios
* PapaParse
* Quasar UI
* Node.js

---

## 📦 Requisitos del Proyecto

### 🔹 Dependencias principales

```json
{
  "dependencies": {
    "axios": "^1.13.6",
    "nuxt": "^4.4.2",
    "papaparse": "^5.5.3",
    "vue": "^3.5.30",
    "vue-router": "^5.0.3"
  },
  "devDependencies": {
    "@types/node": "^25.5.0",
    "nuxt-quasar-ui": "^3.0.1"
  }
}