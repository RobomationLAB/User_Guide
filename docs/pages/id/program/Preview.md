---
title: Pratinjau
---

# Pratinjau

**Pratinjau** adalah area untuk melihat **keadaan koneksi robot** dan membantu pemrograman robot lewat kode, kamera, dan konsol.  
Pratinjau terdiri atas tab **Keadaan koneksi robot · Simulasi 3D · Pratinjau Python · Kamera · Konsol**.  
Di bawah ini dijelaskan fungsi yang dapat Anda pakai di tiap tab.

## Keadaan koneksi robot {#robot-status}

<BlockImage module="program/Preview" id="robot-connected" /><br>

Di tab Koneksi Anda dapat melihat informasi robot yang sedang terhubung.   
Saat Anda mengeklik **Tampilkan Nilai Sensor Real-Time**, Anda dapat memantau nilai sensor robot secara waktu nyata lewat grafik atau angka.  

<BlockImage module="program/Preview" id="robot-sensor" /><br>

1. Anda dapat memilih sensor yang ingin dilihat; jenis sensor yang didukung berbeda-beda pada tiap robot.  
Sesuai sensor yang Anda pilih, cara menampilkan grafik dan data otomatis berubah agar cocok dengan nilai sensor itu. 

2. Anda dapat memilih setiap berapa detik nilai sensor dibaca atau direkam.  
Sesuai selang yang Anda pilih, waktu terpanjang untuk merekam data dan menampilkannya di grafik akan berbeda. 
3. Saat Anda mengarahkan tetikus ke grafik sensor, Anda dapat sekalian melihat nilai sensor pada saat itu. 
4. Mulai/hentikan perekaman: merekam data sensor. 
5. Ekspor: menyimpan data sensor yang direkam (.csv) dan gambar grafiknya (.png) sebagai berkas.  
Fungsi ini hanya dapat dipakai setelah data direkam. 
6. Tangkap layar: langsung menyimpan gambar grafik saat ini (.png).  
Anda dapat merekam perubahan nilai sensor lalu menyimpan berkas data yang direkam beserta gambar grafiknya sebagai berkas.    

<br>

## Simulasi 3D {#3d-simulator}

<BlockImage module="program/Preview" id="simulator" /><br>

Di tab Simulasi 3D, Anda dapat melihat robot yang ditambahkan ke program pada layar 3D dan menjalankan kode yang Anda tulis dengan robot virtual.  

Fitur ini hanya dapat dipakai **bila Anda menambahkan robot yang mendukung simulasi 3D ke program**.  

Bila belum menambahkan robot yang didukung, tab menampilkan layar pemberitahuan di bawah ini.  

<BlockImage module="program/Preview" id="simulator-empty" /><br>

Di sana Anda dapat melihat robot apa saja yang mendukung simulasi 3D dan menambahkannya lewat menu [**Robot**](Menu#robot).  
Produk yang mendukung simulasi 3D akan ditambahkan secara bertahap.  

Simulasi 3D bekerja sebagai berikut.  

- Saat Anda menekan tombol **Jalankan**, robot di layar 3D bergerak sesuai kode Anda.  
Meski robot sungguhan belum tersambung, gerakannya tetap bisa diperiksa lebih dulu di layar 3D; bila robot sungguhan tersambung, robot sungguhan dan robot di layar 3D bergerak bersama.
- Bila Anda menambahkan beberapa unit robot yang sama, pada daftar **Robot** Anda dapat memilih robot mana yang ditampilkan di layar. (misalnya RaccoonBot [0], RaccoonBot [1])
- Menekan ikon **buka di jendela baru** di kanan daftar robot akan menampilkan simulator lebih besar di jendela terpisah.  
Keadaan simulasi dan sudut pandang tetap berlanjut saat dipindah ke jendela baru; menekan lagi ikon di tempat yang sama atau menutup jendela baru akan mengembalikannya ke layar tab.  
Selama kode berjalan, jendela tidak dapat dipindahkan.
- Bila Anda menyeret batas kiri area pratinjau untuk melebarkannya, layar 3D ikut membesar.

※ Simulasi 3D hanya mendukung bahasa Korea dan bahasa Inggris.  
Bila dibuka lewat **buka di jendela baru**, tampilannya dalam **bahasa Korea** jika [**bahasa**](Menu#settings-language) program adalah bahasa Korea, dan dalam **bahasa Inggris** untuk bahasa lainnya.

※ Tab Simulasi 3D disediakan baik di **editor blok** maupun di **editor Python**.

<br>

## Pratinjau Python {#python-preview}

<BlockImage module="program/Preview" id="python-preview" /><br>

Di Pratinjau Python Anda dapat melihat secara waktu nyata bagaimana penambahan atau penghapusan blok diubah menjadi kode **Python**.  
Sambil melihat bagaimana blok diubah menjadi kode, Anda dapat mempelajari sintaks pemrograman dengan lebih mudah. 

※ Pratinjau Python hanya tersedia di **penyunting pemrograman blok**.  
Di penyunting Python, pengguna menulis kodenya sendiri sehingga pratinjau tidak disediakan.

<br>

## Kamera {#camera}

<BlockImage module="program/Preview" id="camera" /><br>

Di tab Kamera Anda dapat melihat tampilan kamera yang terhubung ke komputer secara waktu nyata.  

Fungsi ini hanya aktif **bila Anda sudah menambahkan modul ekstensi yang memakai kamera ke program**, dan sebuah modul kamera dibuat di tab Kamera.  
Pada tiap modul kamera Anda dapat melakukan hal berikut:

- Memilih salah satu kamera yang tersedia di komputer saat ini untuk menampilkan gambarnya.
- Memakai tombol **Nyala / Mati** untuk menampilkan atau menghentikan tampilan kamera.
- Mengubah **resolusi kamera**.

<br>

## Konsol {#console}

Di tab Konsol Anda dapat memantau secara waktu nyata pesan log (Log) dan grafik (Scope) yang dikeluarkan selama program berjalan.  
Tab ini dipakai untuk penelusuran galat, pemantauan nilai sensor, dan analisis berbasis grafik.  

### Log {#console-log}
Dengan blok **log tag**, Anda dapat menampilkan teks atau nilai angka beserta tag yang ditentukan ke area log konsol.   

<BlockImage module="program/Preview" id="console-log" /><br>


### Grafik {#console-scope}

Dengan blok **grafik tag**, Anda dapat menyajikan nilai angka per tag sebagai **grafik waktu nyata**.  
Anda dapat mengatur nilai minimum, nilai maksimum, dan warna grafik untuk memantau perubahan nilai yang Anda inginkan secara visual. 

<BlockImage module="program/Preview" id="console-scope" /><br>
