(function () {
  const mountNode = document.getElementById("clock-widget");

  if (!mountNode) {
    return;
  }

  mountNode.innerHTML = `
    <article class="clock-card">
      <div class="clock-badges">
        <span class="badge badge-pink">24 horas</span>
        <span class="badge badge-green">Actualización en vivo</span>
      </div>
      <p class="clock-time" data-clock-time>00:00:00</p>
      <p class="clock-date" data-clock-date>00/00/0000</p>
      <p class="clock-message" data-clock-message></p>
    </article>
  `;

  const timeNode = mountNode.querySelector("[data-clock-time]");
  const dateNode = mountNode.querySelector("[data-clock-date]");
  const messageNode = mountNode.querySelector("[data-clock-message]");

  function padNumber(value) {
    return String(value).padStart(2, "0");
  }

  function getMessageByHour(hour) {
    if (hour >= 0 && hour <= 7) {
      return "Es hora de descansar. Apaga y sigue mañana.";
    }

    if (hour <= 12) {
      return "Buenos días, desayuna fuerte y a darle al código.";
    }

    if (hour <= 14) {
      return "Echa un rato más, pero no olvides comer.";
    }

    if (hour <= 16) {
      return "Espero que hayas comido. Vamos con calma, pero seguimos.";
    }

    if (hour <= 18) {
      return "Buenas tardes, queda el último empujón del día.";
    }

    if (hour <= 22) {
      return "Esto ya suena a horas extra. Intenta no alargar demasiado.";
    }

    return "Buenas noches, es momento de ir cerrando y descansar.";
  }

  function renderClock() {
    const now = new Date();
    const hours = padNumber(now.getHours());
    const minutes = padNumber(now.getMinutes());
    const seconds = padNumber(now.getSeconds());
    const day = padNumber(now.getDate());
    const month = padNumber(now.getMonth() + 1);
    const year = now.getFullYear();

    timeNode.textContent = `${hours}:${minutes}:${seconds}`;
    dateNode.textContent = `${day}/${month}/${year}`;
    messageNode.textContent = getMessageByHour(now.getHours());
  }

  renderClock();
  setInterval(renderClock, 1000);
})();
