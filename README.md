# Staj ve İş İlanı Panosu

**Hazırlayan:** Berat Can
**Site:** https://bcan4076-oss.github.io/webtek-ilan-panosu/

Web Teknolojileri dersi dönem ödevi. Bölüme gelen staj ve iş ilanlarını tek
sayfada gösteren, süzülebilen ve başvuru alınabilen statik bir site. Sunucu
tarafı yok; yalnızca HTML, CSS ve JavaScript kullanıldı.

## Adımlar

**Adım 0 – Depo ve yayın:** GitHub'da depoyu açtım, bilgisayarıma klonladım ve
yalnızca başlık içeren bir index.html ile GitHub Pages'te yayına aldım.

**Adım 1 – Anlamsal iskelet:** Sayfayı header, nav, main, section ve footer
öğeleriyle kurdum. Menüdeki bağlantılar section'lara verdiğim id'ler sayesinde
ilgili bölüme gidiyor.

**Adım 2 – Başvuru formu:** Her alana label bağladım. Doğrulamayı tarayıcıya
bıraktım: required, type="email", type="url" ve telefon için
pattern="05[0-9]{9}". Kural bozulunca ne beklendiğini title özniteliği
söylüyor. form.js, gönderimde sayfanın yenilenmesini engelleyip
"Başvurunuz alındı." yazıyor ve formu temizliyor.

**Adım 3 – Tema:** Renkleri stil.css'te CSS değişkenleriyle tanımladım. Tonum
26; ana renk ve diğer tonlar bu sayıdan hsl() ile üretiliyor. --ton
değiştirilince bütün sayfanın rengi birlikte değişiyor.

**Adım 4 – Duyarlı ızgara:** İlan listesini repeat(auto-fit, minmax(16rem, 1fr))
ile Grid'e çevirdim. Media query yazmadan telefonda tek, geniş ekranda birden
fazla sütun oluyor.

**Adım 5 – Veriden ilan üretme:** app.js'teki iki boşluğu doldurdum: yanıt
başarılı değilse durum koduyla hata fırlatılıyor, değilse gövde JSON olarak
okunuyor. ilanlar.json'a 9 ve 10 numaralı iki hayali ilan ekledim.

**Adım 6 – Süzgeç ve arama:** Alan seçimi ve arama kutusunu filter ile birlikte
çalışacak şekilde bağladım. Arama, toLocaleLowerCase("tr") sayesinde
büyük/küçük harfe ve Türkçe karakterlere duyarlı değil. Sonuç kalmazsa durum
"bos" oluyor.

**Adım 7 – Başvuracaklarım:** Her karta "Listeme ekle / Listemden çıkar" düğmesi
ekledim. Liste localStorage'da "basvuracaklarim" anahtarıyla, id dizisi olarak
saklanıyor. Kartlara tek tek değil, #ilanlar'a tek bir dinleyici taktım (olay
delegasyonu). dataset'ten gelen id'yi Number() ile sayıya çevirdim.

**Adım 8 – Modüller:** Veriyi getiren kodu veri.js'e taşıyıp export ettim,
app.js'te import ettim. index.html'deki betiği type="module" yaptım.

## Yapay zekâ kullanımı

Ödev boyunca Claude'u (Anthropic) kullandım. Bilgisayarıma Git ve VS Code'u
kurmamda ve ilk push'taki giriş sorununu çözmemde yardım aldım. Her adımda
kodu Claude ile birlikte yazdım; kodun büyük kısmını o önerdi, ben her satırın
ne yaptığını sorup anladıktan sonra kullandım. Claude'a her adımı bir konu
anlatımı gibi kısaca açıklamasını istedim. Adım 8'deki parantez hatası gibi
hataları bulmakta da yardım aldım. "Deneyin" kutularını kendim yaptım, ekranda
gördüklerimi Claude'la birlikte yorumladım.