document.addEventListener('DOMContentLoaded', () => {
  const incrBtn = document.getElementById('incr');
  const decrBtn = document.getElementById('decr');
  const toggleBtn = document.getElementById('theme-toggle');

  // Получаем текущее значение --base-font-size из :root
  let currentFontSize = parseFloat(
    getComputedStyle(document.documentElement)
      .getPropertyValue('--base-font-size')
      .trim()
      .replace('px', '')
  );

  // Кнопка увеличения
  if (incrBtn) {
    incrBtn.addEventListener('click', () => {
      currentFontSize += 2; // шаг +2px
      document.documentElement.style.setProperty(
        '--base-font-size',
        currentFontSize + 'px'
      );
    });
  }

  // Кнопка уменьшения
  if (decrBtn) {
    decrBtn.addEventListener('click', () => {
      if (currentFontSize > 10) { // защита от слишком мелкого текста
        currentFontSize -= 2; // шаг -2px
        document.documentElement.style.setProperty(
          '--base-font-size',
          currentFontSize + 'px'
        );
      }
    });
  }

  // Переключатель темы (оставляем твой старый код)
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      toggleBtn.textContent = isDark ? 'bedtime' : 'sunny';
    });
  }
});