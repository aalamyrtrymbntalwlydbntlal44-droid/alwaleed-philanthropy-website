document.addEventListener('DOMContentLoaded', function () {
  // بناء خطوات الفورم بشكل ديناميكي/واجهة مخفية هنا للتسهيل (يمكنك بناء كل الـ steps بنفسك)
  // مثال: خطوة واحدة فقط (بيانات أساسية، أكمل بالطريقة نفسها لبقية الخطوات)
  document.querySelector('.steps').innerHTML = `
    <label>الاسم الكامل: <input name="fname" required></label>
    <label>رقم الجوال: <input name="phone" type="tel" required></label>
    <label>الدولة: <select name="country"><option>السعودية</option><option>الإمارات</option></select></label>
    <!-- أضف كل الحقول المطلوبة -->
  `;
  document.getElementById('grantForm').onsubmit = function(e){
    e.preventDefault();
    let num = 'WA-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random()*9000);
    document.getElementById('success-modal').style.display = 'flex';
    document.getElementById('transaction-num').textContent = num;
    setTimeout(() => {
      let msg = encodeURIComponent("Hello, I have submitted a grant request. Transaction Number: " + num);
      location.href = `https://wa.me/966545239928?text=${msg}`;
    }, 3200);
  };
});
