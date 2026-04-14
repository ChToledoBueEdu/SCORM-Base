// Envío del estado vía SCORM
// SÓLO PARA ESTADO DE ACTIVIDAD COMPLETO
function sendStatus() {
    window.parent.postMessage({
        type: 'progress',
        value: { completed: true }
    }, '*');    
}

export { sendStatus }