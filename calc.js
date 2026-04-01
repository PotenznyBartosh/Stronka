document.addEventListener('DOMContentLoaded', () => {
  const damageInput = document.querySelector('.damage-input-field');
  const armorInput = document.querySelector('.armor-input-field');
  const resultSpan = document.querySelector('.result-value');

  function parseNumber(value) {
    const num = Number(value);
    return Number.isFinite(num) ? num : 0;
  }

  // Terraria: finalDamage = max(1, damage - floor(defense / 2))
  function calculateFinalDamage(rawDamage, defense) {
    const reduced = rawDamage - Math.floor(defense / 2);
    return Math.max(1, reduced);
  }

  function updateResult() {
    if (!damageInput || !armorInput || !resultSpan) return;

    const rawDamage = parseNumber(damageInput.value);
    const defense = parseNumber(armorInput.value);

    const dmg = Math.max(0, rawDamage);
    const def = Math.max(0, defense);

    const finalDamage = calculateFinalDamage(dmg, def);
    resultSpan.textContent = finalDamage.toString();
  }

  if (damageInput) {
    damageInput.addEventListener('input', updateResult);
  }
  if (armorInput) {
    armorInput.addEventListener('input', updateResult);
  }

  updateResult();
});