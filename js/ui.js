const UIManager = {
  elementos: {},

  inicializar: function () {
    this.elementos = {
      formulario: document.getElementById("formularioClima"),
      inputCiudad: document.getElementById("ciudad"),
      resultado: document.getElementById("resultadoClima"),
      spinner: document.getElementById("spinner"),
      alerta: document.getElementById("alerta"),
      historial: document.getElementById("historial"),
      btnUbicacion: document.getElementById("btnUbicacion"),
      btnExportar: document.getElementById("btnExportar"),
      toast: document.getElementById("toastFeedback"),
      toastMensaje: document.getElementById("toastMensaje"),
    };
  },

  mostrarCarga: function () {
    this.elementos.spinner.classList.remove("d-none");
    this.elementos.resultado.classList.add("d-none");
    this.ocultarAlerta();
  },

  ocultarCarga: function () {
    this.elementos.spinner.classList.add("d-none");
  },

  mostrarClima: function (datos) {
    const resultado = this.elementos.resultado;

    resultado.innerHTML = `
            <div class="row align-items-center fade-in">
                <div class="col-md-6">
                    <h4 id="ciudadNombre" class="mb-2">📍 ${datos.ciudad}, ${datos.pais}</h4>
                    <p id="temperatura" class="h2 mb-3">🌡️ ${datos.temperatura}°C</p>
                    <p id="estadoClima" class="lead text-capitalize">${datos.estado}</p>
                    <small class="text-muted">Mín: ${datos.temperaturaMin}°C / Máx: ${datos.temperaturaMax}°C</small>
                </div>
                <div class="col-md-6">
                    <div class="row text-center">
                        <div class="col-6">
                            <p>💨 Viento</p>
                            <p id="viento" class="h5">${datos.viento} km/h</p>
                        </div>
                        <div class="col-6">
                            <p>💧 Humedad</p>
                            <p id="humedad" class="h5">${datos.humedad}%</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

    resultado.classList.remove("d-none");
  },

  mostrarAlerta: function (mensaje, tipo = "danger") {
    const alerta = this.elementos.alerta;
    alerta.textContent = mensaje;
    alerta.className = `alert alert-${tipo} fade-in`;
    alerta.classList.remove("d-none");
  },

  ocultarAlerta: function () {
    this.elementos.alerta.classList.add("d-none");
  },

  mostrarToast: function (mensaje, tipo = "success") {
    const toast = this.elementos.toast;
    const toastBody = this.elementos.toastMensaje;

    toast.classList.remove("bg-success", "bg-danger", "bg-warning", "bg-info");
    toast.classList.add("bg-" + tipo);
    toastBody.textContent = mensaje;

    const bootstrapToast = new bootstrap.Toast(toast);
    bootstrapToast.show();
  },

  mostrarHistorial: function (historial) {
    const container = this.elementos.historial;

    if (historial.length === 0) {
      container.innerHTML =
        '<p class="text-muted">No hay búsquedas recientes</p>';
      return;
    }

    container.innerHTML = historial
      .map(
        (ciudad) => `
            <button class="list-group-item list-group-item-action recent-item" data-ciudad="${ciudad}">
                📍 ${ciudad}
            </button>
        `
      )
      .join("");
  },

  validarCiudad: function (ciudad) {
    if (ciudad.trim() === "") {
      this.elementos.inputCiudad.classList.add("is-invalid");
      this.mostrarToast("⚠️ Debes escribir una ciudad", "warning");
      return false;
    }

    this.elementos.inputCiudad.classList.remove("is-invalid");
    return true;
  },
};
