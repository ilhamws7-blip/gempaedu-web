# MISI SIAGA GEMPA
## Petualangan Arga dan Naya Memahami Rahasia Gempa Bumi
### Dokumen Produksi 30 Klip — Animasi 3D Sinematik

**Total durasi:** 30 klip × 20 detik = 10 menit
**Format:** 16:9 landscape · 1920×1080 · 24 FPS · cinematic 3D animation
**Bahasa narasi:** Indonesia · **Musik:** instrumental orisinal (tanpa lirik)

---

## 0. CARA PAKAI DOKUMEN INI

1. **Karakter** → pakai Character Bible (Bagian 2) di *setiap* prompt. Jangan pernah diparafrase, copy-paste apa adanya.
2. **Prompt adegan** → sudah dalam bahasa Inggris karena model video (Veo, Sora, Kling, Runway, Hailuo) merespons lebih akurat.
3. **Narasi** → rekam terpisah (TTS atau voice actor), lalu tempel di timeline. Jangan minta model video mengucapkan narasi (lip-sync akan rusak dan teks bisa muncul di layar).
4. **Audio** → musik + SFX dibuat/di-mix terpisah. Level narasi −6 dB, musik −18 s.d. −22 dB di bawah narasi.
5. **Per klip 20 detik** → banyak model membatasi 5–10 detik. Pecah tiap klip jadi **3 sub-shot** (6–7 detik), generate berurutan, lalu sambung di editor (lihat Bagian 4).

---

## 1. PETA FILM (30 KLIP)

| Bagian | Klip | Tema | Suasana musik |
|---|---|---|---|
| 01 Pembukaan | 01–03 | Kota Lestari, kelas, pertanyaan besar | Ceria, penasaran |
| 02 Getaran & Gelombang | 04–08 | Getaran, gelombang, P, S, permukaan | Petualangan ilmiah, sedikit misterius |
| 03 Proses Gempa | 09–15 | Lempeng, patahan, energi, fokus, magnitudo | Dramatis, menegangkan, aman |
| 04 Dampak & Tsunami | 16–19 | Inersia, resonansi, tsunami, peringatan dini | Menegangkan → waspada |
| 05 Mitigasi Sebelum | 20–23 | Tas siaga, jalur evakuasi, kestabilan, peredam | Bersemangat, optimistis |
| 06 Saat Gempa | 24–26 | Drop–Cover–Hold On, luar ruangan, evakuasi | Aktif, tegas, optimistis |
| 07 Setelah & Penutup | 27–30 | Pasca gempa, penyelamat, refleksi, penutup | Hangat, inspiratif |

---

## 2. CHARACTER BIBLE (WAJIB IDENTIK DI 30 KLIP)

### 2.1 Token konsistensi (copy-paste, jangan diubah)

**ARGA**
```
ARGA: a 14-year-old Indonesian boy, warm tan skin, oval face, brown eyes,
short neat black hair parted on the side, white short-sleeved Indonesian
junior-high school uniform, navy blue trousers, black shoes, dark blue backpack
```

**NAYA**
```
NAYA: a 14-year-old Indonesian girl, warm tan skin, oval face, brown eyes,
long black hair tied in a ponytail, white short-sleeved Indonesian junior-high
school uniform, navy blue skirt, black shoes, maroon backpack
```

**BU RANI**
```
BU RANI: a 32-year-old Indonesian woman teacher, cream hijab, thin glasses,
cream blouse, long navy blue skirt, black shoes, warm patient expression
```

**PAK DIMAS**
```
PAK DIMAS: a 35-year-old Indonesian man rescue officer, short black hair,
yellow safety helmet, orange rescue vest, navy blue uniform, safety boots,
handheld two-way radio
```

### 2.2 Token gaya global (tempel di akhir setiap prompt)

```
STYLE: cinematic 3D animation, feature-film educational quality, Pixar-like
appeal with realistic skin shading, bright saturated Indonesian palette,
volumetric light, shallow depth of field, smooth 24fps motion, sharp detail,
consistent character design, 16:9, 1920x1080
```

### 2.3 Negative prompt global

```
NEGATIVE: no text, no subtitles, no captions, no watermark, no logo, no
gibberish writing, no distorted faces, no extra fingers, no duplicate
characters, no new main characters, no character redesign, no horror,
no gore, no extreme destruction, no fire, no dark gloomy grading
```

### 2.4 Aturan keras
- Arga & Naya **selalu** seragam putih + bawahan navy. Tidak pernah ganti baju.
- Bu Rani **selalu** hijab krem + kacamata. Pak Dimas **selalu** helm kuning + rompi oranye.
- Tidak ada karakter utama baru. Kerumunan hanya *background extras*, blur, tanpa dialog.
- Wajah, usia, warna kulit, tinggi badan proporsional tidak berubah antar klip.

---

## 3. LINGKUNGAN KONSISTEN — KOTA LESTARI

```
KOTA LESTARI: a small fictional Indonesian town, two-storey SMP school building
with terracotta roof and white walls, wide schoolyard, open assembly field with
flag pole, wooden desks and chairs classroom, simple science laboratory,
Indonesian houses with tiled roofs, narrow residential road, distant green
hills and a calm beach on the horizon, tropical trees, warm humid daylight
```

Lokasi baku: SMP (kelas, lab, halaman, lapangan), rumah penduduk, jalan raya, pantai + perbukitan, aula/tenda evakuasi.

---

## 4. WORKFLOW PRODUKSI (konsistensi antar klip)

1. **Buat character sheet dulu** — 1 gambar per karakter, 4 tampilan (depan, 3/4, samping, ekspresi). Simpan sebagai `ref_arga.png`, `ref_naya.png`, `ref_burani.png`, `ref_pakdimas.png`.
2. **Setiap generate** unggah gambar referensi karakter yang muncul di klip itu (maks 3–4 referensi).
3. **Kunci seed** bila tool mendukung; simpan seed per karakter.
4. **Frame-chaining**: sub-shot 2 memakai *last frame* sub-shot 1 sebagai *first frame*. Ini yang membuat 20 detik terasa mulus dan karakter tidak "melompat".
5. **Satu klip = satu lokasi + satu kostum + satu waktu**. Jangan gabung pagi dan sore dalam satu klip.
6. **Render sub-shot 6–7 detik**, lalu sambung. Total 3 sub-shot per klip.
7. **QC** dengan checklist Bagian 6 sebelum lanjut ke klip berikutnya.

---

## 5. NASKAH 30 KLIP

> Format tiap klip: **Beat** (pembagian 20 detik) · **Prompt EN** (siap tempel) · **Narasi ID** · **Audio**.

---

### BAGIAN 01 — PEMBUKAAN: MISI SIAGA GEMPA

---

#### KLIP 01 — Kota Lestari di Pagi Hari

**Beat:** 0–6 aerial kota · 6–13 mendekat ke sekolah · 13–20 medium shot Arga & Naya

**Prompt EN:**
```
Aerial drone shot gliding over KOTA LESTARI at golden morning: terracotta rooftops,
tropical trees, a narrow road with a few scooters, birds crossing the frame. The
camera descends and approaches a two-storey Indonesian junior-high school with a
busy schoolyard, students in white uniforms walking in. Camera settles into a
medium tracking shot of ARGA and NAYA walking side by side, chatting and laughing,
backpacks on, warm rim light on their hair, shallow depth of field, background
students softly blurred. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Pernahkah kalian merasakan bumi berguncang? Mengapa hal itu bisa terjadi? Yuk, ikuti petualangan Arga dan Naya untuk mengenal gempa bumi!"
**Audio:** piano + marimba ceria, perkusi ringan, burung, kendaraan jauh, riuh rendah sekolah.

---

#### KLIP 02 — Pertanyaan di Kelas

**Beat:** 0–5 wide kelas · 5–12 Bu Rani di depan · 12–20 close-up Arga mengangkat tangan

**Prompt EN:**
```
Interior of a bright Indonesian classroom with wooden desks and chairs, sunlight
through louvred windows, a green chalkboard. BU RANI stands at the front, smiling,
holding a book. Students sit attentively. ARGA raises his hand eagerly, curious
expression; NAYA turns to him with a small smile. Camera: slow push-in from wide
shot to medium two-shot, then a close-up on Arga's face. Warm natural light,
dust motes in the sunbeam. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Di kelas, Arga mengangkat tangan. 'Bu, kenapa bumi bisa berguncang?' Bu Rani tersenyum. Pertanyaan bagus, kata beliau."
**Audio:** suasana kelas, kursi kayu bergeser, musik ringan penasaran.

---

#### KLIP 03 — Gempa Itu Pelepasan Energi

**Beat:** 0–6 Bu Rani menjelaskan · 6–14 animasi diagram di papan · 14–20 reaksi kagum siswa

**Prompt EN:**
```
BU RANI gestures toward a simple hand-drawn diagram on the chalkboard: two rock
blocks with a jagged line between them and an arrow labelled by a symbol (no
readable text). As she speaks, a clean stylised 3D hologram of the same two blocks
appears in the air above the class, glowing softly, sliding past each other.
Students lean forward, amazed. Camera: medium shot on Bu Rani, then rack focus to
the hologram, then wide shot of the class. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gempa bumi adalah getaran yang muncul saat energi tersimpan di dalam batuan terlepas dengan tiba-tiba. Energi itu merambat ke segala arah."
**Audio:** whoosh halus saat hologram muncul, musik ilmiah naik.

---

### BAGIAN 02 — GETARAN DAN GELOMBANG

---

#### KLIP 04 — Getaran: Gerak Bolak-Balik

**Beat:** 0–6 lab · 6–13 bandul berayun · 13–20 Naya mendorong bandul

**Prompt EN:**
```
Simple Indonesian science laboratory, wooden benches, glass cabinets. A brass
pendulum hangs from a stand. NAYA gently pulls the bob to one side and releases
it; it swings back and forth through its rest position. ARGA watches closely,
counting on his fingers. Camera: macro close-up of the bob, then a medium shot of
the two students, then a slow orbit. Clean bright light, subtle dust in the air.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Getaran adalah gerak bolak-balik melalui titik keseimbangan. Seperti bandul ini, yang selalu kembali ke tengah."
**Audio:** tick halus bandul, ruang lab bergema ringan, musik marimba.

---

#### KLIP 05 — Gelombang: Energi yang Merambat

**Beat:** 0–7 tali diikat · 7–14 gelombang menjalar · 14–20 penjelasan Arga

**Prompt EN:**
```
ARGA ties one end of a long rope to a chair; NAYA holds the other end and flicks
it, sending a smooth wave travelling down the rope. The rope moves but the students
stay in place. Camera: side view medium shot, then a low angle following the wave
crest, then close-up of the rope's motion in slow motion. Bright lab light, crisp
shadows. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gelombang adalah perambatan energi melalui medium. Yang berjalan adalah energinya, bukan batunya. Tali bergerak, tetapi tidak ikut pindah."
**Audio:** desir tali, musik pizzicato strings.

---

#### KLIP 06 — Seismograf Mencatat Getaran

**Beat:** 0–6 alat seismograf · 6–13 jarum mencatat · 13–20 kertas grafik

**Prompt EN:**
```
Close-up of a simple educational seismograph on a lab bench: a weighted pen
suspended above a rotating drum of paper. A small vibration makes the pen trace a
jagged line. ARGA and NAYA lean in, eyes wide. Camera: macro shot of the pen tip,
then a medium two-shot from behind their shoulders, then a top-down shot of the
paper trace. Warm lab lighting, shallow focus. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Alat bernama seismograf mencatat getaran itu sebagai garis naik-turun. Dari catatan inilah ilmuwan tahu kapan dan seberapa kuat bumi bergoyang."
**Audio:** gesekan jarum di kertas, degup rendah, musik misterius ringan.

---

#### KLIP 07 — Gelombang P: Rapat dan Renggang

**Beat:** 0–7 animasi gelombang P · 7–14 perbandingan pegas · 14–20 Bu Rani menunjuk

**Prompt EN:**
```
A stylised scientific 3D animation floating in the lab: a row of glowing particles
compressing and stretching horizontally, showing a longitudinal wave with visible
bands of density, travelling left to right with a clear arrow. Beside it, a real
spring toy on the bench is compressed and released by BU RANI. Camera: smooth
lateral tracking along the wave, then a medium shot of Bu Rani demonstrating.
Cool blue-white scientific light on the hologram. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gelombang P adalah gelombang longitudinal: partikelnya merapat dan merenggang searah rambatan. Gelombang ini paling cepat dan pertama terasa."
**Audio:** pulsa bass lembut berirama, spring "boing" halus.

---

#### KLIP 08 — Gelombang S dan Gelombang Permukaan

**Beat:** 0–7 gelombang S · 7–14 gelombang permukaan · 14–20 tiga jenis berdampingan

**Prompt EN:**
```
Split scientific 3D visualisation on a clean dark background: on the left, a
transverse wave where particles move up and down while energy travels sideways;
on the right, a surface wave rolling along the top of a layered ground cross-section
like ripples, shaking the surface strongly. ARGA and NAYA watch the hologram,
impressed. Camera: elegant slow orbit around the hologram, then a medium two-shot.
Soft cinematic glow, no text. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gelombang S bergerak tegak lurus arah rambat. Gelombang permukaan merambat di permukaan bumi dan paling kuat mengguncang bangunan."
**Audio:** whoosh naik, rumble rendah, musik orkestra kecil.

---

### BAGIAN 03 — PROSES TERJADINYA GEMPA

---

#### KLIP 09 — Lempeng Tektonik yang Bergerak Lambat

**Beat:** 0–7 potongan bumi 3D · 7–14 lempeng bergerak · 14–20 skala waktu

**Prompt EN:**
```
Cinematic 3D cutaway of Earth's outer layers: a thin crust broken into plates
floating on solid rock, with glowing boundary lines. The plates drift extremely
slowly, arrows showing motion. Camera: slow push-in from space to the cutaway, then
a lateral glide along a plate boundary. Deep blues and warm ambers, scientific but
beautiful, no labels. [STYLE]
```
**Narasi:** "Kulit bumi terpecah menjadi lempeng-lempeng raksasa. Mereka bergerak sangat lambat, beberapa sentimeter per tahun, seperti kuku yang tumbuh."
**Audio:** drone rendah sinematik, dentuman lembut, musik petualangan ilmiah.

---

#### KLIP 10 — Mantel Bumi Bukan Lautan Magma

**Beat:** 0–7 mitos vs fakta · 7–14 animasi batuan padat mengalir · 14–20 reaksi Naya

**Prompt EN:**
```
3D cross-section of the mantle showing solid crystalline rock under immense
pressure, with a very slow convection current indicated by faint flowing arrows and
tiny drifting grains, not liquid lava. NAYA shakes her head and explains with her
hands; ARGA nods, enlightened. Camera: macro drift through translucent rock
texture, then a medium two-shot. Cool deep-earth palette with warm highlights.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Mantel bumi bukan lautan magma. Bebatuan di sana tetap padat, tetapi bisa mengalir sangat lambat dalam waktu geologis."
**Audio:** gemuruh dalam, tekstur batu, musik misterius.

---

#### KLIP 11 — Batuan Tertekan: Energi Potensial Elastis

**Beat:** 0–7 batuan tertekan · 7–14 energi tersimpan · 14–20 Arga menekan penggaris

**Prompt EN:**
```
Two massive rock blocks pressed together along a rough fault line, visibly bending
and storing energy, with faint glowing stress lines building up. Cut to the lab:
ARGA slowly bends a wooden ruler until it curves, holding it tense. Camera: wide
shot of the rock blocks under pressure, then a close-up of the bending ruler, then
Arga's concentrated face. Dramatic side lighting, deep shadows, no destruction.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gaya dan tekanan membuat batuan berubah bentuk. Selama tertahan, energi potensial elastis tersimpan di dalamnya, seperti penggaris yang dibengkokkan."
**Audio:** creak batu, kayu berderit, musik menahan napas.

---

#### KLIP 12 — Patahan Terlepas: Gempa Terjadi

**Beat:** 0–6 batas elastis · 6–13 slip patahan · 13–20 getaran menjalar

**Prompt EN:**
```
The stressed rock blocks reach their limit and slip suddenly along the fault,
releasing energy: a clean, stylised 3D rupture with dust puffs and radiating
circular wavefronts spreading through the ground. Not violent or gory — dramatic
but safe and educational. Camera: tight shot on the fault line, a fast whip to the
radiating waves, then a wide underground view. Amber and deep red accents, dust in
the light. [STYLE]
```
**Narasi:** "Ketika batuan tak lagi sanggup menahan tekanan, patahan bergeser dengan tiba-tiba. Energi terlepas, dan bumi berguncang. Itulah gempa tektonik."
**Audio:** retakan batu tajam, dentuman, rumble, musik dramatis puncak.

---

#### KLIP 13 — Fokus dan Episentrum

**Beat:** 0–7 titik fokus · 7–14 episentrum di permukaan · 14–20 peta 3D

**Prompt EN:**
```
3D diagram of a fault underground with a glowing point of origin deep inside the
rock, and concentric circles spreading upward to a marked point on the ground
surface directly above it. Camera: descend underground to the focus, then rise
vertically to the surface point, then a top-down map view. Clean educational
visualisation, glowing orange lines, no text. [STYLE]
```
**Narasi:** "Titik di dalam bumi tempat energi terlepas disebut fokus. Titik tepat di atasnya di permukaan disebut episentrum, biasanya paling kuat terasa."
**Audio:** whoosh vertikal, denyut rendah, musik penasaran.

---

#### KLIP 14 — Gelombang Menjalar ke Permukaan

**Beat:** 0–7 rambatan dari fokus · 7–14 seismograf di sekolah · 14–20 Arga & Naya melihat jarum

**Prompt EN:**
```
Cross-section animation: seismic waves radiate from the focus through layered rock
and reach the surface, shaking a small school building above. Cut to the lab where
a seismograph pen jumps and draws sharp peaks. ARGA and NAYA watch the needle
intently. Camera: travelling shot along the wave path, then a medium shot of the
seismograph, then close-ups of their faces. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gelombang menjalar dari fokus ke segala arah. Sampai di permukaan, getarannya tercatat seismograf sebagai lonjakan garis."
**Audio:** rumble menjalar, jarum bergetar, musik menegangkan terkendali.

---

#### KLIP 15 — Magnitudo Bukan Intensitas

**Beat:** 0–7 skala magnitudo · 7–14 peta intensitas · 14–20 penjelasan Bu Rani

**Prompt EN:**
```
Educational 3D comparison: one glowing sphere representing the earthquake's total
size, beside a map of a town with concentric rings of colour showing how strongly
it was felt in different places — stronger near the centre, weaker far away.
BU RANI points at the map, explaining calmly. Camera: medium shot of Bu Rani, then
a top-down glide over the coloured rings. Clean infographic style, no text.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Magnitudo menunjukkan ukuran gempa. Intensitas menunjukkan seberapa kuat guncangan dirasakan di suatu tempat. Satu gempa, dampak bisa berbeda-beda."
**Audio:** nada informatif lembut, klik penunjuk, musik tenang.

---

### BAGIAN 04 — DAMPAK DAN TSUNAMI

---

#### KLIP 16 — Inersia: Benda Ingin Tetap Diam

**Beat:** 0–7 kelas bergoyang · 7–14 buku tetap, meja bergeser · 14–20 close-up

**Prompt EN:**
```
Inside the classroom during a moderate, controlled tremor: the room sways gently,
a hanging lamp swings, a stack of books on a desk stays in place while the desk
slides slightly beneath them. Papers slide off the edge. Students hold the desks,
startled but calm. Camera: handheld-style medium shot with subtle shake, then a
close-up of the books and the desk edge. Safe, no collapse, no injuries.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Saat tanah bergerak, benda di atasnya cenderung tetap diam. Itulah inersia. Karena itu buku bisa tertinggal saat mejanya bergeser."
**Audio:** getaran benda, lampu berderit, detak jantung rendah, musik tegang.

---

#### KLIP 17 — Resonansi: Guncangan yang Membesar

**Beat:** 0–7 bangunan bergoyang · 7–14 peraga resonansi · 14–20 Naya menjelaskan

**Prompt EN:**
```
Educational visual: a simplified 3D building model on a shaking table swings more
and more with each push, its amplitude growing, while a second model with a
different natural rhythm barely moves. NAYA taps a tuning-fork-like demonstrator
beside it. Camera: side medium shot of the shaking table, then a close-up of the
growing sway, then Naya explaining with her hands. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Resonansi terjadi ketika frekuensi guncangan mendekati frekuensi alami bangunan. Getarannya bisa makin besar, seperti ayunan yang didorong berirama."
**Audio:** nada resonan naik, kayu bergetar, musik misterius.

---

#### KLIP 18 — Tsunami: Tidak Semua Gempa Bawah Laut

**Beat:** 0–7 dasar laut bergeser vertikal · 7–14 kolom air terangkat · 14–20 gelombang ke pantai

**Prompt EN:**
```
Underwater 3D view: a fault on the seafloor shifts vertically, lifting a huge
volume of water; a bulge forms at the surface and spreads outward into long, low
waves crossing the ocean. The waves slow and grow taller as they approach a
tropical beach with hills behind it. Camera: underwater low angle, then a rise
through the water surface, then a wide aerial of the wave train. Stylised, not
terrifying, no destruction of buildings. [STYLE]
```
**Narasi:** "Gempa bawah laut bisa memicu tsunami jika dasar laut bergeser naik atau turun dan mengangkat air dalam jumlah besar. Namun tidak semua gempa bawah laut menghasilkan tsunami."
**Audio:** dorongan air dalam, ombak jauh, musik waspada.

---

#### KLIP 19 — Peringatan Dini dan Evakuasi ke Bukit

**Beat:** 0–6 sirene · 6–13 warga berlari ke bukit · 13–20 Pak Dimas mengarahkan

**Prompt EN:**
```
Coastal road of KOTA LESTARI: a warning siren sounds from a tower, residents walk
quickly and calmly uphill along a marked evacuation path toward green hills.
PAK DIMAS stands at a junction in yellow helmet and orange vest, pointing the way
and speaking into his radio. Camera: wide shot of the street, then a tracking shot
following the crowd uphill, then a medium shot of Pak Dimas. Late afternoon light.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Jika sirene tsunami berbunyi, jangan menunggu. Segera bergerak ke tempat tinggi dengan tenang, tanpa berlarian dan tanpa kembali ke pantai."
**Audio:** sirene, langkah kaki, radio komunikasi, musik aktif.

---

### BAGIAN 05 — MITIGASI SEBELUM GEMPA

---

#### KLIP 20 — Tas Siaga Bencana

**Beat:** 0–6 meja dengan tas · 6–13 Naya menyebut isi · 13–20 Arga mengangkat tas

**Prompt EN:**
```
A table in the school hall with a red disaster-ready backpack opened, contents
laid out neatly: water bottle, biscuits, flashlight, small radio, first-aid kit,
whistle, mask, photocopy of documents, some cash. NAYA points at each item while
explaining; ARGA lifts the bag to test its weight. Camera: top-down flat lay,
then a medium two-shot, then a close-up of the flashlight being clicked on.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Sebelum gempa, siapkan tas siaga: air, makanan ringan, senter, radio, kotak obat, peluit, masker, dan salinan dokumen penting."
**Audio:** ritsleting, klik senter, musik ceria optimistis.

---

#### KLIP 21 — Jalur Evakuasi dan Titik Kumpul

**Beat:** 0–6 denah sekolah · 6–13 jalur di lantai · 13–20 lapangan titik kumpul

**Prompt EN:**
```
A school floor plan projected as a clean 3D hologram with a glowing route from a
classroom down the stairs to a wide open field with a flag pole. Cut to real life:
green arrow signs on the corridor floor, students walking along them, and a marked
assembly area on the field. Camera: glide along the hologram route, then a tracking
shot down the corridor, then a wide aerial of the assembly field.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Kenali dua hal: jalur keluar terdekat dan titik kumpul di lapangan terbuka. Latihan rutin membuat kita bergerak tanpa panik."
**Audio:** langkah kaki, murid berbicara pelan, musik berirama ringan.

---

#### KLIP 22 — Kestabilan: Pusat Massa dan Bidang Tumpu

**Beat:** 0–7 percobaan balok · 7–14 lemari dipasang ke dinding · 14–20 Pak Dimas

**Prompt EN:**
```
Lab demonstration: a tall wooden block with a narrow base topples easily on a
shaking tray, while a block with a wide base stays upright. Cut to a classroom
where PAK DIMAS secures a tall cabinet to the wall with a metal bracket, checking
it firmly. Camera: medium shot of the shaking tray, close-up of the toppling block,
then a medium shot of Pak Dimas tightening the bracket. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Benda lebih stabil bila bidang tumpunya lebar dan pusat massanya rendah. Lemari tinggi harus dipasang ke dinding agar tidak menimpa kita."
**Audio:** kayu berderit, bor halus, klik bracket, musik aktif.

---

#### KLIP 23 — Peredam Getaran pada Bangunan

**Beat:** 0–7 model bangunan · 7–14 peredam bekerja · 14–20 perbandingan

**Prompt EN:**
```
Two 3D building models side by side on a shaking table: the first sways widely, the
second is fitted with visible dampers — rubber base isolators and a tuned mass
damper on the roof — and sways far less. BU RANI and PAK DIMAS watch as the second
model stays steady. Camera: side-by-side medium shot, then a close-up of the base
isolators compressing, then a slow push-in on the steady roof. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Peredam getaran menyerap sebagian energi guncangan. Bangunan dengan peredam dan struktur kuat bergoyang jauh lebih kecil, sehingga lebih aman."
**Audio:** dengung getaran meredup, klik mekanis, musik bangga.

---

### BAGIAN 06 — SAAT GEMPA TERJADI

---

#### KLIP 24 — Drop, Cover, Hold On

**Beat:** 0–6 guncangan mulai · 6–13 tiga gerakan · 13–20 bertahan di bawah meja

**Prompt EN:**
```
Classroom tremor begins: BU RANI calmly signals with her hand. ARGA and NAYA drop
to the floor beside their desks, cover their heads and necks with their arms, and
hold on to the desk leg. Other students do the same. Camera: quick wide shot of the
class, then a low-angle close-up of the three movements, then a steady shot of them
holding on while the lamp swings. Safe, orderly, no panic, no falling debris.
[CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Saat guncangan terasa: menunduk, berlindung di bawah meja yang kuat, dan berpegangan. Tiga langkah sederhana yang menyelamatkan."
**Audio:** getaran, lampu berderit, napas terkendali, musik tegang lalu menenangkan.

---

#### KLIP 25 — Di Luar Ruangan dan Di Kendaraan

**Beat:** 0–7 halaman sekolah · 7–14 menjauh dari bangunan · 14–20 di dalam mobil

**Prompt EN:**
```
Schoolyard: students move away from the building into the open, crouching low, arms
over heads, away from windows and walls. Cut to a street scene: a car pulls over
and stops in an open area, staying inside with seatbelt on. Camera: wide shot of the
yard, then a low tracking shot, then a medium shot through the car window. Bright
daylight, calm and instructional mood. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Di luar ruangan, menjauhlah dari bangunan, tiang, dan kabel. Di dalam kendaraan, berhenti di tempat terbuka dan tetap memakai sabuk pengaman."
**Audio:** langkah, angin, mesin mobil meredup, musik tegas.

---

#### KLIP 26 — Evakuasi Tertib ke Titik Kumpul

**Beat:** 0–7 keluar kelas · 7–14 turun tangga · 14–20 lapangan dan absensi

**Prompt EN:**
```
Students evacuate in a single orderly line along the corridor and down the stairs,
hands near the railing, no running, no pushing. BU RANI leads, counting students.
They reach the open field and line up; a teacher marks attendance on a clipboard.
Camera: tracking shot following the line, then a wide shot from the stairs, then a
high angle of the assembly field. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Setelah guncangan reda, keluar dengan tertib. Jangan berlari, jangan mendorong, dan jangan memakai lift. Setelah sampai, lakukan absensi."
**Audio:** langkah berirama, suara guru, musik optimistis.

---

### BAGIAN 07 — SETELAH GEMPA DAN PENUTUP

---

#### KLIP 27 — Pasca Gempa: Periksa dan Waspada

**Beat:** 0–7 memeriksa luka · 7–14 gas dan listrik · 14–20 radio informasi

**Prompt EN:**
```
At the assembly field: NAYA checks a friend's arm with a small first-aid kit; ARGA
sniffs near a wall and points out a gas valve being closed by an adult. PAK DIMAS
listens to a handheld radio, then speaks to the group. Camera: close-up of the
first-aid kit, then a medium shot of the gas valve, then a medium shot of Pak Dimas
with the radio. Warm late-afternoon light. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Setelah gempa, periksa luka, matikan gas dan listrik bila aman, lalu dengarkan informasi dari radio resmi. Jangan masuk bangunan yang retak."
**Audio:** radio berdesis, kotak obat, musik tenang waspada.

---

#### KLIP 28 — Tim Penyelamat Bekerja

**Beat:** 0–7 tenda evakuasi · 7–14 Pak Dimas memimpin · 14–20 warga saling bantu

**Prompt EN:**
```
Emergency tent camp in the school field: PAK DIMAS briefs a small team, pointing at
a simple map on a table, radio in hand. Volunteers hand out water and blankets;
ARGA and NAYA help carry a box of supplies. Camera: wide establishing shot of the
tent camp, then a medium shot of the briefing, then a tracking shot following the
two students carrying the box. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Tim penyelamat dan warga bekerja bersama. Bantuan kecil dari kita, seperti membawa air atau menenangkan teman, sangat berarti."
**Audio:** radio, tenda berkibar, percakapan, musik hangat.

---

#### KLIP 29 — Refleksi: Ilmu yang Menyelamatkan

**Beat:** 0–7 Arga & Naya di lapangan · 7–14 flashback singkat · 14–20 keduanya tersenyum

**Prompt EN:**
```
Golden hour on the school field: ARGA and NAYA sit on the grass facing each other,
talking animatedly, gesturing as they recall the lesson. Brief soft-focus flashback
inserts: a pendulum, a fault line, a shaking table. Camera: medium two-shot, then
slow push-in, then a warm wide shot with long shadows. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Arga dan Naya kini paham: gempa adalah pelepasan energi, dan kita bisa bersiap. Ilmu yang benar membuat kita lebih tenang, bukan lebih takut."
**Audio:** piano lembut, angin sore, musik hangat naik.

---

#### KLIP 30 — Penutup: Siaga Itu Keren

**Beat:** 0–7 Arga & Naya melambai · 7–14 aerial Kota Lestari senja · 14–20 layar lembut (tanpa teks)

**Prompt EN:**
```
ARGA and NAYA stand in the schoolyard and wave at the camera, smiling confidently,
backpacks on. The camera rises into a sweeping aerial of KOTA LESTARI at sunset:
rooftops, trees, hills, a calm sea on the horizon, warm orange sky. Camera: medium
shot then continuous crane up to a wide aerial. Ends on a clean, softly lit frame
with no text or logo. [CHARACTER TOKENS] [STYLE]
```
**Narasi:** "Gempa tidak bisa dicegah, tetapi kesiapan bisa kita bangun. Kenali ilmunya, siapkan tas siaga, dan latih langkah selamat. Mari kita siaga bersama!"
**Audio:** orkestra penuh hangat, burung, angin, musik resolve.

---

## 6. CHECKLIST QC PER KLIP

- [ ] Durasi tepat 20 detik, 16:9, 1920×1080, 24 FPS
- [ ] Wajah, kostum, dan aksesori karakter identik dengan character sheet
- [ ] Tidak ada karakter utama baru, tidak ada perubahan desain
- [ ] Tidak ada teks, subtitle, logo, atau watermark yang muncul
- [ ] Narasi ≤ 45 kata, selesai sebelum detik 18
- [ ] Musik tidak menutupi narasi (narasi −6 dB, musik −20 dB)
- [ ] Adegan aman: tanpa darah, tanpa kerusakan ekstrem, tanpa api
- [ ] Prosedur keselamatan benar (drop–cover–hold, evakuasi tertib, tanpa lift)
- [ ] Fisika akurat (lihat Bagian 7)
- [ ] Transisi masuk/keluar klip mulus dengan klip sebelum & sesudahnya

---

## 7. CATATAN AKURASI SAINS (JANGAN DILANGGAR)

| Konsep | Visual yang benar | Kesalahan yang harus dihindari |
|---|---|---|
| Mantel bumi | Batuan **padat** yang mengalir sangat lambat | Digambarkan sebagai lautan magma cair |
| Tsunami | Hanya jika dasar laut bergeser **vertikal** dan mengangkat air | "Semua gempa bawah laut = tsunami" |
| Magnitudo vs intensitas | Satu angka ukuran vs peta dampak per lokasi | Dianggap sama |
| Gelombang P | Longitudinal (rapat–renggang), tercepat | Digambar sebagai gelombang naik-turun |
| Gelombang S | Transversal, tidak merambat di cairan | Digambar seperti P |
| Episentrum | Titik di permukaan **tepat di atas fokus** | Disebut sebagai sumber gempa di dalam bumi |
| Energi potensial elastis | Batuan melengkung menyimpan energi sebelum slip | Energi muncul tiba-tiba tanpa proses |
| Resonansi | Amplitudo membesar saat frekuensi mendekati alami | Getaran selalu membesar tanpa syarat |
| Inersia | Benda diam cenderung tetap diam saat tanah bergerak | Benda "terlempar" tanpa sebab |

---

## 8. NASKAH NARASI SAJA (untuk TTS / voice actor)

Narasi total ± 1.050 kata ≈ 9 menit 20 detik bicara. Sisakan jeda 1–2 detik per klip untuk napas dan aksen musik.

1. Pernahkah kalian merasakan bumi berguncang? Mengapa hal itu bisa terjadi? Yuk, ikuti petualangan Arga dan Naya untuk mengenal gempa bumi!
2. Di kelas, Arga mengangkat tangan. "Bu, kenapa bumi bisa berguncang?" Bu Rani tersenyum. Pertanyaan bagus, kata beliau.
3. Gempa bumi adalah getaran yang muncul saat energi tersimpan di dalam batuan terlepas dengan tiba-tiba. Energi itu merambat ke segala arah.
4. Getaran adalah gerak bolak-balik melalui titik keseimbangan. Seperti bandul ini, yang selalu kembali ke tengah.
5. Gelombang adalah perambatan energi melalui medium. Yang berjalan adalah energinya, bukan batunya. Tali bergerak, tetapi tidak ikut pindah.
6. Alat bernama seismograf mencatat getaran itu sebagai garis naik-turun. Dari catatan inilah ilmuwan tahu kapan dan seberapa kuat bumi bergoyang.
7. Gelombang P adalah gelombang longitudinal: partikelnya merapat dan merenggang searah rambatan. Gelombang ini paling cepat dan pertama terasa.
8. Gelombang S bergerak tegak lurus arah rambat. Gelombang permukaan merambat di permukaan bumi dan paling kuat mengguncang bangunan.
9. Kulit bumi terpecah menjadi lempeng-lempeng raksasa. Mereka bergerak sangat lambat, beberapa sentimeter per tahun, seperti kuku yang tumbuh.
10. Mantel bumi bukan lautan magma. Bebatuan di sana tetap padat, tetapi bisa mengalir sangat lambat dalam waktu geologis.
11. Gaya dan tekanan membuat batuan berubah bentuk. Selama tertahan, energi potensial elastis tersimpan di dalamnya, seperti penggaris yang dibengkokkan.
12. Ketika batuan tak lagi sanggup menahan tekanan, patahan bergeser dengan tiba-tiba. Energi terlepas, dan bumi berguncang. Itulah gempa tektonik.
13. Titik di dalam bumi tempat energi terlepas disebut fokus. Titik tepat di atasnya di permukaan disebut episentrum, biasanya paling kuat terasa.
14. Gelombang menjalar dari fokus ke segala arah. Sampai di permukaan, getarannya tercatat seismograf sebagai lonjakan garis.
15. Magnitudo menunjukkan ukuran gempa. Intensitas menunjukkan seberapa kuat guncangan dirasakan di suatu tempat. Satu gempa, dampak bisa berbeda-beda.
16. Saat tanah bergerak, benda di atasnya cenderung tetap diam. Itulah inersia. Karena itu buku bisa tertinggal saat mejanya bergeser.
17. Resonansi terjadi ketika frekuensi guncangan mendekati frekuensi alami bangunan. Getarannya bisa makin besar, seperti ayunan yang didorong berirama.
18. Gempa bawah laut bisa memicu tsunami jika dasar laut bergeser naik atau turun dan mengangkat air dalam jumlah besar. Namun tidak semua gempa bawah laut menghasilkan tsunami.
19. Jika sirene tsunami berbunyi, jangan menunggu. Segera bergerak ke tempat tinggi dengan tenang, tanpa berlarian dan tanpa kembali ke pantai.
20. Sebelum gempa, siapkan tas siaga: air, makanan ringan, senter, radio, kotak obat, peluit, masker, dan salinan dokumen penting.
21. Kenali dua hal: jalur keluar terdekat dan titik kumpul di lapangan terbuka. Latihan rutin membuat kita bergerak tanpa panik.
22. Benda lebih stabil bila bidang tumpunya lebar dan pusat massanya rendah. Lemari tinggi harus dipasang ke dinding agar tidak menimpa kita.
23. Peredam getaran menyerap sebagian energi guncangan. Bangunan dengan peredam dan struktur kuat bergoyang jauh lebih kecil, sehingga lebih aman.
24. Saat guncangan terasa: menunduk, berlindung di bawah meja yang kuat, dan berpegangan. Tiga langkah sederhana yang menyelamatkan.
25. Di luar ruangan, menjauhlah dari bangunan, tiang, dan kabel. Di dalam kendaraan, berhenti di tempat terbuka dan tetap memakai sabuk pengaman.
26. Setelah guncangan reda, keluar dengan tertib. Jangan berlari, jangan mendorong, dan jangan memakai lift. Setelah sampai, lakukan absensi.
27. Setelah gempa, periksa luka, matikan gas dan listrik bila aman, lalu dengarkan informasi dari radio resmi. Jangan masuk bangunan yang retak.
28. Tim penyelamat dan warga bekerja bersama. Bantuan kecil dari kita, seperti membawa air atau menenangkan teman, sangat berarti.
29. Arga dan Naya kini paham: gempa adalah pelepasan energi, dan kita bisa bersiap. Ilmu yang benar membuat kita lebih tenang, bukan lebih takut.
30. Gempa tidak bisa dicegah, tetapi kesiapan bisa kita bangun. Kenali ilmunya, siapkan tas siaga, dan latih langkah selamat. Mari kita siaga bersama!

---

## 9. IDENTITAS MUSIK (untuk komposer / library)

**Instrumentasi tetap:** piano modern, marimba, pizzicato strings, perkusi ringan (shaker, frame drum), synthesizer sinematik, bass lembut, orkestra petualangan.
**Tema utama:** motif 4 nada naik (C–E–G–A) yang muncul di klip 01, 12, 24, dan 30 sebagai tanda pengenal film.
**Larangan:** tanpa lirik, tanpa vokal, tanpa melodi yang menyerupai lagu terkenal, tanpa musik berhak cipta.

| Bagian | Tempo | Karakter |
|---|---|---|
| 01 Pembukaan | 110 BPM | Ceria, penasaran |
| 02 Gelombang | 100 BPM | Ilmiah, sedikit misterius |
| 03 Proses gempa | 80 → 120 BPM | Dramatis, membangun |
| 04 Dampak | 120 BPM | Waspada, tegang terkendali |
| 05 Mitigasi | 115 BPM | Aktif, optimistis |
| 06 Saat gempa | 128 BPM | Tegas, bersemangat |
| 07 Penutup | 90 BPM | Hangat, inspiratif |

---

*Dokumen ini siap dipakai: tempel prompt ke tool video, rekam narasi, susun musik, lalu sambung 30 klip menjadi film 10 menit.*
