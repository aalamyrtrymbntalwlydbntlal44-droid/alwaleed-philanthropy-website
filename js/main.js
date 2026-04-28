// عدادات الأرقام
window.addEventListener('DOMContentLoaded', () => {
  const counts = [13250, 118, 22];
  [1,2,3].forEach((i, idx) => animateCounter(`counter${i}`, counts[idx]));
});
function animateCounter(id, target) {
  let el = document.getElementById(id);
  let val = 0, step = Math.ceil(target / 100);
  let handle = setInterval(() => {
    val += step;
    if (val >= target) { val = target; clearInterval(handle);}
    el.textContent = val;
  }, 30);
}
// تبديل اللغة (يحتاج تكملة الانجليزية)
document.getElementById('lang-switcher')?.addEventListener('change', function() {
  if (this.value === "en") location.href = "?lang=en";
  else location.href = "?lang=ar";
});
