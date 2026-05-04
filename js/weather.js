(function () {
  const mountNode = document.getElementById("weather-widget");
  const WEATHER_API_KEY = "7bd1144202fd4f1681924008260405";

  if (!mountNode) {
    return;
  }

  mountNode.innerHTML = `
    <article class="weather-card">
      <p class="helper-text" data-weather-status>
        Cargando información meteorológica...
      </p>

      <section class="weather-main" hidden data-weather-content>
        <div>
          <div class="weather-header">
            <div>
              <p class="eyebrow">Ahora mismo</p>
              <h2 data-weather-location>Sin ubicación</h2>
              <p class="weather-inline" data-weather-condition></p>
            </div>
            <div class="weather-icon-wrap">
              <img class="weather-icon" data-weather-icon alt="Icono del tiempo" />
              <p class="weather-temp" data-weather-temp></p>
            </div>
          </div>

          <div class="weather-stats">
            <article class="weather-stat">
              <span>Precipitaciones</span>
              <strong data-weather-rain>--</strong>
            </article>
            <article class="weather-stat">
              <span>Humedad</span>
              <strong data-weather-humidity>--</strong>
            </article>
            <article class="weather-stat">
              <span>Viento</span>
              <strong data-weather-wind>--</strong>
            </article>
          </div>
        </div>

        <div>
          <p class="eyebrow">Previsión por horas</p>
          <div class="forecast-list" data-weather-forecast></div>
        </div>
      </section>
    </article>
  `;

  const statusNode = mountNode.querySelector("[data-weather-status]");
  const contentNode = mountNode.querySelector("[data-weather-content]");
  const locationNode = mountNode.querySelector("[data-weather-location]");
  const conditionNode = mountNode.querySelector("[data-weather-condition]");
  const iconNode = mountNode.querySelector("[data-weather-icon]");
  const tempNode = mountNode.querySelector("[data-weather-temp]");
  const rainNode = mountNode.querySelector("[data-weather-rain]");
  const humidityNode = mountNode.querySelector("[data-weather-humidity]");
  const windNode = mountNode.querySelector("[data-weather-wind]");
  const forecastNode = mountNode.querySelector("[data-weather-forecast]");

  function setStatus(message, isError) {
    statusNode.textContent = message;
    statusNode.classList.toggle("status-error", Boolean(isError));
  }

  function formatHour(hourText) {
    return hourText.split(" ")[1].slice(0, 5);
  }

  function getCurrentPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Tu navegador no permite acceder a la geolocalización."));
        return;
      }

      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
      });
    });
  }

  function renderWeather(data) {
    const { location, current, forecast } = data;
    const currentHour = new Date().getHours();
    const dayForecast = forecast.forecastday[0].hour
      .filter((hour) => Number(hour.time.split(" ")[1].slice(0, 2)) >= currentHour)
      .slice(0, 6);

    locationNode.textContent = `${location.name}, ${location.country}`;
    conditionNode.textContent = current.condition.text;
    iconNode.src = `https:${current.condition.icon}`;
    iconNode.alt = current.condition.text;
    tempNode.textContent = `${Math.round(current.temp_c)} ºC`;
    rainNode.textContent = `${current.precip_mm} mm`;
    humidityNode.textContent = `${current.humidity}%`;
    windNode.textContent = `${current.wind_kph} km/h`;

    forecastNode.innerHTML = dayForecast
      .map(
        (hour) => `
          <article class="forecast-item">
            <span class="forecast-time">${formatHour(hour.time)}</span>
            <img src="https:${hour.condition.icon}" alt="${hour.condition.text}" />
            <strong class="forecast-temp">${Math.round(hour.temp_c)} ºC</strong>
          </article>
        `
      )
      .join("");

    contentNode.hidden = false;
    setStatus("Información meteorológica cargada correctamente.");
  }

  async function fetchWeather() {
    if (!WEATHER_API_KEY) {
      contentNode.hidden = true;
      setStatus("Añade tu API key de WeatherAPI en js/weather.js para activar este módulo.", true);
      return;
    }

    setStatus("Consultando el tiempo actual y la previsión por horas...");

    try {
      const position = await getCurrentPosition();
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${latitude},${longitude}&days=1&aqi=no&alerts=no`
      );

      if (!response.ok) {
        throw new Error("No se ha podido obtener la información del tiempo.");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error.message);
      }

      renderWeather(data);
    } catch (error) {
      contentNode.hidden = true;
      setStatus(error.message || "Ha ocurrido un error al consultar el tiempo.", true);
    }
  }

  fetchWeather();
})();
