VISUALART QUEST — PANDUAN PENGGUNAAN
===================================

KEPERLUAN
- Komputer Windows / macOS / Linux
- Google Chrome, Microsoft Edge atau Firefox
- Visual Studio Code (untuk melihat dan mengubah kod)

CARA MENJALANKAN GAME
1. Extract fail ZIP ini.
2. Buka Visual Studio Code.
3. Pilih File > Open Folder.
4. Pilih folder VisualArt-Quest yang telah diextract.
5. Untuk cara paling mudah, buka folder tersebut menggunakan File Explorer.
6. Double-click index.html dan pilih Chrome / Edge.

CARA RUN MELALUI LIVE SERVER (PILIHAN)
1. Dalam VS Code, buka Extensions (Ctrl + Shift + X).
2. Cari "Live Server" dan install.
3. Buka index.html.
4. Klik kanan > Open with Live Server.

NOTA OFFLINE
- HTML, CSS dan JavaScript permainan berfungsi secara offline.
- Markah dan kemajuan disimpan dalam LocalStorage pada browser/peranti yang sama.
- Fungsi naratif suara menggunakan text-to-speech yang tersedia pada browser/peranti.
- Font web akan menggunakan font sistem jika internet tiada.
- Jangan padam data laman / browser jika mahu mengekalkan kemajuan.

FAIL UTAMA
- index.html : struktur skrin permainan
- style.css  : reka bentuk dan paparan responsif
- script.js  : navigasi, kuiz, markah, pencapaian dan simpanan

Nota kandungan:
Kandungan seni dan soalan dalam versi pertama ini ialah bahan contoh pembelajaran. Sila semak dan sesuaikan dengan silibus, tahap murid dan objektif tugasan anda sebelum digunakan secara rasmi.

KEMAS KINI REKA BENTUK
- Warna dan panel diperhalus mengikut mockup asal.
- Ilustrasi vektor tempatan dimasukkan untuk paparan luar talian.
- Aset SVG berada dalam folder assets/.
\nSISTEM GAMEPLAY TAMBAHAN\n- HUD RPG: XP, syiling, nyawa dan level pemain.\n- Ganjaran XP/syiling apabila menyelesaikan dunia dan kuiz.\n- Mini-game Cabaran Cari Motif dengan ganjaran.\n- Kemajuan RPG disimpan dalam LocalStorage browser.\n
KEMAS KINI PROFIL PELAJAR DAN GALERI ULANG KAJI
- Pada skrin mula, pelajar masukkan nama dan boleh muat naik gambar profil.
- Gambar profil boleh ditukar atau dibuang di halaman Profil.
- Galeri mengikut kategori hanya dibuka selepas stage berkaitan diselesaikan.
- Syarat selesai stage: sekurang-kurangnya 2 daripada 3 jawapan kuiz betul.
- Item galeri yang dibuka memaparkan nota, fakta dan soalan ulang kaji.
- Profil dan gambar disimpan secara lokal pada browser/peranti yang digunakan; tiada akaun awan atau penyegerakan antara peranti.

KEMAS KINI STAGE DAN STORYLINE
- Setiap stage mempunyai ilustrasi latar SVG tersendiri: tradisional, moden, kontemporari dan digital.
- Ilustrasi ditukar secara automatik apabila pelajar memilih stage.
- Cutscene/storyline menggunakan latar yang sepadan dengan stage.
- Setiap storyline mempunyai tajuk bab dan dialog Ayu berdasarkan kandungan pembelajaran.
- Halaman login pelajar dikekalkan: nama pelajar wajib diisi, gambar profil pilihan.

PEMBAIKAN ALIRAN MASUK PELAJAR
- Tiada halaman login atau pop-up login. Nama pelajar diisi terus pada halaman utama sebelum mula.
- Nama yang dimasukkan memulihkan progress tersimpan bagi nama tersebut dalam browser/peranti yang sama.
- Sapaan watak Ayu pada dashboard berubah mengikut nama pelajar.

KEMAS KINI PLAYER HUB
- Sebelum nama dimasukkan, halaman hanya memaparkan hero/splash; header, HUD dan navigasi disembunyikan.
- Selepas nama dimasukkan, pelajar mengakses dashboard, profil, peta, galeri dan kedai ganjaran.
- Kedai ganjaran menebus XP: 50, 100 dan 150 XP; XP ditolak dan item hanya boleh ditebus sekali.
- XP, level, syiling, cabaran mini dan ganjaran kini disimpan mengikut nama pelajar dalam browser/peranti sama.
- Peta menggunakan laluan bertitik dan node bulat untuk menunjukkan perjalanan empat dunia.


PIXEL ART ADVENTURE UI UPDATE
- Splash screen uses the pixel-art visual concept as a background.
- Student name input and Start button are real HTML controls placed in an opaque panel.
- Map illustration is shown separately from the clickable stage controls.
- Four stage buttons are placed in a dedicated 2x2 grid BELOW the map image, so controls do not overlap the map artwork.
- Stage buttons update lock/completion states from the student's saved progress.
- A small pixel marker animates between stage selections.
- Existing story, lessons, quizzes, gallery revision, profile, XP and reward shop remain in the project.
- Offline use: open index.html directly or use VS Code Live Server; localStorage stores progress in the same browser/device.


FINAL UI / BUTTON FUNCTIONALITY PASS
- Splash artwork has its baked-in name field, start button, speaker and settings icons removed from the visual area; the real name input and start button are HTML controls.
- Map stage controls are transparent, keyboard-accessible HTML buttons aligned to the four illustrated stage plaques. They do not sit over one another.
- The map's illustrated home icon has a real clickable home hotspot.
- Stage status labels update to MULA / BUKA / TERKUNCI / SELESAI based on saved progress.
- Navigation buttons use the shared data-go handler; stage, quiz, profile, gallery, reward, motif, review and reset actions have dedicated handlers.
- Music toggle now plays/stops a simple synthesized chiptune loop; sound toggle controls quiz feedback tones.
- Added a Pencapaian menu entry so that screen can be opened.
- JavaScript syntax checked with Node. A full browser interaction test could not be completed in this environment, so please run through the included checklist in the target browser.


KEMAS KINI V11 - MAP HUD & AUDIO
- Removed the baked-in star and coin counters from the map artwork.
- Removed the duplicate star/coin progress overlay from the map HTML.
- Reworked the splash screen: artwork stays in a correctly proportioned hero area; the name form and feature cards sit in a separate, tidy lower panel.
- Added front-page Kesan Bunyi and Muzik Latar buttons.
- Kesan Bunyi toggles UI sound effects. Muzik Latar toggles the synthesized chiptune loop.
- Settings toggles are synchronized with the front-page audio buttons.
- Sound is user-initiated (browser autoplay policy); music starts only after the learner presses its button.


KEMAS KINI V13 - FULL STORY MODE + OFFLINE REWARD VOUCHERS
1. Student enters their name, then a five-scene RPG-style prologue appears before the home screen.
2. Story mode includes chapter labels, speaker names, animated scene elements, floating gems, dialogue transitions, a progress bar, Next and Skip controls.
3. After the final scene (or Skip), the student enters the game home screen.
4. Reward Shop contains four real-world reward claim tickets: Food Coupon (250 XP), Stationery Set (200 XP), Notebook (300 XP), and Creative Art Set (400 XP).
5. Redeeming a reward deducts XP, creates a unique VAQ-XXXX-XXXX claim code, and stores it in the student's local profile.
6. Students can reopen their voucher from Kupon Saya and print the voucher to show a teacher or canteen staff member.
7. Voucher status is a local "pending teacher/canteen verification" claim. This offline build does not contact a canteen, verify stock, or automatically validate that a code has not been used on another device. The teacher must check and mark the physical handover manually.
8. Progress and vouchers are stored in the browser's localStorage, separated by student name on the same browser/device. Clearing browser data or switching devices does not sync the records.


KEMAS KINI V14 - STATUS PETA HIJAU
- Dunia yang telah dibuka tetapi belum diselesaikan kini memaparkan label hijau "✓ TERBUKA".
- Dunia yang telah diselesaikan memaparkan label hijau lebih terang "✓ SELESAI".
- Dunia yang belum dibuka kekal kelabu dengan label "TERKUNCI".
- Status dikemas kini secara automatik apabila peta dibuka semula.


KEMAS KINI V15 - DREAM SEQUENCE + CLEAN MAP ICONS
- Removed the embedded green play symbol and padlock symbols from the map artwork. Stage buttons remain clickable through the HTML hotspots.
- Map status text uses plain "TERKUNCI", "✓ TERBUKA", and "✓ SELESAI" without lock/play pictograms.
- After a student enters their name, an animated dream sequence plays: student sleeping, dream art bubble, glowing portal to VisualArt Quest, then the existing five-scene story mode.
- Dream sequence has a skip button and proceeds to the existing story prologue. It works offline using CSS animations and local assets.


KEMAS KINI V16 - WATAK PENEROKA LELAKI & AYU
- Added original pixel-art character portraits for the male student avatar (Peneroka) and Ayu (art guide).
- The existing Story Mode now displays both characters in the scene.
- Ayu is highlighted during her dialogue; the male Peneroka is highlighted during his mission and final dialogue; both appear together when the four art worlds are introduced.
- The Peneroka label automatically uses the active student's entered name.
- Character images are stored locally in assets/images, so the feature works offline.


VERSI 30 - PEMBAIKAN WATAK & VIDEO PEMBELAJARAN
- Betulkan pose Peneroka pada babak akhir supaya tidak merujuk fail imej yang tiada.
- Ayu menjadi watak utama yang bercakap dalam babak akhir.
- Tambah menu Video dengan empat kategori dunia seni.
- Guru boleh mencari video YouTube, menampal pautan, menyimpan dan pratonton video.
- Pautan disimpan dalam localStorage pelayar. Sambungan internet diperlukan untuk memainkan video.


KEMAS KINI V32 - NAVIGASI BAHARU
- Navigasi bawah ditukar kepada floating dock bertema ungu gelap dan emas.
- Tab aktif ditandakan dengan latar emas dan kemas kini automatik mengikut skrin.
- Navigasi responsif untuk desktop dan telefon, dengan ruang bawah kandungan bagi mengelakkan pertindihan.


KEMAS KINI V33 - ANIMASI POSE & PROFIL JANTINA
- Watak peneroka dalam dream sequence menggunakan sprite asal tiga pose dan bertukar pose secara automatik.
- Borang mula kini meminta nama dan jantina (Lelaki/Perempuan).
- Avatar lelaki menggunakan ilustrasi Peneroka lelaki; avatar perempuan menggunakan ilustrasi Ayu.
- Nama di cip pemain memaparkan inisial berdasarkan nama yang dimasukkan, bukan lagi AY tetap.
- Jantina dipaparkan pada header, HUD dan profil; pilihan disimpan bersama profil pelajar.
- Jantina boleh dikemas kini melalui halaman Profil. Profil lama yang tiada medan jantina akan menggunakan tetapan Lelaki sebagai nilai awal dan boleh ditukar.


V35 UPDATE — INTERNET VISUAL REFERENCES + SECRET STAGE
- Nota pembelajaran kini menggunakan imej rujukan Wikimedia Commons untuk setiap topik. Sambungan internet diperlukan untuk memuatkan foto tersebut.
- Kredit, sumber dan lesen imej dipaparkan bersama nota pembelajaran.
- Stage Rahsia “Empat Permata Seni” terbuka selepas empat stage utama diselesaikan.
- Kuiz gabungan mengandungi 5 soalan (satu atau lebih bagi setiap topik) dan memerlukan 4/5 jawapan betul untuk lulus.
- Rekod stage rahsia disimpan dalam profil pemain pada pelayar/peranti yang sama.

SUMBER IMEJ RUJUKAN
1. Malaysian Batik — Shubert Ciencia, CC BY 2.0: https://commons.wikimedia.org/wiki/File:Malaysian_Batik.jpg
2. Wood carving — Photo Dharma, CC BY 2.0: https://commons.wikimedia.org/wiki/File:011_Wood_Carving_(9048499984).jpg
3. “Something Else” abstract painting — Ben Vollers & Fons Heijnsbroek, CC0: https://commons.wikimedia.org/wiki/File:'Something_Else'_large_abstract_painting_on_canvas
4. Museum of Contemporary Art installation — Invertzoo, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Museum_of_Contemporary_Art,_La_Jolla,_2007.jpg
5. Digital art classroom — Wikideas1, CC0: https://commons.wikimedia.org/wiki/File:Digital_art_classroom.webp


VERSI 51 - KEMAS KINI
- Kod Ruang Guru: 2468
- Guru boleh tambah dan padam karya galeri selepas membuka Ruang Guru.
- Semua kupon ganjaran berharga 150 syiling setiap satu.
- Panel log masuk dipusatkan.
Nota: Kod guru ialah kawalan asas setempat pada peranti, bukan keselamatan akaun dalam talian.
