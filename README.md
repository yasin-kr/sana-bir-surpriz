# Sana küçük bir sürpriz

React + Vite ile yapılmış etkileşimli romantik web sitesi.

Kalpli giriş, arka plan müziği, sarmaşıkla açılan cam perde, lilyumlar, balon, kelebek yolculuğu, sekiz yapraklı papatya ve havai fişek finali içerir.

## Geliştirme

```sh
npm ci
npm run dev
```

PowerShell npm.ps1 engeli varsa `npm.cmd run dev` kullanın.

## Yayın

GitHub Actions `main` dalına gönderilen değişiklikleri derleyip GitHub Pages'e yayınlar. Repository Settings → Pages bölümünde kaynak GitHub Actions olmalıdır. Canlı bağlantı repository About alanına eklenir.

```sh
npm run build
npm run preview
```

## Medya

Aktif görseller ve ses efektleri `public/media/` içinde; kaynak bilgileri `public/media/CREDITS.md` dosyasındadır. Müzik `cigarettes.mp3`, sarmaşık `sarmasik.png` dosyasından yüklenir. Eski deniz ve çayır videoları Git kaydına dahil değildir.
