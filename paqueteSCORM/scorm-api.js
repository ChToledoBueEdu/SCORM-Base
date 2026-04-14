// ===============================
// Helpers SCORM
// ===============================
function getAPIHandle() {
    if (typeof API !== "undefined" && API !== null) return API;
    if (window.parent && window.parent.API) return window.parent.API;
    if (window.top && window.top.API) return window.top.API;
    return null;
}

function doLMSInitialize() {
    var api = getAPIHandle();
    if (!api) return "false";
    return api.LMSInitialize("");
}

function doLMSFinish() {
    var api = getAPIHandle();
    if (!api) return "false";
    return api.LMSFinish("");
}

function doLMSGetValue(name) {
    var api = getAPIHandle();
    if (!api) return "";
    return api.LMSGetValue(name);
}

function doLMSSetValue(name, value) {
    var api = getAPIHandle();
    if (!api) return "false";
    return api.LMSSetValue(name, value);
}

function doLMSCommit() {
    var api = getAPIHandle();
    if (!api) return "false";
    return api.LMSCommit("");
}

// ===============================
// Estado interno
// ===============================
var scormReady = false;

// ===============================
// Inicialización SCORM (OBLIGATORIA)
// ===============================
window.addEventListener("load", function () {

    // 1️⃣ Inicializar sesión SCORM
    doLMSInitialize();
    scormReady = true;

    // 2️⃣ Estado inicial requerido por Moodle
    var status = doLMSGetValue("cmi.core.lesson_status");
    if (!status || status === "not attempted") {
        doLMSSetValue("cmi.core.lesson_status", "incomplete");
    }

    // 3️⃣ Restaurar progreso guardado
    var saved = doLMSGetValue("cmi.suspend_data");
    if (saved) {
        try {
            var progress = JSON.parse(saved);
            var iframe = document.getElementById("appFrame");
            iframe.contentWindow.postMessage(
                { type: 'restore', value: progress }, "*"
            );
        } catch (e) {
            console.error("No se pudo parsear suspend_data", e);
        }
    }

    doLMSCommit();
});

// ===============================
// Escuchar mensajes desde app
// ===============================
window.addEventListener("message", function (event) {

    if (!scormReady) return;
    if (!event.data) return;

    if (event.data.type === 'progress' || event.data.type === 'score') {

        var progress = event.data.value || {};

        // ===============================
        // SCORE (completo, como eXe)
        // ===============================
        doLMSSetValue("cmi.core.score.min", "0");
        doLMSSetValue("cmi.core.score.max", "100");

        if (typeof progress.score === "number") {
            doLMSSetValue("cmi.core.score.raw", progress.score);
        }

        // ===============================
        // Ubicación / tracking liviano
        // ===============================
        if (typeof progress.stepIndex === "number") {
            doLMSSetValue(
                "cmi.core.lesson_location",
                String(progress.stepIndex)
            );
        }

        // ===============================
        // suspend_data (estado completo)
        // ===============================
        try {
            doLMSSetValue(
                "cmi.suspend_data",
                JSON.stringify(progress)
            );
        } catch (e) {
            console.error("Error serializando suspend_data", e);
        }

        // ===============================
        // Lógica de completado
        // ===============================
        var isCompleted = false;

        if (Array.isArray(progress.completed)) {
            // Modo libre
            var total = progress.totalActivities || 0;
            if (progress.completed.length === total && total > 0) {
                isCompleted = true;
            }
        } else if (typeof progress.stepIndex === 'number') {
            // Modo lineal
            if (progress.stepIndex >= (progress.totalActivities - 1)) {
                isCompleted = true;
            }
        }

        doLMSSetValue(
            "cmi.core.lesson_status",
            isCompleted ? "completed" : "incomplete"
        );

        doLMSCommit();
    }
});

// ===============================
// Cierre correcto de sesión SCORM
// ===============================
window.addEventListener("beforeunload", function () {
    if (!scormReady) return;
    doLMSCommit();
    doLMSFinish();
});