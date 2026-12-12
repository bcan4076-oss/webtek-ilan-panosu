// form.js: Başvuru formunu sayfa yenilenmeden "gönderir".
const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

form.addEventListener("submit", (e) => {
  e.preventDefault();               // sayfa yenilenmesin
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();                     // alanları temizle
});