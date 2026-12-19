# Wraith Software Desktop

Windows desktop wrapper for **Wraith Online Keyboard Driver & Config Tool** (`https://wraith.software/`) built with Electron — featuring full offline support, automatic WebHID single-device connection, Turkish default language, and persistent profile name protection.

> **TR:** `https://wraith.software/` web sürücüsünü internetsiz çalışabilen, tek cihazda otomatik bağlanan, her açılışta Türkçe seçen ve profil adlarını koruyan bağımsız bir Windows masaüstü uygulamasına dönüştüren Electron projesi.

---

## Kurulum / İndirme (Son Kullanıcılar İçin)

Geliştirici ortamı kurmadan doğrudan kullanmak için **[GitHub Releases (Son Sürüm)](https://github.com/mvk-labs/wraith-software-desktop/releases/latest)** sayfasından istediğiniz `.exe` dosyasını indirin:

- **[Wraith Software-Setup.exe](https://github.com/mvk-labs/wraith-software-desktop/releases/latest/download/Wraith.Software-Setup.exe)** — Klasik Windows kurulum dosyası (Başlat Menüsü ve Masaüstü kısayolu oluşturur).
- **[Wraith Software-Portable.exe](https://github.com/mvk-labs/wraith-software-desktop/releases/latest/download/Wraith.Software-Portable.exe)** — Kurulum gerektirmeyen tek dosya taşınabilir sürüm.

### Özellikler
- **Tam Çevrimdışı Destek (`offline-site/`):** Arayüz, klavye yapılandırmaları (`W75HEARGB` vb.), dil dosyaları ve görseller yerel paket içinden sunulur. Klavye ayarları (`Keymap`, `Işıklandırma`, `Aktivasyon`, `SOCD`, `Profiller`) internet olmadan WebHID üzerinden çalışır *(yalnızca çevrimiçi firmware güncelleme kontrolü internet gerektirir)*.
- **Otomatik Bağlantı & Çoklu Cihaz Seçici:**
  - Bilgisayarda **1 adet** uyumlu cihaz varsa açılıştaki erişim ekranını otomatik geçip doğrudan bağlanır.
  - **2 veya daha fazla** cihaz bağlıysa koyu temalı cihaz seçici penceresi (`picker.html`) açılır.
- **Otomatik Türkçe Arayüz:** Her açılışta arayüz dilini otomatik olarak Türkçe (`tr`) seçer (oturum içinde elle değiştirilirse seçiminizi korur).
- **Kalıcı Profil Adı Koruması:** Sitenin donanım sıfırlama/HID paketleri sırasında `localStorage` üzerinden profil adlarını silmesine karşı isimleri `userData/profile-names.json` içinde yedekler ve geri yükler.

> **Antivirüs Notu:** İmzasız özel derleme `.exe` dosyaları Windows Defender veya Kaspersky gibi yazılımlarda davranışsal uyarı (false positive) tetikleyebilir. Kaynak kodların tamamı bu depoda açıktır; dilerseniz kendiniz inceleyip aşağıdaki adımlarla derleyebilirsiniz.

---

## Kaynak Koddan Çalıştırma ve Derleme (Geliştiriciler İçin)

Gereksinim: **Node.js 20+**

```bash
npm install
npm start
```

Windows kurulum (`Setup.exe`) ve taşınabilir (`Portable.exe`) paketlerini üretmek için:

```bash
npm run dist:win
```

---

## Sorumluluk Reddi / Disclaimer

Bu proje resmi bir Wraith Esports ürünü değildir. Gömülü web arayüzü ve klavye yapılandırma dosyaları `wraith.software` kaynağından alınmıştır; tüm hakları ilgili sahiplerine aittir.
