// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim";                 // YENİ: localStorage anahtarı
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let basvuracaklarim = listeyiOku();                 // YENİ: açılışta depodan oku

// YENİ: Listeyi localStorage'dan okur. Yoksa ya da bozuksa boş dizi döner.
function listeyiOku() {
  try {
    const dizi = JSON.parse(localStorage.getItem(ANAHTAR) ?? "[]");
    return Array.isArray(dizi) ? dizi : [];
  } catch (e) {
    return [];
  }
}

// YENİ: Listeyi localStorage'a JSON metni olarak yazar.
function listeyiYaz() {
  try {
    localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklarim));
  } catch (e) {
    // gizli sekme ya da dolu kota: liste yalnızca bu oturumda kalır
  }
}

// YENİ: Başlığın yanındaki sayacı günceller.
function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// YENİ: Düğmenin yazısını, ilanın listede olup olmamasına göre belirler.
function dugmeYazisi(id) {
  return basvuracaklarim.includes(id) ? "Listemden çıkar" : "Listeme ekle";
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // YENİ: kartın altındaki düğme
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = dugmeYazisi(ilan.id);

  li.append(baslik, firma, bilgi, aciklama, dugme);   // YENİ: dugme eklendi
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alana ve aranan metne göre ilanları süzer, sonra çizer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
    const aramaUygun = metin.includes(aranan);
    return alanUygun && aramaUygun;
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// YENİ: Bütün kartlar için TEK dinleyici (olay delegasyonu).
$("#ilanlar").addEventListener("click", (e) => {
  const dugme = e.target.closest(".basvur");
  if (!dugme) return;                                   // düğme dışına tıklandı

  const id = Number(dugme.closest(".kart").dataset.id); // "2" → 2

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter((x) => x !== id);   // çıkar
  } else {
    basvuracaklarim.push(id);                                    // ekle
  }

  listeyiYaz();
  dugme.textContent = dugmeYazisi(id);
  sayaciGuncelle();
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

sayaciGuncelle();   // YENİ: açılışta sayacı göster
baslat();