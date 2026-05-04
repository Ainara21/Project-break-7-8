(function () {
  const mountNode = document.getElementById("password-widget");

  if (!mountNode) {
    return;
  }

  mountNode.innerHTML = `
    <article class="password-card">
      <div class="password-badges">
        <span class="badge badge-orange">12 a 50 caracteres</span>
        <span class="badge badge-green">Mayúsculas, minúsculas, números y símbolos</span>
      </div>
      <form class="form-grid" data-password-form>
        <div class="field-stack">
          <label for="password-length">Longitud de la contraseña</label>
          <input
            class="neo-input"
            id="password-length"
            name="length"
            type="number"
            min="12"
            max="50"
            placeholder="Escribe aquí la longitud"
          />
        </div>
        <button class="action-button" type="submit">Generar</button>
      </form>
      <section class="password-output">
        <p class="password-value" data-password-value>Tu contraseña aparecerá aquí.</p>
        <p class="helper-text" data-password-feedback></p>
      </section>
    </article>
  `;

  const passwordForm = mountNode.querySelector("[data-password-form]");
  const passwordValue = mountNode.querySelector("[data-password-value]");
  const passwordFeedback = mountNode.querySelector("[data-password-feedback]");
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()-_=+";

  function pickRandomChar(chars) {
    return chars[Math.floor(Math.random() * chars.length)];
  }

  function shuffleText(text) {
    return text
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");
  }

  function generatePassword(length) {
    const safeLength = Math.min(50, Math.max(12, length));
    const requiredChars = [
      pickRandomChar(uppercaseChars),
      pickRandomChar(lowercaseChars),
      pickRandomChar(numberChars),
      pickRandomChar(symbolChars),
    ];

    const allChars = uppercaseChars + lowercaseChars + numberChars + symbolChars;

    while (requiredChars.length < safeLength) {
      requiredChars.push(pickRandomChar(allChars));
    }

    return shuffleText(requiredChars.join(""));
  }

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(passwordForm);
    const passwordLength = Number(formData.get("length"));
    const password = generatePassword(passwordLength);

    passwordValue.textContent = password;
    passwordFeedback.textContent = "Contraseña generada correctamente.";
  });
})();
