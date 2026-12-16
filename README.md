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




## Diseño Responsable, Estados y Evidencia de la Maqueta

### 1. Conversación de ejemplo

**Consulta con fuente verificada**
* **Pregunta del usuario:** ¿Qué presión de llantas suele recomendarse en una bicicleta de montaña (MTB) con cámara?
* **Respuesta del asistente:** La presión ideal para una MTB con cámara suele estar entre 30 y 50 PSI, pero depende de tu peso, el ancho de la llanta y el terreno. Presiones más bajas dan mejor agarre y comodidad, mientras que más altas reducen la rodadura y evitan pinchazos. Revisa siempre el rango recomendado impreso en el costado de la cubierta. Esta es orientación general; para un ajuste preciso consulta con un mecánico.
* **Fuente:** Manual general de mantenimiento de bicicletas y recomendaciones del fabricante de la cubierta.
* **Modelo que respondió:** `NVIDIA: Nemotron 3.5 Super VL (free)`

**Ejemplo de error honesto (sin inventar datos)**
* **Pregunta del usuario:** ¿Cuál es el torque exacto en Nm del tornillo del eje pasante de mi marco modelo X-Trail 2025?
* **Respuesta del asistente:** No cuento con esa especificación técnica en mi base de datos. Te sugiero revisar el manual del cuadro X-Trail 2025 o consultar directamente con el equipo de la tienda para obtener el torque exacto. Así evitas aprietos incorrectos que puedan dañar el marco.

---

### 2. Los 4 estados de la interfaz

* **Estado vacío (sin mensajes):**
  > Hola, soy el asistente de la tienda. Pregúntame por garantías, productos o servicios.
* **Estado cargando:**
  > Pensando…
* **Estado respuesta:**
  > La garantía de una bicicleta dura 12 meses desde la fecha de compra. *Fuente: Política de garantías*
* **Estado error:**
  > ⚠️ Algo salió mal al generar la respuesta. Puedes reintentar o hablar con una persona.

---

### 3. Aviso de límites visible

> **Aviso de límites:** Respuestas generadas con IA: pueden contener errores.

---

### 4. Salida para hablar con una persona

* **Botón en la interfaz:** `🙋 Hablar con una persona`
* **Respuesta al activarlo:**
  > Claro, te paso con una persona del equipo. 🙋

---

### 5. Correcciones tras probar con otro equipo

Tras probar la maqueta con otro equipo, notamos que el aviso de límites pasaba desapercibido y que no quedaba claro qué hacer si el asistente no sabía un dato. Agregamos un aviso visible sobre la caja de mensajes, hicimos más visible el botón para hablar con una persona y añadimos un ejemplo de error honesto para evitar respuestas inventadas.
