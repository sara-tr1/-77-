// تحديد أزرار التصفية وبطاقات الأماكن من DOM.
const filters = document.querySelectorAll(".filter");
const places = document.querySelectorAll(".place");

// عند النقر على فلتر، نعرض البطاقات المطابقة فقط.
filters.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filters.forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    places.forEach(place => {
      place.hidden = category !== "all" && place.dataset.category !== category;
    });
  });
});

// صفحة التواصل: تعبئة الموضوع حسب الرابط والتحقق من النموذج.
const form = document.getElementById("contactForm");
if (form) {
  const subject = document.getElementById("subject");
  const topic = new URLSearchParams(location.search).get("topic");
  if (Array.from(subject.options).some(option => option.value === topic)) {
    subject.value = topic;
  }

  form.addEventListener("submit", event => {
    event.preventDefault(); // منع الإرسال الفعلي.
    if (!form.checkValidity()) {
      form.reportValidity(); // عرض تنبيهات الحقول المطلوبة.
      return;
    }
    document.getElementById("result").textContent =
      "تم التحقق من الاستفسار بنجاح. هذا نموذج تجريبي ولم يتم إرسال البيانات.";
  });
}
