class WeatherApp {
  constructor() {
    this.intervaloAutoRefresco = null;
    this.ciudadActual = null;
    this.inicializar();
  }

  inicializar() {
    UIManager.inicializar();
    this.configurarEventos();
    this.cargarHistorial();
  }

  configurarEventos() {
    UIManager.elementos.formulario.addEventListener("submit", (e) => {
      e.preventDefault();
      this.buscarPorCiudad();
    });

    UIManager.elementos.btnUbicacion.addEventListener("click", () => {
      this.buscarPorUbicacion();
    });

    UIManager.elementos.btnExportar.addEventListener("click", () => {
      this.exportarHistorial();
    });

    UIManager.elementos.historial.addEventListener("click", (e) => {
      if (e.target.classList.contains("recent-item")) {
        const ciudad = e.target.dataset.ciudad;
        UIManager.elementos.inputCiudad.value = ciudad;
        this.buscarPorCiudad(ciudad);
      }
    });
  }

  async buscarPorCiudad(ciudad = null) {
    const ciudadBuscada =
      ciudad || UIManager.elementos.inputCiudad.value.trim();

    if (!UIManager.validarCiudad(ciudadBuscada)) return;

    try {
      UIManager.mostrarCarga();

      const datosClima = await WeatherService.obtenerClimaPorCiudad(
        ciudadBuscada
      );

      UIManager.mostrarClima(datosClima);
      this.guardarEnHistorial(datosClima.ciudad);
      this.configurarAutoRefresco(datosClima.ciudad);

      UIManager.mostrarToast("✅ Clima cargado correctamente", "success");
    } catch (error) {
      UIManager.mostrarToast(`❌ ${error.message}`, "danger");
    } finally {
      UIManager.ocultarCarga();
    }
  }

  async buscarPorUbicacion() {
    if (!navigator.geolocation) {
      UIManager.mostrarToast("🌐 Geolocalización no soportada", "warning");
      return;
    }

    UIManager.mostrarToast("📡 Detectando ubicación...", "info");

    navigator.geolocation.getCurrentPosition(
      async (posicion) => {
        try {
          UIManager.mostrarCarga();

          const { latitude: lat, longitude: lon } = posicion.coords;
          const datosClima = await WeatherService.obtenerClimaPorCoordenadas(
            lat,
            lon
          );

          UIManager.mostrarClima(datosClima);
          UIManager.elementos.inputCiudad.value = datosClima.ciudad;
          this.guardarEnHistorial(datosClima.ciudad);
          this.configurarAutoRefresco(datosClima.ciudad);

          UIManager.mostrarToast("✅ Clima de tu ubicación actual", "success");
        } catch (error) {
          UIManager.mostrarToast(`❌ ${error.message}`, "danger");
        } finally {
          UIManager.ocultarCarga();
        }
      },
      (error) => {
        let mensaje = "❌ Error al obtener la ubicación";
        if (error.code === error.PERMISSION_DENIED) {
          mensaje = "❌ Permiso de ubicación denegado";
        }
        UIManager.mostrarToast(mensaje, "danger");
      }
    );
  }

  guardarEnHistorial(ciudad) {
    const historial = StorageManager.guardarBusqueda(ciudad);
    UIManager.mostrarHistorial(historial);
  }

  cargarHistorial() {
    const historial = StorageManager.obtenerHistorial();
    UIManager.mostrarHistorial(historial);
  }

  exportarHistorial() {
    try {
      const blob = StorageManager.exportarHistorial();
      const url = URL.createObjectURL(blob);

      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = `historial_clima_${
        new Date().toISOString().split("T")[0]
      }.json`;
      document.body.appendChild(enlace);
      enlace.click();
      document.body.removeChild(enlace);

      URL.revokeObjectURL(url);
      UIManager.mostrarToast("📦 Historial exportado correctamente", "success");
    } catch (error) {
      UIManager.mostrarToast(`ℹ️ ${error.message}`, "warning");
    }
  }

  configurarAutoRefresco(ciudad) {
    if (this.intervaloAutoRefresco) {
      clearInterval(this.intervaloAutoRefresco);
    }

    this.ciudadActual = ciudad;
    this.intervaloAutoRefresco = setInterval(() => {
      if (this.ciudadActual) {
        this.buscarPorCiudad(this.ciudadActual);
        UIManager.mostrarToast("🔄 Actualizando clima...", "info");
      }
    }, CONFIG.AUTO_REFRESH_INTERVAL);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new WeatherApp();
});
