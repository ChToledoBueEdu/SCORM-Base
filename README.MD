# Creación de paquete SCORM para aplicaciones embebidas

## Contenido del repo

### /paqueteSCORM
Paquete genérico a comprimir en zip para agregar al contenido del LMS.
* **imsmanifest.xml**  
    Requerido para crear el paquete.
* **index.html**  
    Página dónde se incrusta la app que contiene la actividad.
* **scorm-api.js**  
    Conexión con el LMS para enviar y obtener el estado y el progreso de la actividad.

### /servicioJS
Ejemplos de trackeo de progreso dentro de la app, obtención y envío de estado al LMS, todo en Vanilla JS.
* **scoreScorm.js**  
    Para enviar y obtener el progreso dentro la app a embeber.
* **scormCompleted.js**  
    Para envío se señal simple de actividad completada.
* **stepStatus.js**  
    Para trackear el progreso dentro de la app a embeber.


### /servicioAngular
Ejemplos de trackeo de progreso dentro de la app, obtención y envío de estado al LMS, para Angular (v18+) en TS.
* **scorm.service.ts**  
    Para enviar y obtener el progreso dentro la app a embeber.
* **step.service.ts**  
    Para trackear el progreso dentro de la app a embeber.

### /implementacioReact
Ejemplo de implementación con React.
* **activity.js**  
    Implementación utilizando */servicioJS*


## Implementación del paquete - Ejemplo en Moodle
Configuraciones importantes al momento de agregar el paquete.
* Apariencia
    * Sujeto a los estilos institucionales, recomendada: "Abrir OA en nueva ventana".
    * Restantes: según conveniencia.
* Calificación
    * Método de calificación: OA.
* Finalización de la actividad
    * Se requiere estado: Pasado y Finalizado.

Restantes configuraciones del paquete a conveniencia.