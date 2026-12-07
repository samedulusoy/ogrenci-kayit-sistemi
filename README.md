# Öğrenci Kayıt Sistemi

Tarayıcı tabanlı, sunucu gerektirmeyen basit bir **Öğrenci Kayıt Sistemi** uygulamasıdır. Öğrenci bilgileri kullanıcının tarayıcısında `localStorage` (`studentRegistry.students`) üzerinde saklanır[cite: 1, 2].

## Özellikler

* **Öğrenci Ekleme:** Ad, soyad, numara ve sınıf (`9-A` – `12-B`) bilgilerini doğrulayarak yeni kayıt oluşturur[cite: 1, 2].
* **Mükerrer Numara Kontrolü:** Büyük/küçük harf duyarsız kontrolle aynı öğrenci numarasına sahip ikinci bir kaydı engeller[cite: 1].
* **Tekil ve Toplu Silme:** Her satırdaki **Sil** butonuyla tekil kayıt veya **Tümünü Sil** butonuyla tüm kayıtlar onay alınarak silinebilir[cite: 1, 2].
* **Kalıcı Yerel Depolama:** Veriler sayfa yenilendiğinde veya tarayıcı kapatılıp açıldığında `localStorage` üzerinden otomatik yüklenir[cite: 1, 2].
* **Duyarlı (Responsive) Arayüz:** Bootstrap 5 grid ve tablo bileşenleriyle masaüstü ve mobil ekranlara uyum sağlar[cite: 2, 3].
* **XSS Koruması:** Tabloya yazdırılan kullanıcı girdileri `escapeHtml` yardımcısıyla kaçış karakterlerine dönüştürülür[cite: 1].

## Dosya Yapısı

* `index.html`: Sayfa iskeleti, öğrenci ekleme formu ve öğrenci listesi tablosu[cite: 2].
* `app.js`: Form doğrulama, `localStorage` okuma/yazma, tablo render işlemleri ve olay (event) dinleyicileri[cite: 1].
* `style.css`: Sayfa yüksekliği, kart kenarlığı, tablo hücre hizalamaları ve boş liste görünümü stilleri[cite: 3].

## Kullanım

1. `index.html`, `app.js` ve `style.css` dosyalarını aynı klasöre yerleştirin[cite: 2, 3].
2. `index.html` dosyasını herhangi bir modern web tarayıcısında açın[cite: 2].
3. Formdaki alanları doldurup **Öğrenci Ekle** butonuna tıklayarak kayıt eklemeye başlayın[cite: 1, 2].

## Teknolojiler

* HTML5[cite: 2]
* CSS3 & Bootstrap 5.3.3 (CDN üzerinden)[cite: 2, 3]
* Vanilla JavaScript (`localStorage`, `crypto.randomUUID` desteğiyle)[cite: 1]
* 
