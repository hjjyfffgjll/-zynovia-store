(() => {
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#090711'); tg.setBackgroundColor('#090711'); } catch (_) {}
    const user = tg.initDataUnsafe?.user;
    if (user) {
      const name = [user.first_name, user.last_name].filter(Boolean).join(' ');
      if (name) document.getElementById('user-name').textContent = name;
    }
  }

  const toast = document.getElementById('toast');
  let timer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2800);
    if (tg?.HapticFeedback) tg.HapticFeedback.impactOccurred('light');
  }

  document.querySelectorAll('[data-amount]').forEach(button => {
    button.addEventListener('click', () => {
      const amount = Number(button.dataset.amount);
      notify(`${amount.toLocaleString('fa-IR')} استارز انتخاب شد؛ این نسخه فقط نمایشی است.`);
    });
  });
  document.getElementById('orders').addEventListener('click', () => notify('هنوز سفارشی در نسخه نمایشی ثبت نشده است.'));
  document.getElementById('support').addEventListener('click', () => notify('بخش پشتیبانی در نسخه بعدی متصل می‌شود.'));
})();
