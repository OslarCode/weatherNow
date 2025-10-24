# 🌤️ WeatherNow - Aplicación del Clima en Tiempo Real

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap)](https://getbootstrap.com/)
[![API](https://img.shields.io/badge/API-OpenWeatherMap-1E6B94?logo=openweathermap)](https://openweathermap.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Una aplicación web moderna y responsive para consultar el clima actual de cualquier ciudad del mundo, desarrollada con JavaScript asíncrono y mejores prácticas de desarrollo web.

## ✨ Características

### 🌟 Funcionalidades Principales

- **🔍 Búsqueda por Ciudad**: Consulta el clima de cualquier ciudad del mundo
- **📍 Geolocalización**: Detección automática de tu ubicación actual
- **🔄 Auto-Refresco**: Actualización automática cada 5 minutos
- **📱 Diseño Responsive**: Adaptable a todos los dispositivos
- **🎨 Interfaz Moderna**: UI limpia y atractiva con Bootstrap 5

### 💾 Gestión de Datos

- **📚 Historial Local**: Almacenamiento de búsquedas recientes
- **📥 Exportación JSON**: Descarga del historial en formato JSON
- **⚡ Caché Inteligente**: Optimización de peticiones a la API

### 🛡️ Experiencia de Usuario

- **🌀 Spinner de Carga**: Feedback visual durante las búsquedas
- **✅ Validaciones**: Control de entradas y manejo de errores
- **🔔 Notificaciones**: Toast messages para feedback inmediato
- **🎯 Navegación Intuitiva**: Interfaz fácil de usar

## 🚀 Demo en Vivo

[🔗 Ver Demo](https://tu-usuario.github.io/weathernow/)

_Nota: Necesitarás agregar tu propia API Key de OpenWeatherMap_

## 📦 Instalación

### Prerrequisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- API Key gratuita de [OpenWeatherMap](https://openweathermap.org/api)

### Pasos de Instalación

1. **Clonar el repositorio**

```bash
git clone https://github.com/tu-usuario/weathernow.git
cd weathernow
```

2. **Configurar la API Key**
   - Regístrate en [OpenWeatherMap](https://openweathermap.org/api)
   - Obtén tu API Key gratuita
   - Edita el archivo `js/config.js`:

```javascript
const CONFIG = {
  API_KEY: "TU_API_KEY_AQUI", // ← Reemplaza con tu API Key
  // ... resto de configuración
};
```

3. **Ejecutar la aplicación**
   - Abre `index.html` en tu navegador
   - O sirve los archivos con un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
npx http-server
```

## 🛠️ Tecnologías Utilizadas

### Frontend

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **Bootstrap 5.3** - Framework CSS
- **JavaScript ES6+** - Lógica de aplicación

### APIs y Servicios

- **OpenWeatherMap API** - Datos meteorológicos
- **Geolocation API** - Ubicación del usuario
- **LocalStorage API** - Almacenamiento local

### Características JavaScript

- **Async/Await** - Programación asíncrona
- **Fetch API** - Peticiones HTTP
- **Modules** - Arquitectura modular
- **ES6 Classes** - Programación orientada a objetos

## 📁 Estructura del Proyecto

```
weathernow/
├── index.html                 # Página principal
├── css/
│   └── styles.css            # Estilos personalizados
├── js/
│   ├── app.js               # Lógica principal de la aplicación
│   ├── weather-api.js       # Servicios de API del clima
│   ├── storage.js           # Gestión de localStorage
│   ├── ui.js                # Manipulación del DOM
│   └── config.js            # Configuración de la aplicación
└── README.md
```

## 🎯 Uso de la Aplicación

### Búsqueda Básica por Ciudad

1. Escribe el nombre de una ciudad en el campo de búsqueda
2. Haz clic en "Buscar" o presiona Enter
3. Visualiza los datos del clima en tiempo real

### Geolocalización

1. Haz clic en "📍 Detectar mi ubicación"
2. Permite el acceso a tu ubicación
3. La aplicación mostrará el clima de tu zona actual

### Gestión del Historial

- Las búsquedas se guardan automáticamente
- Haz clic en cualquier ciudad del historial para re-buscar
- Exporta el historial completo con "📥 Exportar JSON"

### Características de los Datos

- 🌡️ Temperatura actual (ºC)
- 💨 Velocidad del viento (km/h)
- 💧 Humedad relativa (%)
- 🌥️ Descripción del estado climático
- 📊 Temperaturas mínima y máxima

## 🔧 Configuración Avanzada

### Personalización

Puedes modificar la configuración en `js/config.js`:

```javascript
const CONFIG = {
  API_KEY: "tu_api_key",
  API_BASE_URL: "https://api.openweathermap.org/data/2.5/weather",
  UNITS: "metric", // 'metric' (ºC) o 'imperial' (ºF)
  LANGUAGE: "es", // Código de idioma para respuestas
  AUTO_REFRESH_INTERVAL: 300000, // 5 minutos en milisegundos
  MAX_HISTORY_ITEMS: 5, // Máximo de búsquedas en historial
};
```

### Variables de Entorno (Opcional)

Para desarrollo avanzado, puedes usar variables de entorno:

```javascript
// config.js
const CONFIG = {
  API_KEY: process.env.OPENWEATHER_API_KEY || "tu_api_key_por_defecto",
  // ... resto de configuración
};
```

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Para contribuir:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Guía de Desarrollo

- Sigue el estilo de código existente
- Añade comentarios para código complejo
- Actualiza la documentación cuando sea necesario
- Prueba tus cambios en múltiples navegadores

## 🐛 Reportar Errores

Si encuentras algún error, por favor:

1. Revisa los [issues existentes](https://github.com/tu-usuario/weathernow/issues)
2. Crea un nuevo issue con:
   - Descripción detallada del problema
   - Pasos para reproducirlo
   - Capturas de pantalla (si aplica)
   - Información de tu navegador y SO

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [OpenWeatherMap](https://openweathermap.org/) por su API gratuita
- [Bootstrap](https://getbootstrap.com/) por el framework CSS
- [Font Awesome](https://fontawesome.com/) por los íconos (si se usan)

## 📞 Soporte

Si necesitas ayuda con la aplicación:

- 📧 Email: soporte@tu-dominio.com
- 💬 Issues: [GitHub Issues](https://github.com/tu-usuario/weathernow/issues)

## 🔄 Changelog

### v1.0.0 (2025-10-24)

- ✅ Versión inicial estable
- ✅ Todas las funcionalidades básicas implementadas
- ✅ Documentación completa

---

**Desarrollado con ❤️ por [OslarCode](https://github.com/OslarCode)**

_¿Te gusta el proyecto? ¡Dale una ⭐ en GitHub!_
