# Indonesia: Pusaka Nusantara — Procedural Film

Film animasi hand-drawn prosedural murni (100% Vanilla JavaScript, HTML Canvas 2D & Web Audio API) tentang kekayaan alam, satwa, dan budaya Indonesia. Dibuat dengan estetika editorial **Anthropic / Claude Art & Design** (gaya lithograf dan ukiran tembaga abad ke-19 ala Zeyan Liu di atas kertas gading hangat).

> **Zero External Assets**: Setiap garis, arsir *cross-hatch*, stippling, anatomi reptil/primata, gelombang ombak, hingga alunan partitur musik Gamelan disintesis murni melalui kode matematika real-time tanpa file gambar atau sampel audio eksternal.

---

## 🎬 Edisi Film

### 1. Edisi TikTok (9:16 Vertikal - 1080x1920)
- **File**: `indonesia_tiktok.html`
- **Output Video**: `out/indonesia_tiktok-final.mp4` (62.0 Detik, 744 frames on-twos @ 12/24 FPS)
- **Karakteristik**:
  - Background berlapis non-plain: tekstur serat kertas kuno (*laid paper*), garis kontur elevasi isobarik, mawar kompas bahari berputar, bingkai filigri sudut ganda, dan cap pos antik *POS RI 1945*.
  - Karakter satwa & budaya lucu menggemaskan (*lively & cute*): Lumba-lumba melompat ceria, Bromo meniupkan awan tersenyum, pawai 4 anak bebek Subak, Tarsius bermata bulat raksasa berkedip polos, pelukan hangat mama & bayi orangutan, naga Komodo santai berjemur di pasir pink, si Kancil mengintip di balik Rafflesia, burung Gelatik di stupa Borobudur, sekunar Phinisi & paus penyembur cinta, Gatotkaca chibi terbang di awan Mega Mendung, serta Garuda & hujan melati.
  - Partitur Web Audio Gamelan Slendro/Pelog upbeat (92 BPM).

### 2. Edisi Widescreen (16:9 Landscape - 1920x1080)
- **File**: `indonesia.html`
- **Output Video**: `out/indonesia-final.mp4` (64.0 Detik, 768 frames on-twos @ 12/24 FPS)
- **Karakteristik**:
  - Komposisi lanskap lebar sinematik 11 plat lithograf sejarah alam: Peta Kuno Nusantara, Kaldera Bromo & Batok, Terasering Subak Jatiluwih, Candi Borobudur, Varanus komodoensis, Pongo pygmaeus, Sekunar Phinisi Raja Ampat, Wayang Kayon & Batik Parang, Jalur Rempah Maluku, Garuda Pancasila, dan Sang Saka Merah Putih.

---

## 🚀 Menjalankan Film

### Langsung di Browser
Buka salah satu file HTML di browser modern apapun:
- `indonesia_tiktok.html` (Edisi 9:16)
- `indonesia.html` (Edisi 16:9)

Klik tombol **Putar Film** untuk memulai visual canvas interaktif dan audio Gamelan real-time.

### Render ke Video MP4 (Headless)
Menggunakan Puppeteer Core & FFmpeg:

```bash
# Render versi TikTok (9:16 1080x1920)
node render.mjs indonesia_tiktok.html --ar 9:16 --width 1080

# Render versi Landscape (16:9 1920x1080)
node render.mjs indonesia.html --ar 16:9 --width 1920
```

Hasil render akan tersimpan di folder `out/`:
- `*-final.mp4`: Video siap tonton dengan audio Gamelan.
- `*-contact.jpg`: Lembar kontak tile adegan.
- `*-score.wav`: Audio track hasil sintesis OfflineAudioContext.

---

## 📜 Lisensi
MIT License. Dibuat dengan cinta untuk Indonesia 🇮🇩.
