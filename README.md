# Kristal Madeni 3D — Genişletilmiş prototip

## Oyun döngüsü
- Kristale dokun, kristal kazan.
- Kazma kademelerini satın al; her yükseltme tek vuruş gelirini artırır.
- Otomatik matkap ve lazer kesici al.
- Maden görevlerini tamamlayıp kristal ödülü kazan.
- Kazandığın kristallerle ev ve araba satın al.
- Ev ve araba alımları itibar kazandırır; itibar oyuncu seviyesini yükseltir.
- Prestij eşiğine ulaşınca madeni sıfırlayıp kalıcı gelir çarpanı kazan.

## Çalıştırma
GitHub deposunun kök dizinine `index.html`, `style.css`, `game.js`, `manifest.webmanifest` ve `sw.js` dosyalarını yükle. GitHub Pages'i `main` / root olarak etkinleştir. Oyunu HTTPS adresinde Android Chrome ile aç.

## Kayıt
Oyun ilerlemesi tarayıcı `localStorage` alanında saklanır. Tarayıcı verilerini silmek ilerlemeyi sıfırlayabilir.

## Teknik not
3D grafik Three.js'i jsDelivr CDN üzerinden yükler; ilk çalıştırmada internet gerekir. Bu prototip henüz Google Play'e gönderime hazır Android App Bundle değildir. Mağaza öncesinde cihaz testleri, çevrimdışı davranış, gizlilik politikası, mağaza görselleri ve Play Console gereksinimleri tamamlanmalıdır.
