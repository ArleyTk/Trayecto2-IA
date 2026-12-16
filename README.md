# Trayecto 2 — IA: Asistente de Tienda de Bicicletas

Este repositorio reúne los avances, documentos de análisis y evidencias del proyecto del **Asistente de la tienda de bicicletas** a lo largo de las tres semanas del trayecto de Inteligencia Artificial, incluyendo la maqueta inicial, la toma de decisiones responsables, la selección de modelos gratuitos en OpenRouter y la integración con Lovable.

## Proyecto en Lovable y evidencia principal

* **Aplicación en Lovable**: [https://pedal-pal-question-compass.lovable.app/](https://pedal-pal-question-compass.lovable.app/)
* **Maquetación desplegada**: [https://arleytk.github.io/Trayecto2-IA/Semana1/index.html](https://arleytk.github.io/Trayecto2-IA/Semana1/index.html)
* **Documento de evidencia (`Seleccion e Integracion de Modelos.pdf`)**: Ubicado en la raíz del repositorio; reúne los tres modelos `:free` evaluados, las preguntas de prueba, la matriz de comparación con pesos y puntajes, la elección del modelo, el prompt utilizado, el registro de la prueba de conexión y el **enlace a Lovable**.

## Estructura del repositorio

```
Trayecto2-IA-main/
├── README.md
├── Seleccion e Integracion de Modelos.pdf
├── Semana1/
│   ├── index.html
│   └── style.css
├── Semana2/
│   └── Tres situaciones, tres decisiones.pdf
└── Semana3/
    ├── index.js
    └── matriz-seleccion-proveedor.docx
```

## Contenido por semana

### Semana 1 — Maqueta de la interfaz

* **`Semana1/index.html`**: Estructura base de la interfaz web del **Asistente de la tienda de bicicletas** (formulario de consulta, área de conversación, avisos visibles de límites de la IA y opción para hablar con una persona).

* **`Semana1/style.css`**: Estilos visuales de la maqueta de la interfaz.

### Semana 2 — Uso responsable y toma de decisiones

* **`Semana2/Tres situaciones, tres decisiones.pdf`**: Documento con el análisis de escenarios y criterios de uso responsable de IA aplicados al proyecto.

### Semana 3 — Selección de modelos, matriz e integración

* **`Semana3/index.js`**: Script/lógica de apoyo desarrollada en la tercera semana del trayecto.

* **`Semana3/matriz-seleccion-proveedor.docx`**: Matriz de comparación y evaluación de modelos/proveedores para el asistente.

* **Evidencia de integración y enlace a Lovable**: Documentada en `Seleccion e Integracion de Modelos.pdf` (en la raíz del repositorio), donde se incluyen el análisis comparativo, el prompt, la prueba de conexión y el enlace a Lovable.

## Configuración e integración con OpenRouter y Lovable

1. **Modelo gratuito seleccionado**: `flint latest (:free)` (variante gratuita con costo de entrada y salida de `$0` por token, elegida por su estabilidad frente a otros modelos `:free` probados).

2. **Clave de API (`OPENROUTER_API_KEY`)**: Se configura exclusivamente en el espacio seguro de secretos / variables de entorno del backend o de Lovable (nunca en el frontend, el código público, el repositorio ni el chat).

3. **Pruebas y documentación**: Las respuestas, tiempos de observación, límites de uso o errores de tasa/disponibilidad se registran en el documento de evidencia (`Seleccion e Integracion de Modelos.pdf`) junto con el enlace del proyecto en Lovable.
