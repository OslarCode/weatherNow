const WeatherService = {
  obtenerClimaPorCiudad: async function (ciudad) {
    const url = `${CONFIG.API_BASE_URL}?q=${encodeURIComponent(ciudad)}&appid=${
      CONFIG.API_KEY
    }&units=${CONFIG.UNITS}&lang=${CONFIG.LANGUAGE}`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      if (respuesta.status === 404) {
        throw new Error("Ciudad no encontrada");
      } else if (respuesta.status === 401) {
        throw new Error("API key inválida");
      } else {
        throw new Error(
          `Error al conectar con la API (código: ${respuesta.status})`
        );
      }
    }

    const datos = await respuesta.json();
    return this._formatearDatosClima(datos);
  },

  obtenerClimaPorCoordenadas: async function (latitud, longitud) {
    const url = `${CONFIG.API_BASE_URL}?lat=${latitud}&lon=${longitud}&appid=${CONFIG.API_KEY}&units=${CONFIG.UNITS}&lang=${CONFIG.LANGUAGE}`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener el clima para tu ubicación");
    }

    const datos = await respuesta.json();
    return this._formatearDatosClima(datos);
  },

  _formatearDatosClima: function (datos) {
    return {
      ciudad: datos.name,
      temperatura: Math.round(datos.main.temp),
      temperaturaMin: Math.round(datos.main.temp_min),
      temperaturaMax: Math.round(datos.main.temp_max),
      humedad: datos.main.humidity,
      viento: datos.wind.speed,
      estado: datos.weather[0].description,
      icono: datos.weather[0].icon,
      pais: datos.sys.country,
    };
  },
};
