const StorageManager = {
  guardarBusqueda: function (ciudad) {
    let historial = this.obtenerHistorial();

    historial = historial.filter(
      (item) => item.toLowerCase() !== ciudad.toLowerCase()
    );
    historial.unshift(ciudad);

    if (historial.length > 5) {
      historial = historial.slice(0, 5);
    }

    localStorage.setItem("weatherHistory", JSON.stringify(historial));
    return historial;
  },

  obtenerHistorial: function () {
    return JSON.parse(localStorage.getItem("weatherHistory")) || [];
  },

  exportarHistorial: function () {
    const historial = this.obtenerHistorial();
    if (historial.length === 0) {
      throw new Error("No hay datos para exportar");
    }

    const blob = new Blob([JSON.stringify(historial, null, 2)], {
      type: "application/json",
    });
    return blob;
  },

  limpiarHistorial: function () {
    localStorage.removeItem("weatherHistory");
  },
};
