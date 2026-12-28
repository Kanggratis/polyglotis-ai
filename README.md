# Polyglotis AI — source snapshot v36

Snapshot source aplikasi **Polyglotis AI** versi 36 (app Wabi, app_id 175dd9de0018e36385724108), di-export apa adanya dari Wabi agar bisa didownload dari GitHub sebagai ZIP atau di-clone. Snapshot ini menggantikan snapshot v33 (commit eb074d8).

> **Penting — bukan APK / bukan app offline jadi**
> Repo ini berisi source code Wabi (TypeScript/TSX + CSS). Source ini memakai import khusus Wabi: `$sdk` dan `$wabi-web-components`. Karena itu file-file ini **tidak bisa langsung dipasang sebagai APK, tidak bisa dijalankan offline sebagai app mandiri, dan tidak bisa di-build tanpa lingkungan Wabi SDK** tempat komponen dan runtime tersebut tersedia.
>
> Yang bisa dilakukan dari GitHub: download ZIP / clone repo untuk membaca, mengarsipkan, atau memindahkan source ke lingkungan Wabi SDK untuk di-build ulang. Mengubahnya menjadi APK offline yang berdiri sendiri memerlukan pekerjaan terpisah (mengganti semua import `$sdk` / `$wabi-web-components` dan menyediakan runtime penggantinya). Portingan web + APK mandiri dari versi ini dibuat terpisah dan dikirim sebagai file siap pakai.

## Isi repo

Source saja — tidak ada data pribadi (sesi rekaman / study set tersimpan di Store aplikasi tidak ikut di-export).

| File | Keterangan |
|---|---|
| `business-logic.ts` | Logika skor bicara, bunyi pengucapan otomatis (“Bunyi kira-kira”), dan helper latihan |
| `types/index.ts` | Tipe data: RecordingSession, StudySet, VocabItem, DialogueLine |
| `store/index.ts` | Store aplikasi (sesi, study set, bahasa target, kecepatan) |
| `store/migrations/index.ts` | Migrasi Store v0 → v1 |
| `web/languages.ts` | Daftar 140+ bahasa target A–Z, paket frasa per bahasa, builder 10 unit percakapan (digabung dari `conversation-units-data.ts`), pinyin & respelling Mandarin |
| `web/conversation-units-data.ts` | Data teks terlokalisasi 10 unit percakapan dua orang untuk semua bahasa berpaket prioritas — 42 baris per bahasa dalam aksara bahasa target, dengan Pronounced like per bahasa (Chinese: pinyin standar + respelling) |
| `web/fonts.ts` | Definisi font |
| `web/screens/HomeScreen.tsx` | Layar utama Polyglotis AI (Belajar, Latihan/Builder, Tantangan, Panggilan, Profil) |
| `web/screens/ConversationUnits.tsx` | Seksi Belajar: 10 unit percakapan dua orang per topik, dengar percakapan penuh, dengar per baris, latihan per baris |
| `web/screens/index.tsx` | Entry layar |
| `web/styles/index.css` | Stylesheet |

## Fitur v36

- Pilihan bahasa target urut abjad A–Z (Inggris ditandai “prioritas”), konten latihan benar-benar berubah mengikuti bahasa yang dipilih.
- Tab Belajar: kartu Pengenalan (presenter tutor AI Sarah dengan subtitle dua bahasa + tombol terjemahan), lalu **10 unit percakapan dua orang** (Maya/Rian): 1 Greetings & Introduction, 2 Favorite Food, 3 Asking for Help, 4 Daily Routine, 5 Family, 6 Hobbies, 7 Travel & Asking Directions, 8 Restaurant & Ordering Food, 9 Shopping, 10 Weekend Plans. Tiap baris berisi teks bahasa target dalam aksaranya sendiri, arti Indonesia, dan Pronounced like; tombol dengar per baris dan dengar percakapan penuh; ketuk baris membuka panel latihan rekam/replay/dikte/skor. Chinese Simplified dan Chinese Traditional tersedia sebagai pilihan terpisah (aksara Han berbeda), masing-masing dengan pinyin standar setelah aksara Han plus respelling mudah (aturan: pinyin `b` dibaca p, `p` dibaca ph, `d` dibaca t, `t` dibaca th). Unit yang sama tersedia penuh di semua bahasa berpaket prioritas — termasuk Vietnamese, Melayu/Malaysia, Russian, dan Korean. Bahasa di luar paket prioritas menampilkan “belum tersedia” + “Buat di Builder”, bukan teks Inggris yang menyamar sebagai bahasa target.
- Daftar frasa tunggal “Paket Inggris Prioritas” versi lama (yang teksnya bertumpuk) dan banner Polyglotis PRO sudah dihapus sejak v35 dan digantikan unit-unit di atas.
- Tab Latihan: topik Introduction & Free Topics, Builder study set buat sendiri — judul pembicaraan, topik, Pembicara 1 & 2, lalu percakapan 2 orang. Setiap baris: input **Kosakata** → bunyi pengucapan muncul otomatis (“Bunyi kira-kira” fonetis) → translation dengan pemilih bahasa A–Z → tombol “Latihan baris ini” untuk langsung latihan.
- Tab Tantangan: Spin memilih frasa acak; “Mulai latihan frasa ini” membuka panel rekam langsung di tab Tantangan dengan baris “Pronounced like: …”. Untuk Chinese: hanzi, lalu pinyin bertanda nada, lalu respelling mudah (aturan: pinyin `b` dibaca p, `p` dibaca ph, `d` dibaca t, `t` dibaca th).
- Tab Panggilan: kartu tutor Sarah dengan salam TTS mengikuti bahasa target.
- Tab Profil: statistik, pemilih bahasa UI dan bahasa target, daftar sesi tersimpan.
- Rekaman mikrofon asli, putar ulang dengan kecepatan 0,5x–2x, mode simulasi 5 detik, dikte suara, dan skor bicara 0–100 dengan feedback (di bawah 60: nada kurang jelas; 60–84: nada sudah pas, bisa ditingkatkan; 85+: mirip native speaker). Skor prototipe dihitung dari dikte vs teks latihan, tempo durasi, dan kejernihan gelombang rekaman — tanpa dikte yang cocok skor dibatasi di 84; simulasi tidak dinilai.
- Catatan TTS di app Wabi: `speak()` pada SDK saat ini tidak punya parameter bahasa, jadi tombol dengar membacakan teks yang sudah terlokalisasi penuh dengan perilaku TTS bawaan; pemaksaan locale TTS tidak diklaim terverifikasi. Dikte memakai kode bahasa target.
- Audio rekaman asli tidak disimpan permanen; yang disimpan hanya sesi (teks, durasi, kecepatan, mode, skor).

## Catatan lisensi / penggunaan

Source snapshot hasil pengembangan di Wabi untuk pemilik repo. Belum ada file LICENSE. Bila ingin membagikan atau membuka source ini untuk umum, tambahkan LICENSE yang sesuai terlebih dahulu.
