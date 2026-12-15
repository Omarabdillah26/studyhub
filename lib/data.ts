import type {
  Chapter,
  ExamQuestion,
  Flashcard,
  QuizSet,
  RecentActivity,
  Subject,
} from './types';

export const subjects: Subject[] = [
  {
    id: 'idd',
    name: 'Integrated Database Development',
    shortName: 'IDD',
    description:
      'MySQL lanjutan: query, join, transaksi, indexing, views, stored procedures, trigger, backup, dan migrasi.',
    color: 'blue',
    progress: 0,
  },
  {
    id: 'rdd',
    name: 'Relational Database Design',
    shortName: 'RDD',
    description:
      'DBMS, data model, ERD, relational algebra, anomaly, dan normalisasi 1NF–BCNF.',
    color: 'emerald',
    progress: 0,
  },
  {
    id: 'se',
    name: 'Rekayasa Perangkat Lunak',
    shortName: 'RPL',
    description:
      'Pengantar RPL, model proses, kualitas, CMM/ISO, hingga materi lanjut bab 5–9.',
    color: 'amber',
    progress: 0,
  },
  {
    id: 'sql',
    name: 'SQL / MySQL Fundamentals',
    shortName: 'SQL',
    description:
      'Laragon, instalasi MySQL, membuat database dan tabel, constraint, dan kuis Bab 1–2.',
    color: 'rose',
    progress: 0,
  },
];

export const chapters: Chapter[] = [
  {
    id: 'idd-1',
    subjectId: 'idd',
    number: 1,
    title: "Query, Agregasi dan Filter Lanjut",
    summary: "WHERE, GROUP BY, HAVING, LIKE, LIMIT/OFFSET, COUNT, dan pola query pelaporan.",
    progress: 0,
    materials: [
      {
        id: 'idd-1-m1',
        title: "Pembahasan kuis Bab 3–5 (konsep)",
        kind: 'notes',
        duration: "25 min read",
        content: "Pembahasan Kuis Mahasiswa\nIDD — Bab 3, Bab 4, dan Bab 5\nDokumen ini berisi uraian konsep dan pembahasan. Tidak dicantumkan huruf opsi atau penandaan pilihan benar pada soal pilihan ganda.\nA. Pembahasan Pilihan Ganda\n1. Bab 3\nTopik: Urutan pemrosesan query WHERE, GROUP BY, HAVING, SELECT yang tepat?\nPembahasan: WHERE menyaring baris, GROUP BY membentuk grup, HAVING menyaring grup, lalu SELECT menghasilkan kolom keluaran.\n2. Bab 3\nTopik: Pola email LIKE '_a%@%.com' mencari email seperti apa?\nPembahasan: Underscore mewakili tepat satu karakter, persen mewakili nol atau lebih karakter. Karakter kedua harus a dan pola diakhiri .com.\n3. Bab 3\nTopik: Mengapa AVG(salary) > 4000000 tidak dapat ditempatkan di WHERE pada query ber-GROUP BY?\nPembahasan: WHERE dievaluasi sebelum agregasi. Kondisi atas hasil agregat per grup ditempatkan pada HAVING.\n4. Bab 3\nTopik: Untuk menampilkan halaman 4 dengan 15 record per halaman, sintaks LIMIT/OFFSET yang tepat?\nPembahasan: OFFSET = (halaman - 1) × ukuran halaman = (4 - 1) × 15 = 45.\n5. Bab 3\nTopik: Perbedaan COUNT(*) dan COUNT(phone_number)?\nPembahasan: COUNT(*) menghitung seluruh baris. COUNT(kolom) hanya menghitung nilai kolom yang tidak NULL.\n6. Bab 4\nTopik: Customers berisi 100 baris dan Orders 250 baris. SELECT * FROM Customers, Orders tanpa kondisi join menghasilkan berapa baris?\nPembahasan: Tanpa kondisi join terbentuk Cartesian product: 100 × 250 = 25.000 baris.\n7. Bab 4\nTopik: Pernyataan mana yang mencari karyawan dengan gaji di atas rata-rata departemennya?\nPembahasan: Subquery berkorelasi menggunakan dept_id baris luar untuk menghitung rata-rata departemen yang sama.\n8. Bab 4\nTopik: Perbedaan UNION dan UNION ALL?\nPembahasan: UNION menghapus baris duplikat; UNION ALL mempertahankan seluruh baris termasuk duplikat.\n9. Bab 4\nTopik: Pada LEFT JOIN, jika baris tabel kiri tidak punya pasangan di tabel kanan, kolom tabel kanan berisi?\nPembahasan: LEFT JOIN mempertahankan baris kiri dan mengisi kolom dari tabel kanan dengan NULL jika tidak ada pasangan.\n10. Bab 4\nTopik: Operator untuk menguji apakah suatu nilai sama dengan setidaknya satu nilai dari subquery multi-row?\nPembahasan: IN atau = ANY memeriksa kecocokan terhadap setidaknya satu nilai dalam kumpulan hasil subquery.\n11. Bab 5\nTopik: Jika SKU-100 sudah ada dan direferensikan orders dengan ON DELETE CASCADE, apa perilaku REPLACE INTO?\nPembahasan: REPLACE menghapus baris konflik lalu memasukkan baris baru. ON DELETE CASCADE dapat menghapus record child yang bergantung.\n12. Bab 5\nTopik: UPDATE tidak terindeks memunculkan ERROR 1175. Penyebab dan solusi langsung?\nPembahasan: Safe-update mode menolak UPDATE/DELETE tanpa kondisi key atau LIMIT yang diterima. Gunakan key terindeks atau nonaktifkan mode secara sadar untuk sesi.\n13. Bab 5\nTopik: Perbedaan TRUNCATE dan DELETE yang tepat?\nPembahasan: TRUNCATE diperlakukan sebagai DDL, mereset AUTO_INCREMENT, tidak menjalankan DELETE trigger per baris, dan menyebabkan implicit commit.\n14. Bab 5\nTopik: Transaksi: debit akun 1 sebesar 100; SAVEPOINT; kredit akun 2 sebesar 500; ROLLBACK TO SAVEPOINT; COMMIT. Hasilnya?\nPembahasan: Rollback ke savepoint membatalkan perubahan setelah savepoint dan mempertahankan perubahan sebelumnya; COMMIT mengesahkan sisa perubahan.\n15. Bab 5\nTopik: Dalam InnoDB REPEATABLE READ, A membaca $1000; B mengubah menjadi $1500 dan commit; A membaca lagi dalam transaksi yang sama. Apa yang dilihat A?\nPembahasan: Consistent read biasa di InnoDB REPEATABLE READ memakai read view yang konsisten sehingga pembacaan berikutnya tetap melihat snapshot yang sama.\nB. Pembahasan Esai\n1. Bab 3 — Digital Library Category & Publisher Summary\nPermasalahan: Gunakan tb_books(book_id,title,category,price,stock_quantity,publisher_id). Tulis query untuk mengelompokkan category dan publisher_id; menghitung jumlah judul, total stok, rata-rata harga; mengecualikan stock_quantity=0; dan memakai WITH ROLLUP untuk subtotal dan grand total.\nPembahasan: SELECT category, publisher_id, COUNT(*) AS total_titles,       SUM(stock_quantity) AS total_stock,       ROUND(AVG(price), 2) AS avg_priceFROM tb_booksWHERE stock_quantity <> 0GROUP BY category, publisher_id WITH ROLLUP;ROLLUP menghasilkan subtotal dan grand total. NULL pada kolom pengelompokan di baris ROLLUP menunjukkan level subtotal/total, walaupun NULL juga bisa merupakan nilai data asli.\n2. Bab 4 — E-Commerce Customer Spending\nPermasalahan: Buat solusi SQL untuk menampilkan pelanggan yang total belanjanya lebih dari $1,000 tetapi tidak pernah membeli kategori Electronics. Gunakan customers, orders, order_items, multi-table joins dan subqueries.\nPembahasan: Dengan asumsi products(product_id,category), customers(customer_id,customer_name), orders(order_id,customer_id), order_items(order_id,product_id,quantity,unit_price):SELECT c.customer_id, c.customer_name, s.total_spentFROM customers cJOIN ( SELECT o.customer_id, SUM(oi.quantity*oi.unit_price) AS total_spent FROM orders o JOIN order_items oi ON oi.order_id=o.order_id GROUP BY o.customer_id HAVING SUM(oi.quantity*oi.unit_price)>1000) s ON s.customer_id=c.customer_idWHERE NOT EXISTS ( SELECT 1 FROM orders oe JOIN order_items oi2 ON oi2.order_id=oe.order_id JOIN products p ON p.product_id=oi2.product_id WHERE oe.customer_id=c.customer_id AND p.category='Electronics');Subquery agregasi menghitung total belanja; NOT EXISTS mengecualikan pelanggan yang pernah membeli kategori Electronics.\n3. Bab 5 — Inventory UPSERT\nPermasalahan: Feed stok dari 50 gudang: jika SKU ada, tambahkan stok dan update last_sync_time; jika baru, insert. Buat DDL, query ON DUPLICATE KEY UPDATE, lalu bandingkan dengan REPLACE INTO dan risiko ON DELETE CASCADE.\nPembahasan: CREATE TABLE central_inventory ( sku VARCHAR(50) PRIMARY KEY, supplier_code VARCHAR(50) NOT NULL, stock_quantity INT NOT NULL DEFAULT 0, last_sync_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;INSERT INTO central_inventory (sku,supplier_code,stock_quantity,last_sync_time)VALUES ('SKU-001','SUP-01',10,CURRENT_TIMESTAMP) AS incomingON DUPLICATE KEY UPDATE stock_quantity=central_inventory.stock_quantity+incoming.stock_quantity, supplier_code=incoming.supplier_code, last_sync_time=CURRENT_TIMESTAMP;REPLACE menghapus baris lama yang konflik lalu memasukkan baris baru. ON DELETE CASCADE dapat menghapus baris order_items yang merujuk baris lama. UPSERT mempertahankan baris induk.\n4. Bab 5 — Banking Funds Transfer & ACID\nPermasalahan: Bank memproses 10.000 transfer per menit. Jelaskan transaksi debit-kredit dengan START TRANSACTION, validasi CHECK, UPDATE, COMMIT/ROLLBACK; peran Redo/Undo Log; dan pencegahan deadlock saat transfer dua arah.\nPembahasan: Debit dan kredit harus berada dalam satu transaksi InnoDB. Validasi saldo dilakukan sebelum debit; kedua UPDATE di-COMMIT hanya jika semua langkah berhasil. Jika validasi/operasi gagal, ROLLBACK. CHECK membantu menjaga aturan nilai tetapi bukan pengganti validasi bisnis.Redo Log membantu pemulihan perubahan committed (durability); Undo Log menyimpan informasi untuk membatalkan perubahan yang belum committed (atomicity/rollback). Deadlock dapat terjadi bila transaksi mengunci akun dengan urutan berbeda. Kunci akun dalam urutan konsisten, misalnya account_id menaik, gunakan transaksi singkat, dan retry saat deadlock.\n5. Bab 5 — Multi-Tenant Deletion & Audit Trail\nPermasalahan: Aplikasi SaaS menghapus tenant tidak aktif tetapi menyimpan transaksi historis 7 tahun. Jelaskan Soft Deletes dibanding hard DELETE; buat pola INSERT INTO ... SELECT untuk arsip sebelum DELETE; analisis ON DELETE SET NULL dan RESTRICT.\nPembahasan: Soft delete menandai data tidak aktif tanpa menghapus record sehingga pemulihan dan audit lebih mudah. Aplikasi perlu memfilter record terhapus dari tampilan operasional.Arsipkan terlebih dahulu dengan INSERT INTO tenant_archives(kolom...) SELECT kolom... FROM tenants t JOIN ... WHERE kondisi tenant tidak aktif; setelah arsip sukses, lakukan DELETE dengan filter target sama dalam transaksi yang sesuai.SET NULL mempertahankan baris anak tetapi menghapus referensi induk. RESTRICT mencegah penghapusan induk selama masih ada baris anak. Kebijakan harus menjaga identitas tenant dan keterlacakan transaksi selama retensi.",
      },
    ],
  },
  {
    id: 'idd-2',
    subjectId: 'idd',
    number: 2,
    title: "Join, Subquery dan Manipulasi Data",
    summary: "JOIN, UNION, EXISTS, UPSERT, transaksi ACID, dan isolation REPEATABLE READ.",
    progress: 0,
    materials: [
      {
        id: 'idd-2-m1',
        title: "Simulasi 40 soal IDD — bagian join dan DML",
        kind: 'exercise',
        duration: "40 soal",
        content: "SIMULASI MODUL TEST IDD\n40 Soal Pilihan Ganda • Pembahasan Dosen dan Kunci Jawaban\nPetunjuk\nPilih satu jawaban yang paling tepat untuk setiap soal. Setiap soal memiliki satu jawaban benar. Total terdapat 40 soal pilihan ganda.\nDokumen ini merupakan pegangan dosen. Jawaban benar ditandai pada pilihan dan dicantumkan kembali pada bagian kunci setiap soal.\nSoal dan Pembahasan\n1. Sebuah aplikasi membutuhkan penyimpanan data relasional dengan tabel yang saling terhubung melalui primary key dan foreign key. Pernyataan yang paling tepat mengenai MySQL adalah ...\nA. MySQL merupakan sistem operasi yang menyediakan layanan penyimpanan file.\nB. MySQL merupakan RDBMS yang mengelola data dalam tabel relasional dan mendukung relasi antartabel.\nC. MySQL hanya dapat digunakan untuk menyimpan data berbentuk dokumen JSON tanpa struktur tabel.\nD. MySQL merupakan antarmuka grafis untuk menggantikan SQL.\nKunci: B\nPembahasan: MySQL adalah Relational Database Management System (RDBMS). Data diorganisasikan dalam tabel yang dapat dihubungkan melalui primary key dan foreign key.\n2. Dalam arsitektur MySQL Server, komponen yang bertugas mengevaluasi jalur eksekusi dan memilih rencana query adalah ...\nA. Connection Layer\nB. SQL Parser\nC. Query Optimizer\nD. Pluggable Storage Engine\nKunci: C\nPembahasan: Query Optimizer berada pada SQL Layer dan mengevaluasi alternatif jalur eksekusi untuk menghasilkan execution plan.\n3. Sebuah komputer menjalankan MySQL dari Laragon, tetapi koneksi gagal karena port 3306 sudah digunakan instalasi MySQL lain. Tindakan awal yang paling tepat adalah ...\nA. Menghapus seluruh database pada Laragon\nB. Memeriksa proses yang menggunakan port 3306 dan mengatur port/service agar tidak konflik\nC. Mengganti semua tabel menjadi MyISAM\nD. Menjalankan SELECT tanpa koneksi ke server\nKunci: B\nPembahasan: MySQL secara default menggunakan TCP port 3306. Port conflict dapat menyebabkan server gagal melakukan bind, sehingga proses dan konfigurasi port perlu diperiksa.\n4. Seorang administrator ingin menjalankan perintah SQL berulang pada server Linux tanpa antarmuka grafis. Antarmuka yang paling sesuai adalah ...\nA. HeidiSQL Data Grid\nB. MySQL Command Line Interface (CLI)\nC. Database Tree View\nD. Laragon Virtual Host\nKunci: B\nPembahasan: CLI merupakan antarmuka berbasis teks yang dapat digunakan pada server headless dan mendukung otomasi melalui perintah.\n5. Tim pengembang ingin menyimpan karakter multibahasa dan emoji pada kolom teks MySQL. Pilihan character set yang direkomendasikan pada materi adalah ...\nA. ascii\nB. latin1\nC. utf8mb3\nD. utf8mb4\nKunci: D\nPembahasan: utf8mb4 mendukung rentang UTF-8 penuh hingga empat byte, termasuk karakter internasional dan emoji.\n6. Sebuah database akademik akan dibuat agar aman dijalankan berulang kali oleh script deployment. Perintah yang paling tepat adalah ...\nA. CREATE DATABASE db_akademik;\nB. CREATE DATABASE IF NOT EXISTS db_akademik;\nC. ALTER TABLE db_akademik;\nD. SHOW DATABASE db_akademik;\nKunci: B\nPembahasan: CREATE DATABASE IF NOT EXISTS mencegah error ketika database dengan nama yang sama telah tersedia.\n7. Kolom kode_produk harus selalu terisi dan tidak boleh memiliki nilai duplikat. Kombinasi constraint yang paling tepat adalah ...\nA. DEFAULT dan CHECK\nB. NOT NULL dan UNIQUE\nC. AUTO_INCREMENT dan DEFAULT\nD. FOREIGN KEY dan NULL\nKunci: B\nPembahasan: NOT NULL mencegah nilai kosong/NULL, sedangkan UNIQUE memastikan nilai pada kolom tidak duplikat.\n8. Tabel detail_pesanan menyimpan pesanan_id yang harus merujuk ke tabel pesanan. Constraint yang menjaga keterkaitan tersebut adalah ...\nA. CHECK\nB. DEFAULT\nC. FOREIGN KEY\nD. AUTO_INCREMENT\nKunci: C\nPembahasan: Foreign key menjaga referential integrity dengan memastikan nilai pada kolom anak merujuk pada key yang valid di tabel induk.\n9. Sebuah kolom menyimpan harga dengan dua angka di belakang koma dan nilai yang cukup besar. Tipe data yang paling tepat adalah ...\nA. FLOAT(3)\nB. DECIMAL(12,2)\nC. DATE\nD. VARCHAR(12)\nKunci: B\nPembahasan: DECIMAL menyimpan angka desimal dengan presisi tetap, sehingga sesuai untuk nilai keuangan seperti harga.\n10. Apa dampak penting operasi DDL seperti CREATE TABLE atau ALTER TABLE terhadap transaksi aktif pada MySQL sebagaimana dijelaskan dalam materi?\nA. Selalu disimpan sebagai SAVEPOINT\nB. Otomatis melakukan commit terhadap transaksi yang sedang berjalan\nC. Selalu dapat dibatalkan dengan ROLLBACK\nD. Hanya mengubah data pada session tanpa memperbarui metadata\nKunci: B\nPembahasan: Materi menjelaskan bahwa operasi DDL secara otomatis melakukan commit dan memperbarui data dictionary MySQL.\n11. Tabel tb_books memiliki kolom title, category, price, dan stock_quantity. Admin hanya membutuhkan judul dan harga buku, bukan seluruh kolom. Praktik query yang paling tepat adalah ...\nA. SELECT * FROM tb_books;\nB. SELECT title, price FROM tb_books;\nC. SELECT title, price, category, stock_quantity FROM tb_books;\nD. SHOW COLUMNS FROM tb_books;\nKunci: B\nPembahasan: Column projection mengambil hanya kolom yang diperlukan. Materi menyarankan menghindari SELECT * pada query produksi untuk mengurangi I/O, penggunaan RAM, dan transfer data.\n12. Admin ingin menampilkan produk dengan harga antara 50.000 dan 100.000 termasuk kedua batas nilai. Operator yang tepat adalah ...\nA. LIKE\nB. BETWEEN\nC. IS NULL\nD. NOT IN\nKunci: B\nPembahasan: BETWEEN digunakan untuk memeriksa rentang nilai dan mencakup batas bawah serta batas atas.\n13. Sebuah query perlu mencari pelanggan yang nomor teleponnya belum diisi. Kondisi yang benar adalah ...\nA. phone = NULL\nB. phone <> NULL\nC. phone IS NULL\nD. phone LIKE NULL\nKunci: C\nPembahasan: NULL harus diperiksa menggunakan IS NULL atau IS NOT NULL, bukan operator kesetaraan biasa.\n14. Tabel transaksi menyimpan banyak baris. Admin ingin menghitung jumlah transaksi yang memiliki nilai customer_id terisi. Fungsi agregat yang tepat adalah ...\nA. COUNT(customer_id)\nB. SUM(customer_id)\nC. AVG(customer_id)\nD. MAX(customer_id)\nKunci: A\nPembahasan: COUNT(column) menghitung baris ketika nilai kolom tersebut bukan NULL. Berbeda dengan COUNT(*) yang menghitung seluruh baris.\n15. Sebuah laporan hanya menampilkan kategori yang total penjualannya lebih dari Rp25.000.000 setelah proses pengelompokan. Klausa yang digunakan untuk menyaring hasil agregasi adalah ...\nA. WHERE\nB. ORDER BY\nC. HAVING\nD. LIMIT\nKunci: C\nPembahasan: HAVING melakukan filtering terhadap kelompok setelah GROUP BY dan agregasi dijalankan.\n16. Tabel customers berisi seluruh pelanggan dan tabel orders berisi pesanan. Laporan harus menampilkan semua pelanggan termasuk pelanggan yang belum pernah memesan. Jenis join yang paling tepat adalah ...\nA. INNER JOIN\nB. LEFT JOIN\nC. CROSS JOIN\nD. SELF JOIN\nKunci: B\nPembahasan: LEFT JOIN mempertahankan seluruh baris dari tabel kiri. Kolom tabel kanan akan bernilai NULL jika tidak ada pasangan.\n17. Dua tabel masing-masing memiliki 4 dan 6 baris. Jika dilakukan CROSS JOIN tanpa kondisi tambahan, berapa baris hasil Cartesian Product?\nA. 10\nB. 12\nC. 24\nD. 46\nKunci: C\nPembahasan: Cartesian Product menghasilkan m × n kombinasi. Dengan 4 dan 6 baris, hasilnya 24 baris.\n18. Tabel employees memiliki kolom manager_id yang merujuk kembali ke employee_id pada tabel yang sama. Teknik join yang sesuai untuk menampilkan nama pegawai dan nama manajernya adalah ...\nA. CROSS JOIN\nB. SELF JOIN\nC. UNION\nD. RIGHT JOIN tanpa kondisi\nKunci: B\nPembahasan: Self join menggabungkan sebuah tabel dengan dirinya sendiri menggunakan alias berbeda, cocok untuk struktur hierarki seperti pegawai dan manajer.\n19. Sebuah query perlu memilih pelanggan yang pernah memiliki setidaknya satu pesanan, tanpa perlu mengambil detail pesanan. Predikat subquery yang secara langsung menguji keberadaan baris adalah ...\nA. EXISTS\nB. BETWEEN\nC. ROLLUP\nD. DISTINCT\nKunci: A\nPembahasan: EXISTS menguji apakah subquery menghasilkan setidaknya satu baris dan tepat untuk conditional existence check.\n20. Dua query menghasilkan daftar kode pelanggan dari sumber berbeda. Hasil perlu digabungkan dan duplikasi dihilangkan. Operator yang tepat adalah ...\nA. UNION ALL\nB. UNION\nC. CROSS JOIN\nD. INTERSECT ALL\nKunci: B\nPembahasan: UNION menggabungkan result set yang kompatibel dan menghilangkan duplikasi. UNION ALL mempertahankan duplikasi.\n21. Sistem menerima 500 baris data inventori dalam satu batch. Pendekatan INSERT yang dapat mengurangi overhead dibanding menjalankan 500 perintah terpisah adalah ...\nA. Menjalankan multi-row INSERT\nB. Menggunakan DROP TABLE\nC. Menggunakan SELECT DISTINCT\nD. Menjalankan satu INSERT per koneksi baru\nKunci: A\nPembahasan: Multi-row INSERT memasukkan banyak baris dalam satu statement sehingga mengurangi overhead transaksi dan jaringan.\n22. Sebuah proses sinkronisasi stok harus memperbarui jumlah stok jika SKU sudah ada, atau memasukkan baris baru jika SKU belum ada. Pola MySQL yang sesuai adalah ...\nA. REPLACE DATABASE\nB. ON DUPLICATE KEY UPDATE\nC. TRUNCATE ON UPDATE\nD. ALTER TABLE IF EXISTS\nKunci: B\nPembahasan: ON DUPLICATE KEY UPDATE menangani konflik unique/primary key dengan memperbarui baris yang sudah ada tanpa menghapus lalu membuat ulang baris.\n23. Tabel products memiliki parent row yang dirujuk order_items dengan ON DELETE CASCADE. Apa risiko menggunakan REPLACE INTO pada SKU yang sudah ada?\nA. Hanya mengganti nama kolom produk\nB. Menghapus baris lama terlebih dahulu sehingga dapat memicu cascade pada baris anak, lalu memasukkan baris baru\nC. Selalu mengabaikan duplicate key\nD. Mengubah foreign key menjadi nullable\nKunci: B\nPembahasan: REPLACE INTO secara semantik menghapus baris yang konflik kemudian memasukkan baris baru. Penghapusan dapat memicu aksi foreign key ON DELETE CASCADE.\n24. Sebuah transaksi transfer dana sudah mengurangi saldo rekening A, tetapi proses penambahan saldo rekening B gagal. Agar perubahan pertama tidak tertinggal, perintah yang tepat adalah ...\nA. COMMIT\nB. ROLLBACK\nC. SAVEPOINT tanpa rollback\nD. ANALYZE TABLE\nKunci: B\nPembahasan: ROLLBACK membatalkan perubahan dalam transaksi yang belum di-commit sehingga proses bersifat all-or-nothing.\n25. Dua transaksi berjalan pada InnoDB dengan isolation level REPEATABLE READ. Transaksi A membaca saldo 1.000. Transaksi B mengubah saldo menjadi 1.500 dan commit. Ketika transaksi A membaca ulang baris yang sama dalam transaksi yang sama, hasil yang diharapkan menurut materi adalah ...\nA. 1.500 karena semua commit langsung terlihat\nB. 1.000 karena consistent read menggunakan snapshot MVCC\nC. NULL karena baris otomatis terkunci permanen\nD. 2.500 karena nilai dijumlahkan\nKunci: B\nPembahasan: Pada InnoDB REPEATABLE READ, consistent read menggunakan snapshot sehingga pembacaan berulang dalam transaksi yang sama melihat versi yang konsisten.\n26. Sebuah query laporan memerlukan analisis rencana eksekusi, termasuk estimasi dan operasi aktual yang terjadi. Perintah yang paling informatif untuk analisis aktual adalah ...\nA. DESCRIBE\nB. EXPLAIN ANALYZE\nC. SHOW DATABASES\nD. CHECK TABLE\nKunci: B\nPembahasan: EXPLAIN ANALYZE menjalankan query dan menampilkan informasi rencana beserta timing/row aktual, berbeda dari EXPLAIN yang terutama menampilkan estimasi.\n27. Index komposit dibuat pada kolom (status, created_at, customer_id). Query hanya memfilter customer_id tanpa menyertakan status atau created_at. Berdasarkan Leftmost Prefix Rule, kesimpulan yang tepat adalah ...\nA. Indeks pasti digunakan karena customer_id bagian dari indeks\nB. Indeks tidak dapat dimanfaatkan sebagai prefix berurutan dari kolom paling kiri\nC. MySQL otomatis membalik urutan indeks\nD. Indeks komposit hanya dapat digunakan untuk ORDER BY\nKunci: B\nPembahasan: Composite index (A,B,C) secara efektif mendukung prefix A, (A,B), atau (A,B,C). Mengakses C saja melewati kolom paling kiri.\n28. Setelah statistik distribusi data berubah besar, administrator ingin memperbarui statistik kardinalitas yang digunakan optimizer. Perintah yang paling sesuai adalah ...\nA. ANALYZE TABLE\nB. DROP USER\nC. TRUNCATE TABLE\nD. REVOKE ALL\nKunci: A\nPembahasan: ANALYZE TABLE memperbarui statistik key distributi",
      },
    ],
  },
  {
    id: 'idd-3',
    subjectId: 'idd',
    number: 3,
    title: "Indexing, Privilege dan EXPLAIN",
    summary: "Composite index, Leftmost Prefix Rule, EXPLAIN ANALYZE, ANALYZE/OPTIMIZE, RBAC.",
    progress: 0,
    materials: [
      {
        id: 'idd-3-m1',
        title: "Kuis Bab 6–8 — fokus pemahaman",
        kind: 'notes',
        duration: "20 min read",
        content: "CCIT FTUI  |  INTEGRATED DATABASE DEVELOPMENT\nKUIS BAB 6–8\nEvaluasi Pembelajaran • Bab 6, Bab 7, dan Bab 8\nPetunjuk: Jawab seluruh pertanyaan. Bagian pilihan ganda dikerjakan melalui Google Form. Bagian esai dijawab secara terstruktur dengan menggunakan konsep dan istilah teknis yang relevan.\nBagian A — Pilihan Ganda (15 Soal)\nSoal pilihan ganda ditampilkan pada Google Form. Dokumen ini menyediakan ruang pembahasan konsep tanpa menampilkan opsi jawaban.\n1. [Bab 6] An e-commerce platform executes the following query on a table containing 5,000,000 records:SELECT order_id, customer_id, order_date, total_amount FROM tbl_orders WHERE customer_id = 8842 AND order_date >= '2026-01-01' ORDER BY order_date DESC;The table currently has a single-column index on order_date. The EXPLAIN output displays type: ALL or type: range with Using filesort. Which composite index structure BEST optimizes this query to achieve an index scan without filesort?\nFokus pemahaman: Kolom customer_id menjadi kondisi kesetaraan (equality predicate), kemudian order_date digunakan untuk rentang dan pengurutan. Urutan (customer_id, order_date) mendukung pola akses tersebut. order_id dan total_amount melengkapi kolom yang dipilih sehingga indeks dapat menjadi covering index untuk query ini.\n2. [Bab 6] A database administrator observes that executing DELETE FROM tbl_logs WHERE log_date < '2025-01-01'; removed 2,000,000 rows, but the physical disk space occupied by the .ibd data file did not decrease. Which maintenance command must be executed to reclaim disk space to the operating system?\nFokus pemahaman: OPTIMIZE TABLE membangun ulang/merapikan penyimpanan tabel sehingga ruang yang tidak terpakai dapat direklamasi. ANALYZE TABLE memperbarui statistik optimizer, sedangkan CHECK TABLE memeriksa integritas.\n3. [Bab 6] Which access type in a MySQL EXPLAIN execution plan indicates that the storage engine performed a Full Table Scan across all disk/buffer data pages?\nFokus pemahaman: Access type ALL menunjukkan Full Table Scan, yaitu pemeriksaan seluruh baris/tabel. Access type index adalah full index scan, bukan full table scan.\n4. [Bab 6] A database security engineer needs to grant an application account access to execute SELECT queries on the tbl_products table, but exclusively for the product_name and price columns, while masking cost price columns. Which privilege statement achieves this?\nFokus pemahaman: MySQL mendukung column-level privilege untuk SELECT. Dengan menyebutkan kolom product_name dan price, akun hanya diberi hak baca pada kolom tersebut, bukan seluruh kolom tabel.\n5. [Bab 6] Why is the Leftmost Prefix Rule critical when designing composite B-Tree indexes in MySQL?\nFokus pemahaman: Composite index (A,B,C) disusun secara berurutan. Optimizer dapat memanfaatkan awalan indeks yang berkesinambungan dari kolom paling kiri, seperti A, (A,B), atau (A,B,C).\n6. [Bab 7] An administrator creates a View using the following DDL statement:CREATE VIEW v_dept_stats AS SELECT dept_id, AVG(salary) AS avg_sal FROM emp GROUP BY dept_id;When an application attempts to execute UPDATE v_dept_stats SET avg_sal = 8000 WHERE dept_id = 10, what is the outcome?\nFokus pemahaman: View yang menggunakan GROUP BY dan fungsi agregat seperti AVG() bukan updatable view. Nilai agregat merupakan hasil perhitungan, bukan kolom dasar yang dapat diperbarui langsung melalui view.\n7. [Bab 7] Consider a BEFORE UPDATE trigger on a table named inventory. Which pseudo-row assignment is syntactically valid and effective?\nFokus pemahaman: Dalam BEFORE UPDATE trigger, NEW merepresentasikan nilai baru yang akan disimpan dan dapat dimodifikasi. OLD merepresentasikan nilai sebelum perubahan dan bersifat hanya-baca.\n8. [Bab 7] What is the fundamental operational difference between a Stored Procedure and a User-Defined Scalar Function (UDF)?\nFokus pemahaman: Scalar UDF dapat dipanggil sebagai ekspresi di dalam SELECT atau ekspresi SQL lainnya. Stored Procedure dipanggil sebagai unit tersendiri menggunakan CALL.\n9. [Bab 7] A procedure contains the statement DECLARE EXIT HANDLER FOR SQLEXCEPTION BEGIN ROLLBACK; END;. What occurs when an unhandled duplicate key error occurs inside the procedure?\nFokus pemahaman: EXIT HANDLER menangani kondisi SQLEXCEPTION lalu menjalankan blok handler. Karena handler menjalankan ROLLBACK dan bertipe EXIT, eksekusi blok terkait dihentikan setelah handler selesai.\n10. [Bab 7] Why is the DELIMITER command required when creating Stored Procedures in the command-line interface?\nFokus pemahaman: DELIMITER adalah perintah client untuk mengganti penanda akhir perintah sementara. Ini mencegah titik koma di dalam BEGIN...END dianggap sebagai akhir seluruh definisi procedure.\n11. [Bab 8] A lead database administrator needs to take a daily logical dump of a 250 GB enterprise InnoDB database. Which mysqldump flag is MANDATORY to guarantee that the dump is consistent without blocking concurrent online transactions?\nFokus pemahaman: --single-transaction membuat dump konsisten untuk tabel transaksional seperti InnoDB dengan mengambil snapshot transaksi, tanpa mengunci seluruh tabel untuk operasi tulis selama dump.\n12. [Bab 8] An administrator executes an export statement on a production server: SELECT * FROM tbl_audit INTO OUTFILE '/tmp/audit.csv'; However, MySQL returns ER_OPTION_PREVENTS_STATEMENT. What is the root cause of this error?\nFokus pemahaman: secure_file_priv membatasi lokasi server-side file import/export. Jika direktori yang diminta tidak sesuai dengan konfigurasi, operasi INTO OUTFILE dapat ditolak.\n13. [Bab 8] Why is Percona XtraBackup significantly faster at restoring a 1 TB InnoDB database compared to a logical dump restored via mysql client CLI?\nFokus pemahaman: Physical backup menyalin data dalam bentuk halaman/file fisik. Proses restore tidak perlu mem-parsing dan mengeksekusi ulang jutaan pernyataan SQL seperti logical dump.\n14. [Bab 8] Which command-line utility is utilized to extract, inspect, and filter event log positions from MySQL binary logs during a Point-in-Time Recovery (PITR) procedure?\nFokus pemahaman: mysqlbinlog membaca dan menampilkan event binary log, serta dapat memfilter rentang/posisi event untuk proses replay saat PITR.\n15. [Bab 8] What is the primary operational advantage of implementing GTID (Global Transaction Identifier) based replication for database migration compared to legacy file-and-position replication?\nFokus pemahaman: GTID memberi identitas unik pada transaksi yang direplikasi. Replica dapat menggunakan identitas transaksi untuk menentukan posisi sinkronisasi tanpa mengelola nama file dan offset binlog secara manual.\nBagian B — Esai (5 Soal)\nTuliskan jawaban dengan penjelasan yang runtut. Sertakan SQL/pseudocode bila diminta, serta jelaskan alasan teknis dari rancangan yang dibuat.\n1. Bab 6 — Soal Esai 1: Enterprise High-Volume Query Optimization\nA financial analytics system runs a critical query joining tbl_transactions (10,000,000 rows) and tbl_accounts (500,000 rows), filtering on transaction status and date range. The query currently takes 14 seconds to execute. Outline a step-by-step diagnostic workflow using EXPLAIN ANALYZE, identify key metrics, and formulate an index optimization strategy.\nArah pembahasan: Uraikan cara membaca execution plan, metrik yang perlu diperhatikan, dan bagaimana hasil diagnosis memandu perancangan indeks.\n2. Bab 6 — Soal Esai 2: Role-Based Access Control Architecture\nFormulate a multi-tier database user security architecture for a hospital management database (db_hospital). Define user accounts, host constraints, and granular privilege allocations for three roles: (a) Lead Systems Administrator; (b) Medical Record Officer (DML only on patient tables); and (c) Financial Auditor (Read-only on billing tables with column-level restrictions).\nArah pembahasan: Jelaskan pembagian akun, pembatasan host, hak akses tiap peran, dan penerapan prinsip least privilege.\n3. Bab 7 — Soal Esai 1: Financial Transaction Processing & Exception Control\nAn enterprise payment processing company requires a robust database solution to process user wallet debits. Construct a complete Stored Procedure named sp_process_wallet_debit that accepts p_user_id (INT), p_debit_amount (DECIMAL(15,2)), and returns p_status (VARCHAR(50)). The procedure must verify active account status, check for sufficient balance, deduct funds, log the debit into a debit_history table, and commit the transaction. Include full exception handling with automatic rollback.\nArah pembahasan: Susun alur procedure dari validasi, pemeriksaan saldo, perubahan data, pencatatan, transaksi, hingga penanganan exception.\n4. Bab 7 — Soal Esai 2: Automated Inventory Validation & Audit Trigger Architecture\nAn e-commerce platform requires automated inventory protection. Design a BEFORE UPDATE trigger on an inventory table that prevents stock_quantity from dropping below zero. Additionally, create an AFTER UPDATE trigger that logs any stock decrease into an inventory_audit table containing product_id, old_quantity, new_quantity, quantity_delta, and timestamp.\nArah pembahasan: Bedakan tanggung jawab BEFORE UPDATE dan AFTER UPDATE serta jelaskan penggunaan OLD dan NEW.\n5. Bab 7 — Soal Esai 3: Data Abstraction View Architecture for Executive Reporting\nA healthcare database contains patient tables, appointment logs, and billing records. Design a secure View named view_executive_patient_summary that joins these three entities. The View must obscure national identity numbers, display patient full names, count total completed visits, calculate total revenue generated, and restrict records to active patients. Explain why this View promotes logical data independence and column-level security.\nArah pembahasan: Jelaskan rancangan view, relasi tabel, agregasi, filter, dan manfaat abstraksi serta pembatasan akses.\nCakupan Materi\nBab 6: EXPLAIN/EXPLAIN ANALYZE, indeks komposit, Leftmost Prefix Rule, maintenance, dan RBAC. Bab 7: Views, Stored Procedures, UDF, exception handler, DELIMITER, dan Triggers. Bab 8: logical/physical backup, secure_file_priv, PITR, mysqlbinlog, dan GTID replication.",
      },
    ],
  },
  {
    id: 'idd-4',
    subjectId: 'idd',
    number: 4,
    title: "Views, Procedures, Triggers dan Backup",
    summary: "VIEW, stored procedure, UDF, trigger OLD/NEW, logical/physical backup, PITR, GTID.",
    progress: 0,
    materials: [
      {
        id: 'idd-4-m1',
        title: "Esai Bab 6–8 (arah pembahasan)",
        kind: 'exercise',
        duration: "5 esai",
        content: "CCIT FTUI  |  INTEGRATED DATABASE DEVELOPMENT\nPEMBAHASAN KUIS BAB 6–8 — MAHASISWA\nContoh penyelesaian soal esai dan penjelasan konsep\nPetunjuk\nDokumen ini memuat pembahasan dan contoh penyelesaian untuk lima soal esai. Contoh jawaban ditujukan sebagai bahan belajar setelah mengerjakan kuis. Untuk pilihan ganda, dokumen ini tidak menampilkan opsi maupun kunci jawaban.\nBagian B — Soal Esai: Contoh Jawaban dan Penjelasan\nBab 6 — Soal Esai 1: Enterprise High-Volume Query Optimization\nPertanyaan: A financial analytics system runs a critical query joining tbl_transactions (10,000,000 rows) and tbl_accounts (500,000 rows), filtering on transaction status and date range. The query currently takes 14 seconds to execute. Outline a step-by-step diagnostic workflow using EXPLAIN ANALYZE, identify key metrics, and formulate an index optimization strategy.\nContoh jawaban:\n1. Jalankan query dengan EXPLAIN ANALYZE untuk melihat rencana eksekusi aktual, bukan hanya estimasi optimizer.2. Periksa urutan operasi dan jenis akses pada masing-masing tabel. Perhatikan apakah ada Table Scan/ALL, penggunaan indeks, atau operasi yang menghasilkan temporary table dan filesort.3. Bandingkan estimated rows dengan actual rows. Selisih besar dapat menunjukkan statistik yang kurang akurat atau estimasi selektivitas yang tidak tepat.4. Periksa actual time dan loops pada setiap iterator. Bagian dengan waktu dan jumlah pengulangan terbesar biasanya menjadi kandidat bottleneck.5. Pastikan kolom relasi/join memiliki indeks. Untuk tabel transaksi, periksa kolom yang dipakai untuk equality filter, date range, dan join.6. Sebagai rancangan awal, bila query memfilter status dengan equality, membatasi tanggal dengan range, lalu menghubungkan account_id, uji indeks seperti:   CREATE INDEX idx_transactions_status_date_account   ON tbl_transactions (status, transaction_date, account_id);   Urutan final harus disesuaikan dengan query sebenarnya, selektivitas kolom, dan urutan join. Jika account_id merupakan kondisi join yang lebih selektif atau pola query berbeda, uji susunan alternatif.7. Pastikan tbl_accounts memiliki indeks pada primary/foreign key yang dipakai untuk join, misalnya account_id.8. Jalankan kembali EXPLAIN ANALYZE setelah indeks dibuat. Bandingkan actual time, actual rows, loops, dan operasi yang berubah.9. Evaluasi trade-off: indeks mempercepat pembacaan tertentu, tetapi menambah storage dan biaya INSERT/UPDATE/DELETE.\nContoh bentuk pemeriksaan:EXPLAIN ANALYZESELECT t.transaction_id, t.account_id, t.transaction_date, t.amountFROM tbl_transactions AS tJOIN tbl_accounts AS a ON a.account_id = t.account_idWHERE t.status = 'POSTED'  AND t.transaction_date >= '2026-01-01';\nPenjelasan:EXPLAIN ANALYZE menjalankan query dan menyajikan informasi aktual, termasuk waktu dan jumlah baris pada iterator. Diagnosis tidak boleh hanya berfokus pada keberadaan indeks. Indeks harus mengikuti pola filter dan join yang benar. Kolom equality umumnya dipertimbangkan sebelum kolom range dalam indeks komposit; setelah itu, hasilnya harus diverifikasi kembali dengan execution plan aktual.\n————————————————————————————————————————\nBab 6 — Soal Esai 2: Role-Based Access Control Architecture\nPertanyaan: Formulate a multi-tier database user security architecture for a hospital management database (db_hospital). Define user accounts, host constraints, and granular privilege allocations for three roles: (a) Lead Systems Administrator; (b) Medical Record Officer (DML only on patient tables); and (c) Financial Auditor (Read-only on billing tables with column-level restrictions).\nContoh jawaban:\nArsitektur akses dibagi berdasarkan tanggung jawab dan prinsip least privilege. Setiap peran memakai akun terpisah dan host dibatasi sesuai lokasi aplikasi atau administrator.\n1. Lead Systems Administrator   Akun contoh: 'lead_dba'@'10.10.10.%'   Diberi hak administratif sesuai kebutuhan operasional. Pada implementasi nyata, hindari memberi ALL PRIVILEGES atau hak global tanpa evaluasi. Hak administratif seperti pengelolaan objek, user, dan grant hanya diberikan bila memang menjadi tanggung jawabnya.\n2. Medical Record Officer   Akun contoh: 'medical_officer'@'10.10.20.%'   Hanya memperoleh DML pada tabel pasien yang dibutuhkan:   GRANT SELECT, INSERT, UPDATE, DELETE   ON db_hospital.patient_records   TO 'medical_officer'@'10.10.20.%';\n   Akun ini tidak diberi CREATE, ALTER, DROP, GRANT OPTION, atau akses ke tabel billing.\n3. Financial Auditor   Akun contoh: 'financial_auditor'@'10.10.30.%'   Hanya memperoleh SELECT pada kolom billing yang diizinkan. Contoh:   GRANT SELECT (invoice_id, patient_id, invoice_date, total_amount, payment_status)   ON db_hospital.billing   TO 'financial_auditor'@'10.10.30.%';\n   Kolom sensitif seperti nomor identitas nasional, detail medis, atau informasi rekening yang tidak diperlukan tidak dimasukkan ke daftar kolom yang dapat dibaca.\nPemeriksaan hak akses:SHOW GRANTS FOR 'medical_officer'@'10.10.20.%';SHOW GRANTS FOR 'financial_auditor'@'10.10.30.%';\nPenjelasan:RBAC menghubungkan hak akses dengan peran pekerjaan. Host restriction membatasi dari mana akun dapat terhubung. Column-level privilege membatasi kolom yang dapat dibaca auditor. Prinsip least privilege berarti setiap akun hanya memperoleh hak minimum untuk menjalankan tugasnya. Akun administrator harus tetap dibatasi dan diaudit; hak global tidak diberikan secara otomatis hanya karena nama perannya administrator.\n————————————————————————————————————————\nBab 7 — Soal Esai 1: Financial Transaction Processing & Exception Control\nPertanyaan: An enterprise payment processing company requires a robust database solution to process user wallet debits. Construct a complete Stored Procedure named sp_process_wallet_debit that accepts p_user_id (INT), p_debit_amount (DECIMAL(15,2)), and returns p_status (VARCHAR(50)). The procedure must verify active account status, check for sufficient balance, deduct funds, log the debit into a debit_history table, and commit the transaction. Include full exception handling with automatic rollback.\nContoh jawaban (asumsi struktur tabel: wallet(user_id, status, balance) dan debit_history(user_id, debit_amount, created_at)):\nDELIMITER //\nCREATE PROCEDURE sp_process_wallet_debit(    IN p_user_id INT,    IN p_debit_amount DECIMAL(15,2),    OUT p_status VARCHAR(50))BEGIN    DECLARE v_status VARCHAR(20);    DECLARE v_balance DECIMAL(15,2);\n    DECLARE EXIT HANDLER FOR SQLEXCEPTION    BEGIN        ROLLBACK;        SET p_status = 'FAILED';    END;\n    START TRANSACTION;\n    IF p_debit_amount IS NULL OR p_debit_amount <= 0 THEN        ROLLBACK;        SET p_status = 'INVALID_AMOUNT';    ELSE        SELECT status, balance          INTO v_status, v_balance          FROM wallet         WHERE user_id = p_user_id         FOR UPDATE;\n        IF v_status <> 'ACTIVE' THEN            ROLLBACK;            SET p_status = 'INACTIVE_ACCOUNT';        ELSEIF v_balance < p_debit_amount THEN            ROLLBACK;            SET p_status = 'INSUFFICIENT_BALANCE';        ELSE            UPDATE wallet               SET balance = balance - p_debit_amount             WHERE user_id = p_user_id;\n            INSERT INTO debit_history(user_id, debit_amount, created_at)            VALUES (p_user_id, p_debit_amount, CURRENT_TIMESTAMP);\n            COMMIT;            SET p_status = 'SUCCESS';        END IF;    END IF;END//\nDELIMITER ;\nContoh pemanggilan:CALL sp_process_wallet_debit(1001, 25000.00, @status);SELECT @status;\nPenjelasan:Parameter IN menerima user dan nominal debit, sedangkan OUT mengembalikan status proses. SELECT ... FOR UPDATE mengunci baris wallet selama transaksi sehingga dua proses debit bersamaan tidak membaca saldo yang sama tanpa koordinasi. Validasi status dan saldo dilakukan sebelum UPDATE. Pengurangan saldo dan pencatatan histori berada dalam satu transaksi: keduanya berhasil bersama-sama atau dibatalkan bersama-sama. EXIT HANDLER menangani SQL exception yang tidak tertangani dan menjalankan ROLLBACK. Untuk implementasi produksi, perlu ditambahkan penanganan khusus jika user_id tidak ditemukan (misalnya NOT FOUND handler), batasan foreign key, dan pencatatan detail error yang aman.\n————————————————————————————————————————\nBab 7 — Soal Esai 2: Automated Inventory Validation & Audit Trigger Architecture\nPertanyaan: An e-commerce platform requires automated inventory protection. Design a BEFORE UPDATE trigger on an inventory table that prevents stock_quantity from dropping below zero. Additionally, create an AFTER UPDATE trigger that logs any stock decrease into an inventory_audit table containing product_id, old_quantity, new_quantity, quantity_delta, and timestamp.\nContoh jawaban (asumsi inventory memiliki product_id dan stock_quantity; inventory_audit memiliki kolom yang disebutkan):\nDELIMITER //\nCREATE TRIGGER trg_inventory_before_updateBEFORE UPDATE ON inventoryFOR EACH ROWBEGIN    IF NEW.stock_quantity < 0 THEN        SIGNAL SQLSTATE '45000'            SET MESSAGE_TEXT = 'Stock quantity cannot be negative';    END IF;END//\nCREATE TRIGGER trg_inventory_after_updateAFTER UPDATE ON inventoryFOR EACH ROWBEGIN    IF NEW.stock_quantity < OLD.stock_quantity THEN        INSERT INTO inventory_audit            (product_id, old_quantity, new_quantity, quantity_delta, changed_at)        VALUES            (NEW.product_id,             OLD.stock_quantity,             NEW.stock_quantity,             NEW.stock_quantity - OLD.stock_quantity,             CURRENT_TIMESTAMP);    END IF;END//\nDELIMITER ;\nPenjelasan:BEFORE UPDATE berjalan sebelum perubahan disimpan. NEW.stock_quantity berisi nilai yang akan disimpan; jika nilainya negatif, SIGNAL menolak operasi. AFTER UPDATE berjalan setelah operasi UPDATE berhasil. OLD.stock_quantity menyimpan nilai sebelum perubahan dan NEW.stock_quantity nilai setelah perubahan. Trigger audit hanya menulis log jika stok turun. quantity_delta pada contoh bernilai negatif karena dihitung sebagai new_quantity - old_quantity; jika standar organisasi menghendaki jumlah unit yang berkurang bernilai positif, gunakan OLD.stock_quantity - NEW.stock_quantity secara konsisten.\n————————————————————————————————————————\nBab 7 — Soal Esai 3: Data Abstraction View Architecture for Executive Reporting\nPertanyaan: A healthcare database contains patient tables, appointment logs, and billing records. Design a secure View named view_executive_patient_summary that joins these three entities. The View must obscure national identity numbers, display patient full names, count total completed visits, calculate total revenue generated, and restrict records to active patients. Explain why this View promotes logical data independence and column-level security.\nContoh jawaban (asumsi struktur: patients(patient_id, first_name, last_name, national_id, status), appointments(appointment_id, patient_id, visit_status), billing(invoice_id, patient_id, total_amount, payment_status)):\nCREATE VIEW view_executive_patient_summary ASSELECT    p.patient_id,    CONCAT(p.first_name, ' ', p.last_name) AS patient_full_name,    COUNT(DISTINCT CASE        WHEN a.visit_status = 'COMPLETED' THEN a.appointment_id    END) AS total_completed_visits,    COALESCE(SUM(CASE        WHEN b.payment_status = 'PAID' THEN b.total_amount        ELSE 0    END), 0) AS total_revenueFROM patients AS pLEFT JOIN appointments AS a       ON a.patient_id = p.patient_idLEFT JOIN billing AS b       ON b.patient_id = p.patient_idWHERE p.status = 'ACTIVE'GROUP BY p.patient_id, p.first_name, p.last_name;\nPenjelasan:View menampilkan nama lengkap, jumlah kunjungan selesai, dan total pendapatan dari tagihan berstatus PAID. national_id tidak dipilih sehingga tidak ditampilkan kepada pengguna view. LEFT JOIN mempertahankan pasien aktif meskipun belum memiliki appointment atau billing. COUNT(DISTINCT ...) membantu menghindari penghitungan appointment berulang akibat join ke banyak baris billing.\nCatatan desain: bila satu pasien dapat memiliki beberapa appointment dan beberapa invoice, agregasi langsung setelah join dua tabel one-to-many dapat menggandakan nilai SUM billing. Untuk hasil yang akurat pada data nyata, agregasikan appointment dan billing secara terpisah dalam derived table/CTE lalu join hasil agregasinya ke patients.\nView memberi lapisan abstraksi sehingga pengguna laporan tidak perlu mengetahui detail relasi tabel dasar. Hak SELECT dapat diberikan pada view, sementara akses langsung ke tabel dasar dibatasi sesuai model privilege dan SQL SECURITY yang dipilih. View bukan pengganti seluruh kontrol keamanan; pengaturan privilege dan pengujian akses tetap diperlukan.\n————————————————————————————————————————\nCatatan belajar\nContoh SQL memakai struktur tabel asumsi agar alur solusi dapat dipahami. Pada implementasi nyata, sesuaikan nama tabel, tipe data, relasi, indeks, privilege, dan aturan bisnis dengan skema database yang digunakan.",
      },
    ],
  },
  {
    id: 'rdd-1',
    subjectId: 'rdd',
    number: 1,
    title: "Introduction to DBMS",
    summary: "Data vs informasi, fungsi DBMS, abstraksi, DDL/DML, DDLC, feasibility, data dictionary.",
    progress: 0,
    materials: [
      {
        id: 'rdd-1-m1',
        title: "Ringkasan RDBMS (Bab 1–3 companion)",
        kind: 'notes',
        duration: "30 min read",
        content: "RDBMS  |  STUDENT GUIDE COMPANION\nRINGKASAN MATERI RDBMS\nBab 1 Data Models • Bab 2 Database Design • Bab 3 Normalizing and Denormalizing Data\nModul belajar lanjutan  |  Kata kunci, istilah, ilustrasi, dan catatan sejarah\nBerdasarkan Introduction to Relational Database Management System – Student Guide (NIIT)\n\nPeta besar pembelajaran\nKetiga bab membentuk satu alur desain database relasional: memahami cara memodelkan data, mengubah model menjadi tabel, lalu memperbaiki struktur tabel agar lebih konsisten dan efisien.\nAlur intiKebutuhan data → Conceptual Model / ERD → Mapping ke tabel relasional → Normalization → Pertimbangan Denormalization\n\nTujuan setelah mempelajari modul\nMembuat entity-relationship model.\nMemetakan ER Diagram ke tabel.\nMenentukan key dan memetakan relationship.\nMenormalisasi dan memahami denormalisasi data dalam tabel.\nCatatan tahun penting\nTahun\nTokoh / karya\nMakna untuk materi\n1970\nE. F. Codd — “A Relational Model of Data for Large Shared Data Banks”\nKarya penting yang memaparkan model relasional; konteks historis untuk relation, tuple, attribute, dan data independence.\n1976\nPeter Pin-Shan Chen — “The Entity-Relationship Model: Toward a Unified View of Data”\nMakalah jurnal yang memperkenalkan ER model dan notasi diagram untuk menggambarkan entity serta relationship.\nCatatan: NIIT secara eksplisit menyebut Peter Chen memperkenalkan ER Model pada 1976. Tahun 1970 untuk karya Codd ditambahkan sebagai konteks sejarah dari referensi ACM/IBM.\n\nBAB 1 — DATA MODELS\nFokus bab: memahami DBMS/RDBMS, pendekatan database, arsitektur, kelompok data model, ER model, relational model, dan relational operators.\n1. DBMS dan RDBMS\nDatabase adalah kumpulan data yang saling berhubungan secara logis dan dapat direkam.\nDBMS adalah perangkat lunak untuk mendefinisikan struktur, memanipulasi data (insert, update, delete), serta mengelola keamanan akses.\nRDBMS adalah DBMS yang mengelola data dalam bentuk relasi/tabel dan mendefinisikan hubungan antarnilai data.\nDibanding traditional file processing, database approach menggunakan repositori data bersama sehingga duplikasi dan inkonsistensi dapat dikendalikan.\n2. Empat karakteristik database approach\nSelf-describing nature: metadata dan struktur database disimpan dalam system catalog.\nProgram-data independence dan data abstraction: program tidak harus mengetahui detail representasi data.\nMultiple views: pengguna berbeda dapat melihat data sesuai kebutuhannya.\nSharing dan multiuser transaction processing: concurrency control menjaga integritas ketika data diakses bersamaan.\n3. Three-level database architecture\n\nExternal level = view pengguna; Conceptual level = struktur logis database secara keseluruhan; Internal level = organisasi penyimpanan fisik. Perubahan pada satu level diusahakan tidak merusak level lain melalui mapping dan data independence.\n4. Data models dan ER model\nObject-based logical model berfokus pada data, hubungan antardata, dan constraint. Contohnya ER model, object-oriented model, dan binary model.\nRecord-based logical model menjelaskan struktur record, misalnya hierarchical, network, dan relational model.\nDalam notasi ER yang dibahas buku: entity = rectangle, relationship = diamond, attribute = ellipse. Weak entity ditandai double rectangle.\nCardinality relation = jumlah tuple/baris; degree = jumlah attribute/kolom.\n\nContoh University Database pada NIIT memuat DEPARTMENT, COURSE, TEACHER, dan STUDENT. Kasus tersebut menunjukkan Department–Course (1:M), Student–Course (M:N), Department–Teacher (1:M), Department–Head (1:1), serta Course–Teacher (M:1). Rujukan: Bab 1, hlm. 1.22–1.25.\n5. Delapan relational operators\nOperator\nInti fungsi\nRESTRICT\nMemilih tuple/baris berdasarkan kondisi.\nPROJECT\nMemilih attribute/kolom tertentu.\nPRODUCT\nMenghasilkan kombinasi Cartesian dari tuple dua relation.\nUNION\nMenggabungkan tuple dari relation yang union-compatible.\nINTERSECT\nMengambil tuple yang muncul pada kedua relation.\nDIFFERENCE\nMengambil tuple pada relation pertama yang tidak ada pada relation kedua.\nJOIN\nMenggabungkan tuple dari dua relation berdasarkan kondisi.\nDIVIDE\nMencari nilai yang cocok dengan seluruh nilai pada relation pembanding.\nKeyword Bab 1\nDBMS • RDBMS • Database Approach • Metadata • System Catalog • Data Abstraction • Program-Data Independence • External / Conceptual / Internal • Data Model • ER Model • Entity • Attribute • Relationship • Cardinality • Degree • Tuple • Relation • Primary Key • Foreign Key • Relational Algebra\n\nBAB 2 — DATABASE DESIGN\nFokus bab: membuat conceptual model dan mengubah ER Diagram menjadi kumpulan tabel relasional.\n1. Conceptual model\nDimulai dari analisis data/kebutuhan organisasi.\nIdentifikasi entity, attribute, dan relationship dari informasi yang dikumpulkan.\nER Diagram menjadi gambaran desain yang dapat dikomunikasikan kepada pengguna.\nConceptual model independen dari aplikasi, DBMS, hardware, dan physical storage.\n2. Aturan mapping ERD ke tabel\nRegular entity → tabel; attribute → kolom.\n1:1 → foreign key dapat diletakkan pada salah satu tabel; dalam kondisi tertentu kedua tabel dapat digabung untuk kemudahan akses.\n1:M → primary key pada sisi one disimpan sebagai foreign key pada tabel sisi many.\nM:N → buat associative/junction table. Simpan key dari kedua entity sebagai foreign key; attribute yang menjadi milik relationship juga disimpan di tabel ini.\nWeak entity bergantung pada entity lain; key-nya mencakup key entity induk.\nSubtype memiliki foreign key yang merujuk ke supertype; pada contoh NIIT, key tersebut juga menjadi primary key subtype.\n\nContoh STUDENT–BOOKS pada NIIT dipetakan ke tabel ISSUES yang menyimpan ROLL_NO dan CODE sebagai foreign key, serta ISSUE_DATE dan RETURN_DATE sebagai attribute relationship. Rujukan: Bab 2, hlm. 2.6–2.7.\n3. Jenis key\nJenis\nMakna\nPrimary key\nKey yang dipilih untuk mengidentifikasi setiap row; tidak boleh NULL.\nForeign key\nAttribute pada tabel yang merujuk key tabel lain.\nCandidate key\nAttribute atau kombinasi attribute yang dapat mengidentifikasi row secara unik.\nAlternate key\nCandidate key yang tidak dipilih sebagai primary key.\nComposite key\nKey yang tersusun dari lebih dari satu attribute.\n4. Specialization dan generalization\nSpecialization: mengambil subset entity tingkat tinggi untuk membentuk subtype, misalnya EMPLOYEE menjadi PROGRAMMER, TEACHER, dan ENGINEER.\nGeneralization: menggabungkan beberapa entity tingkat bawah menjadi supertype, misalnya SAVINGS_ACCOUNT dan CURRENT_ACCOUNT menjadi ACCOUNT.\nKeyword Bab 2\nConceptual Model • Data Analysis • ERD Mapping • Regular Entity • Relationship Mapping • 1:1 • 1:M • M:N • Associative Entity • Junction Table • Weak Entity • Supertype • Subtype • Specialization • Generalization • Primary Key • Foreign Key • Candidate Key • Alternate Key • Composite Key • Data Type • NULL\n\nBAB 3 — NORMALIZING AND DENORMALIZING DATA\nFokus bab: mengurangi pengulangan data, mencegah anomaly, memahami dependency, dan mempertimbangkan denormalization untuk kebutuhan performa.\n1. Data redundancy dan anomaly\nRedundancy adalah pengulangan fakta/data yang sama. Pengulangan meningkatkan beban update dan penggunaan storage.\nInsertion anomaly: fakta tertentu sulit ditambahkan karena harus menunggu fakta lain.\nUpdate anomaly: fakta yang diulang harus diperbarui pada banyak row; jika sebagian terlewat, data menjadi tidak konsisten.\nDeletion anomaly: penghapusan row dapat menghilangkan fakta lain yang seharusnya tetap dipertahankan.\nNormalization memecah struktur tabel kompleks menjadi tabel lebih sederhana berdasarkan aturan tertentu.\n2. Normal forms\n\n1NF: Setiap cell berisi satu nilai; tidak ada repeating group; tabel memiliki unique primary key.\n2NF: Sudah 1NF dan tidak ada partial dependency antara non-key attribute dan key attribute. Perhatian terutama pada composite key.\n3NF: Sudah 2NF dan tidak ada transitive dependency antara non-key attribute dan key attribute.\nBCNF: Setiap determinant merupakan candidate key. BCNF menangani situasi candidate key yang lebih kompleks, termasuk key gabungan dan overlap.\n3. Functional dependency\nNotasi A → B berarti nilai A menentukan tepat satu nilai B. A disebut determinant. Materi NIIT membahas functional, partial, dan transitive dependency sebagai konsep yang mendasari normalisasi.\n\nContoh buku: COURSE_CODE → TEACHER_NAME dan TEACHER_NAME → ROOM_NUMBER. Dengan asumsi tersebut, ROOM_NUMBER bergantung secara transitive pada COURSE_CODE.\n4. Denormalization\nDenormalization adalah pengenalan redundancy secara sengaja untuk meningkatkan performa query.\nContoh NIIT: tabel ORDERS menyimpan nilai PRODUCTCOST, TAX, dan ORDERCOST agar total penjualan cukup dihitung dengan menjumlahkan ORDERCOST.\nTrade-off: query dapat lebih sederhana/cepat, tetapi storage bertambah dan konsistensi data perlu dijaga.\nKeyword Bab 3\nRedundancy • Insertion Anomaly • Update Anomaly • Deletion Anomaly • Normalization • 1NF • 2NF • 3NF • BCNF • Functional Dependency • Determinant • Partial Dependency • Transitive Dependency • Denormalization • Data Integrity • Query Performance\n\nGlosarium istilah penting\nIstilah\nPenjelasan ringkas\nDatabase\nKumpulan data yang saling berhubungan secara logis.\nDBMS\nPerangkat lunak untuk mendefinisikan, memanipulasi, dan mengamankan database.\nRDBMS\nDBMS yang menggunakan model relasional dan hubungan antar-relasi.\nMetadata\nInformasi yang menjelaskan struktur data dan objek database.\nSystem catalog\nKumpulan informasi yang dipelihara DBMS mengenai struktur database.\nEntity\nObjek atau hal yang informasinya disimpan.\nAttribute\nProperti atau karakteristik entity.\nRelationship\nHubungan antara entity.\nTuple\nBaris pada relation.\nRelation\nTabel pada model relasional.\nCardinality\nJumlah tuple/baris dalam relation.\nDegree\nJumlah attribute/kolom dalam relation.\nDeterminant\nAttribute atau kumpulan attribute yang menentukan nilai attribute lain.\nFunctional dependency\nHubungan ketika nilai suatu determinant menentukan satu nilai attribute lain.\nPartial dependency\nNon-key attribute bergantung hanya pada sebagian composite key.\nTransitive dependency\nKetergantungan tidak langsung melalui attribute lain.\nDenormalization\nPenambahan redundancy secara sengaja demi performa.\nSumber dan catatan\nSumber utama: NIIT, Introduction to Relational Database Management System – Student Guide, Chapter 1–3 dan Appendix Codd’s Twelve Rules. Rujukan halaman dicantumkan pada bagian yang relevan.\nCatatan sejarah tambahan: E. F. Codd, “A Relational Model of Data for Large Shared Data Banks,” Communications of the ACM, 13(6), 377–387 (1970), DOI: 10.1145/362384.362685. Peter P. Chen, “The Entity-Relationship Model—Toward a Unified View of Data,” ACM Transactions on Database Systems, 1(1), 9–36 (1976), DOI: 10.1145/320434.320440.\nKonteks di atas melengkapi catatan tahun dalam materi: NIIT menyebut ER Model diperkenalkan Peter Chen pada 1976. Tahun 1970 untuk publikasi Codd merupakan tambahan referensi sejarah dari ACM dan IBM Research.",
      },
      {
        id: 'rdd-1-m2',
        title: "Pembahasan konsep RDBMS",
        kind: 'notes',
        duration: "15 min read",
        content: "RDBMS  |  STUDENT GUIDE COMPANION\nPEMBAHASAN KONSEP UNTUK MAHASISWA\nPanduan review setelah mengerjakan kuis RDBMS\nTanpa huruf opsi atau daftar kunci jawaban\nBerdasarkan Introduction to Relational Database Management System – Student Guide (NIIT)\nCara menggunakan dokumen ini\nGunakan pembahasan ini setelah menyelesaikan kuis. Setiap bagian mengingatkan konsep yang perlu dipahami, bukan menunjukkan huruf atau posisi opsi yang dipilih dalam kuis.\nFokus belajarBaca penjelasan, kemudian buka kembali bab dan halaman NIIT yang dirujuk untuk melihat diagram atau contoh tabel aslinya.\n\n\nBab 1 — Data Models\nPembahasan 1 — Fungsi inti DBMS\nDBMS adalah perangkat lunak untuk mengelola database. Pengelolaan tersebut mencakup pendefinisian struktur, manipulasi data seperti menambah/mengubah/menghapus, serta keamanan akses.\nRujukan materi: Bab 1, hlm. 1.3\nPembahasan 2 — Traditional file processing\nMateri menjelaskan bahwa aplikasi yang memelihara file terpisah dapat menyimpan fakta yang sama lebih dari sekali. Perubahan pada satu file yang tidak diterapkan pada file lain menyebabkan inkonsistensi.\nRujukan materi: Bab 1, hlm. 1.3–1.4\nPembahasan 3 — Self-describing database\nDatabase tidak hanya menyimpan data bisnis, tetapi juga deskripsi struktur data tersebut. Informasi struktural ini disebut metadata dan disimpan dalam system catalog.\nRujukan materi: Bab 1, hlm. 1.5\nPembahasan 4 — Multiuser dan concurrency control\nConcurrency control digunakan ketika banyak pengguna mengakses data secara bersamaan. Mekanisme ini membantu menjaga integritas, misalnya mencegah satu kursi dipesan oleh dua pengguna.\nRujukan materi: Bab 1, hlm. 1.5\nPembahasan 5 — Three-level database architecture\nExternal level adalah cara pengguna atau kelompok pengguna memandang data. Setiap kelompok dapat memiliki view yang berbeda walaupun menggunakan database yang sama.\nRujukan materi: Bab 1, hlm. 1.7\n\nBab 1 — Data Models (lanjutan)\nPembahasan 6 — Klasifikasi data model\nMateri mengelompokkan ER Model ke object-based logical model karena model ini berfokus pada data, hubungan antardata, dan constraint. Hierarchical, network, dan relational termasuk record-based logical models.\nRujukan materi: Bab 1, hlm. 1.9 dan 1.17\nPembahasan 7 — Notasi ER Diagram\nDalam notasi ER yang dijelaskan buku, entity digambarkan sebagai rectangle, relationship sebagai diamond, dan attribute sebagai ellipse. Key attribute diberi penandaan khusus pada diagram.\nRujukan materi: Bab 1, hlm. 1.10–1.14 dan ringkasan 1.39\nPembahasan 8 — Cardinality dan degree\nCardinality adalah jumlah tuple/baris. Degree adalah jumlah attribute/kolom. Jadi delapan baris berarti cardinality 8, sedangkan empat kolom berarti degree 4.\nRujukan materi: Bab 1, hlm. 1.17–1.20 dan ringkasan 1.39\nPembahasan 9 — PROJECT operator\nPROJECT mengekstrak attribute atau kolom tertentu dari sebuah relation. Pemilihan baris berdasarkan kondisi merupakan fungsi RESTRICT.\nRujukan materi: Bab 1, hlm. 1.26–1.28\nPembahasan 10 — DIVIDE operator\nDIVIDE menghasilkan nilai dari satu relation yang cocok dengan semua nilai pada relation lainnya. Buku memberi contoh mencari mahasiswa yang telah mengambil seluruh course yang terdaftar.\nRujukan materi: Bab 1, hlm. 1.36\n\nBab 2 — Database Design\nPembahasan 11 — Conceptual model\nConceptual model menggambarkan entity dan relationship berdasarkan kebutuhan pemrosesan data organisasi. Model ini tidak bergantung pada aplikasi individual, DBMS, hardware, atau penyimpanan fisik.\nRujukan materi: Bab 2, hlm. 2.3\nPembahasan 12 — Mapping entity dan attribute\nSetiap regular entity dipetakan menjadi sebuah tabel. Attribute dari entity menjadi kolom pada tabel tersebut. Key attribute dipertahankan untuk mengidentifikasi row secara unik.\nRujukan materi: Bab 2, hlm. 2.3–2.4\nPembahasan 13 — Mapping one-to-one\nMateri menyebutkan bahwa one-to-one dapat ditangani dengan menyimpan foreign key pada salah satu tabel. Alternatif lain adalah menggabungkan tabel jika kebutuhan query sering mengambil data keduanya.\nRujukan materi: Bab 2, hlm. 2.4–2.5\nPembahasan 14 — Mapping one-to-many\nPada relasi 1:M, primary key dari sisi one disimpan sebagai foreign key pada tabel sisi many. Karena satu departemen mempunyai banyak pegawai, DEPT_ID berada pada EMPLOYEE.\nRujukan materi: Bab 2, hlm. 2.5–2.6\nPembahasan 15 — Mapping many-to-many\nRelationship M:N dipetakan menjadi tabel tersendiri. Tabel tersebut menyimpan primary key dari kedua entity sebagai foreign key dan dapat menyimpan attribute milik relationship, misalnya tanggal peminjaman dan pengembalian.\nRujukan materi: Bab 2, hlm. 2.6–2.7\n\nBab 2 — Database Design (lanjutan)\nPembahasan 16 — Candidate dan alternate key\nKandidat yang dapat mengidentifikasi row secara unik disebut candidate key. Kandidat yang tidak dipilih sebagai primary key disebut alternate key.\nRujukan materi: Bab 2, hlm. 2.11–2.13\nPembahasan 17 — Composite key\nComposite key adalah key yang tersusun dari lebih dari satu attribute. Pada contoh WORKING_HOURS, EMP_ID dan PROJECT_ID bersama-sama membedakan setiap penugasan kerja.\nRujukan materi: Bab 2, hlm. 2.12–2.13\nPembahasan 18 — Weak entity\nWeak entity bergantung pada entity lain untuk keberadaannya. Composite key-nya mencakup primary key dari entity induk yang menjadi tempat ketergantungan.\nRujukan materi: Bab 2, hlm. 2.8–2.9\nPembahasan 19 — Mapping supertype dan subtype\nDalam contoh buku, primary key EMPLOYEE (EMPNO) menjadi foreign key pada setiap subtype. Foreign key di subtype sekaligus menjadi primary key subtype.\nRujukan materi: Bab 2, hlm. 2.9–2.10\nPembahasan 20 — Generalization\nGeneralization adalah proses menggabungkan dua atau lebih entity set tingkat bawah untuk membentuk entity set tingkat lebih tinggi. Buku menggunakan SAVINGS ACCOUNT dan CURRENT ACCOUNT menjadi ACCOUNT sebagai contoh.\nRujukan materi: Bab 2, hlm. 2.15–2.16\n\nBab 3 — Normalizing and Denormalizing Data\nPembahasan 21 — Dampak redundancy\nRedundancy menyebabkan fakta yang sama harus diperbarui di banyak tempat. Jika ada row yang terlewat, database menyimpan informasi yang tidak konsisten; ini merupakan update anomaly.\nRujukan materi: Bab 3, hlm. 3.3–3.4\nPembahasan 22 — First Normal Form (1NF)\n1NF mengharuskan setiap cell menyimpan satu nilai. Tabel juga tidak boleh memiliki repeating group dan harus memiliki primary key yang unik.\nRujukan materi: Bab 3, hlm. 3.5–3.7\nPembahasan 23 — Functional dependency\nFunctional dependency menyatakan bahwa nilai determinant menentukan tepat satu nilai attribute yang bergantung padanya. Pada contoh, COURSE_CODE menentukan COURSE_NAME.\nRujukan materi: Bab 3, hlm. 3.8–3.9\nPembahasan 24 — Partial dependency\nPartial dependency terjadi ketika non-key attribute bergantung pada sebagian composite key saja. COURSE_NAME yang ditentukan oleh COURSE_CODE merupakan contoh pada materi.\nRujukan materi: Bab 3, hlm. 3.8–3.10\nPembahasan 25 — Second Normal Form (2NF)\n2NF mengharuskan tabel berada dalam 1NF dan tidak memiliki partial dependency. Attribute non-key harus bergantung pada keseluruhan key, bukan hanya sebagian composite key.\nRujukan materi: Bab 3, hlm. 3.10–3.13\n\nBab 3 — Normalizing and Denormalizing Data (lanjutan)\nPembahasan 26 — Transitive dependency\nTransitive dependency terjadi saat suatu attribute ditentukan secara tidak langsung melalui attribute non-key lain. Pada contoh, COURSE_CODE menentukan TEACHER_NAME, yang kemudian menentukan ROOM_NUMBER.\nRujukan materi: Bab 3, hlm. 3.9–3.10\nPembahasan 27 — Third Normal Form (3NF)\n3NF mensyaratkan tabel sudah berada dalam 2NF dan tidak memiliki transitive dependency antara non-key attribute dan key attribute. Perbaikan dilakukan dengan memisahkan fakta yang ditentukan oleh non-key attribute lain.\nRujukan materi: Bab 3, hlm. 3.14–3.16\nPembahasan 28 — Boyce-Codd Normal Form (BCNF)\nBCNF menyatakan bahwa setiap determinant harus merupakan candidate key. Materi memperkenalkan BCNF untuk menangani kondisi candidate key yang kompleks atau saling overlap.\nRujukan materi: Bab 3, hlm. 3.17–3.19\nPembahasan 29 — Denormalization\nDenormalization adalah pengenalan redundancy secara sengaja, misalnya menambahkan kolom atau tabel, untuk menyederhanakan query atau meningkatkan performa. Keputusan ini memiliki konsekuensi terhadap konsistensi dan storage.\nRujukan materi: Bab 3, hlm. 3.21–3.22\nPembahasan 30 — Trade-off denormalization\nContoh buku menyimpan biaya dan pajak transaksi agar query total penjualan cukup menjumlahkan ORDERCOST. Namun redundancy yang disengaja meningkatkan penggunaan storage dan menimbulkan kompromi dengan konsistensi data.\nRujukan materi: Bab 3, hlm. 3.21–3.22\n\nChecklist pemahaman\nSaya dapat membedakan DBMS, RDBMS, database approach, dan traditional file processing.\nSaya dapat menjelaskan entity, attribute, relationship, cardinality, dan degree.\nSaya dapat membedakan 1:1, 1:M, dan M:N serta menjelaskan mapping dasarnya.\nSaya dapat membedakan primary, candidate, alternate, foreign, dan composite key.\nSaya dapat menjelaskan redundancy, anomaly, functional dependency, partial dependency, dan transitive dependency.\nSaya dapat membedakan persyaratan 1NF, 2NF, 3NF, BCNF, dan tujuan denormalization.",
      },
    ],
  },
  {
    id: 'rdd-2',
    subjectId: 'rdd',
    number: 2,
    title: "Data Model dan ERD",
    summary: "Entity, relationship, cardinality, weak entity, mapping 1:M / M:N, relational algebra.",
    progress: 0,
    materials: [
      {
        id: 'rdd-2-m1',
        title: "Simulasi ujian RDD Materi 1–3 (pembahasan)",
        kind: 'exercise',
        duration: "40 soal",
        content: "SIMULASI UJIAN\nMODUL TEST\nRELATIONAL DATABASE DESIGN\nMateri 1 - Introduction to DBMSMateri 2 - Data ModelMateri 3 - Normalization\n40 SOAL PILIHAN GANDA  |  100 POIN\nKunci jawaban • Pembahasan • Analisis prioritas ujian\n\n1. Petunjuk dan Desain Penilaian\nDokumen ini merupakan pendamping Google Form simulasi ujian. Form berisi 40 soal pilihan ganda dengan satu jawaban paling tepat untuk setiap soal. Penilaian dilakukan otomatis oleh Google Forms melalui kunci jawaban yang ditanamkan pada script.\nKomponen\nJumlah soal\nPoin per soal\nTotal poin\nSoal konsep/pemahaman\n20\n2\n40\nSoal aplikasi/analisis\n20\n3\n60\nTOTAL\n40\n-\n100\nRumus bobot: 20 soal × 2 poin + 20 soal × 3 poin = 100 poin. Soal bernilai 3 poin umumnya meminta penerapan aturan, analisis kasus, atau pemetaan struktur; soal 2 poin berfokus pada konsep inti dan pengenalan istilah.\nSebaran soal per materi\nMateri\nNomor soal\nJumlah soal\nBobot\nMateri 1 - Introduction to DBMS\n01-10\n10\n24 poin (24%)\nMateri 2 - Data Model\n11-25\n15\n36 poin (36%)\nMateri 3 - Normalization\n26-40\n15\n40 poin (40%)\nCara membaca prediksi ujian\nSangat tinggi: konsep/kemampuan disebut langsung dalam learning outcomes dan membutuhkan pemahaman inti atau praktik yang berulang pada materi.\nTinggi: pembahasan mendapat ruang yang cukup besar dan berpotensi diuji sebagai pemahaman konsep atau penerapan kasus.\nMenengah: tetap bagian dari materi, tetapi cenderung berupa pengayaan, sejarah, atau konsep yang lebih spesifik.\nCatatan integritas akademik: label prioritas merupakan analisis berdasarkan learning outcomes, luas pembahasan, contoh, dan kemampuan yang ditekankan pada tiga PDF. Label ini bukan bocoran, kepastian, atau klaim mengetahui soal ujian sungguhan.\n2. Peta Prioritas Belajar\nSangat tinggi\nTiga level abstraksi DBMS (soal 04); Enam tahap DDLC (soal 06); Cardinality M:N (soal 15); Primary key dan foreign key (soal 17); Pemetaan relasi 1:M (soal 18); Junction table (soal 19); Atribut relationship dan junction table (soal 20); Tujuan normalization (soal 26); Functional dependency (soal 30); Full functional dependency (soal 31); Partial dependency (soal 32); Transitive dependency (soal 33); First Normal Form (1NF) (soal 34); Second Normal Form (2NF) (soal 35); Third Normal Form (3NF) (soal 36); Langkah normalisasi 1NF-3NF (soal 37).\nTinggi\nFungsi DBMS (soal 02); DDL dan DML (soal 05); Feasibility study (soal 07); Requirement Definition (soal 08); Dampak poor planning and design (soal 10); Regular dan weak entity (soal 13); Terminologi relasional (soal 16); Restrict dan Project (soal 21); Join dan Product (soal 23); Insertion anomaly (soal 27); Update anomaly (soal 28); Deletion anomaly (soal 29); BCNF (soal 38); BCNF dan overlapping candidate keys (soal 39).\nMenengah\nData vs. informasi (soal 01); Komponen DBMS (soal 03); Data dictionary (soal 09); Sejarah model database (soal 11); Hierarchical vs. Network (soal 12); Recursive relationship (soal 14); Union compatibility (soal 22); Division (soal 24); Specialization dan generalization (soal 25); Kapan BCNF dievaluasi (soal 40).\nRekomendasi urutan belajar\nMulai dari Materi 3: pahami anomaly, functional dependency, lalu latihan 1NF → 2NF → 3NF. Setelah itu pelajari kondisi khusus BCNF.\nLanjutkan Materi 2: latihan membaca cardinality, menentukan letak FK, membangun junction table untuk M:N, dan membedakan operasi relational algebra.\nAkhiri Materi 1: hafalkan tiga level abstraksi dan urutan DDLC, lalu pahami fungsi DBMS, feasibility study, requirement definition, dan data dictionary.\n3. Kunci Jawaban Ringkas\nGunakan tabel ini untuk pemeriksaan cepat. Pembahasan lengkap tersedia pada bagian berikutnya.\nNo.\nKunci / Poin\nNo.\nKunci / Poin\n01\nB / 2\n21\nB / 2\n02\nB / 2\n22\nA / 2\n03\nB / 2\n23\nB / 3\n04\nC / 3\n24\nC / 3\n05\nA / 2\n25\nB / 2\n06\nB / 3\n26\nB / 2\n07\nC / 3\n27\nA / 2\n08\nB / 2\n28\nB / 2\n09\nB / 2\n29\nC / 2\n10\nA / 3\n30\nB / 3\n11\nA / 2\n31\nC / 3\n12\nB / 2\n32\nB / 3\n13\nB / 2\n33\nC / 3\n14\nA / 2\n34\nB / 3\n15\nC / 3\n35\nB / 3\n16\nB / 2\n36\nA / 3\n17\nB / 2\n37\nB / 3\n18\nB / 3\n38\nB / 3\n19\nC / 3\n39\nB / 3\n20\nC / 3\n40\nC / 2\n\n4. Pembahasan Lengkap per Soal\nSetiap soal dilengkapi kunci, alasan jawaban, prioritas prediksi, kata kunci, dan lokasi pembahasan pada materi sumber.\nMateri 1 - Introduction to DBMS\nSOAL 01  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nManakah pernyataan yang paling tepat membedakan data dan informasi?\nA. Data adalah hasil analisis, sedangkan informasi adalah fakta mentah.\nB. Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.\nC. Data dan informasi selalu memiliki arti yang sama.\nD. Informasi hanya dapat berbentuk angka, sedangkan data hanya berbentuk teks.\nKunci: B - Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.\nPembahasan: Materi mendefinisikan data sebagai fakta mentah tentang objek atau entitas. Informasi merupakan hasil analisis dan sintesis data sehingga mempunyai makna untuk digunakan, misalnya dalam pengambilan keputusan.\nKata kunci: Data vs. informasi  |  Rujukan: Materi 1, hlm. 6\nSOAL 02  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nDua pengguna mengubah data yang sama pada waktu hampir bersamaan. DBMS menyediakan mekanisme untuk mengelola akses bersamaan dan mencegah konflik perubahan. Fitur yang dimaksud adalah ...\nA. Data abstraction\nB. Concurrency control\nC. Data modeling\nD. Data dictionary\nKunci: B - Concurrency control\nPembahasan: DBMS mengelola concurrent data access dan memonitor pembaruan agar konflik tidak terjadi. Mekanisme ini dikenal sebagai concurrency control. Pengelolaan transaksi juga memastikan perubahan dilakukan lengkap atau dibatalkan ketika transaksi gagal.\nKata kunci: Fungsi DBMS  |  Rujukan: Materi 1, hlm. 7-8 dan 10-11\nSOAL 03  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nDalam komponen DBMS, informasi tentang struktur tabel, tipe data, aturan, dan relasi disebut ...\nA. Operational data\nB. Metadata\nC. Hardware\nD. End-user data\nKunci: B - Metadata\nPembahasan: Komponen data pada DBMS mencakup data operasional dan metadata. Metadata berarti data tentang data, seperti struktur tabel, aturan, dan relasi.\nKata kunci: Komponen DBMS  |  Rujukan: Materi 1, hlm. 9\nSOAL 04  |  3 POIN   •   Prediksi: Sangat tinggi   •   Materi 1 - Introduction to DBMS\nPerhatikan tiga gambaran berikut: (1) file dan indeks penyimpanan; (2) struktur logis berupa tabel dan relasinya; (3) tampilan data yang digunakan kelompok pengguna tertentu. Urutan level abstraksi yang benar adalah ...\nA. External - Logical - Physical\nB. Logical - Physical - External\nC. Physical - Logical - External\nD. Physical - External - Logical\nKunci: C - Physical - Logical - External\nPembahasan: Physical layer menjelaskan file dan indeks penyimpanan. Logical layer menjelaskan struktur konseptual/logis database. External layer berisi view atau subschema yang menjadi sudut pandang pengguna dan aplikasi.\nKata kunci: Tiga level abstraksi DBMS  |  Rujukan: Materi 1, hlm. 10-11\nSOAL 05  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nPernyataan yang tepat mengenai DDL dan DML menurut materi adalah ...\nA. DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.\nB. DDL digunakan untuk menghapus data, sedangkan DML digunakan untuk membuat hardware.\nC. DDL dan DML hanya digunakan untuk mengatur hak akses pengguna.\nD. DDL digunakan untuk membuat laporan, sedangkan DML digunakan untuk mengatur jaringan.\nKunci: A - DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.\nPembahasan: Materi menyatakan skema didefinisikan menggunakan Data Definition Language (DDL), sementara data dimodifikasi menggunakan Data Manipulation Language (DML). Contoh umum DDL adalah CREATE/ALTER; DML meliputi INSERT/UPDATE/DELETE.\nKata kunci: DDL dan DML  |  Rujukan: Materi 1, hlm. 10-11\nSOAL 06  |  3 POIN   •   Prediksi: Sangat tinggi   •   Materi 1 - Introduction to DBMS\nUrutan enam tahap Database Development Life Cycle (DDLC) yang sesuai materi adalah ...\nA. Feasibility Study - Preliminary Planning - Conceptual Design - Requirement Definition - Implementation - Maintenance\nB. Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance\nC. Requirement Definition - Preliminary Planning - Implementation - Feasibility Study - Conceptual Design - Evaluation\nD. Preliminary Planning - Requirement Definition - Feasibility Study - Implementation - Conceptual Design - Evaluation\nKunci: B - Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance\nPembahasan: Enam tahap DDLC dalam materi adalah Preliminary Planning, Feasibility Study, Requirement Definition, Conceptual Design, Implementation, serta Database Evaluation and Maintenance. Urutan ini penting karena setiap tahap menghasilkan dasar bagi tahap berikutnya.\nKata kunci: Enam tahap DDLC  |  Rujukan: Materi 1, hlm. 12-17\nSOAL 07  |  3 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nOrganisasi sedang menghitung estimasi biaya sistem database, manfaat yang diperoleh, dan jangka waktu Return on Investment (ROI). Aspek feasibility yang sedang dianalisis adalah ...\nA. Technological feasibility\nB. Operational feasibility\nC. Economic feasibility\nD. Physical feasibility\nKunci: C - Economic feasibility\nPembahasan: Economic feasibility menganalisis biaya dan manfaat serta estimasi ROI. Technological feasibility menilai ketersediaan hardware/software dan kebutuhan pelatihan teknologi; operational feasibility menilai personel, keahlian, dan kesiapan operasional.\nKata kunci: Feasibility study  |  Rujukan: Materi 1, hlm. 13-14\nSOAL 08  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nPada tahap Requirement Definition, informasi kebutuhan pengguna dapat dikumpulkan melalui ...\nA. Hanya pengujian performa server\nB. Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada\nC. Pembuatan indeks dan trigger sebelum kebutuhan diketahui\nD. Penghapusan seluruh file lama tanpa analisis\nKunci: B - Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada\nPembahasan: Materi menyebutkan wawancara karyawan, kuesioner, dan analisis laporan/formulir sebagai sumber untuk memperoleh kebutuhan informasi. Tahap ini juga menetapkan ruang lingkup, kebutuhan hardware/software, jumlah pengguna, dan volume transaksi.\nKata kunci: Requirement Definition  |  Rujukan: Materi 1, hlm. 14-15\nSOAL 09  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nDalam tahap implementasi, data dictionary paling tepat dijelaskan sebagai ...\nA. Kumpulan data transaksi harian yang tidak memiliki struktur\nB. Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses\nC. Diagram yang hanya menggambarkan hubungan antarpengguna\nD. Aplikasi untuk menggantikan seluruh DBMS\nKunci: B - Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses\nPembahasan: Data dictionary merupakan repositori terpusat definisi struktur database. Materi juga menyebut informasi keamanan, otorisasi akses, dan standar data sehingga berfungsi sebagai pusat kendali definisi database.\nKata kunci: Data dictionary  |  Rujukan: Materi 1, hlm. 16\nSOAL 10  |  3 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nSebuah proyek database gagal digunakan karena calon pengguna utama tidak dilibatkan, data yang dikumpulkan tidak sesuai kebutuhan, dan operator tidak mendapat pelatihan. Kesimpulan yang paling sesuai materi adalah ...\nA. Masalah tersebut merupakan dampak dari perencanaan dan desain database yang buruk.\nB. Masalah tersebut menunjukkan database telah mencapai BCNF.\nC. Masalah tersebut hanya disebabkan oleh operasi JOIN.\nD. Masalah tersebut membuktikan bahwa semua database harus m",
      },
    ],
  },
  {
    id: 'rdd-3',
    subjectId: 'rdd',
    number: 3,
    title: "Normalization",
    summary: "Anomaly, functional dependency, 1NF–3NF, BCNF, dan langkah normalisasi.",
    progress: 0,
    materials: [
      {
        id: 'rdd-3-m1',
        title: "Prioritas belajar normalisasi (dari simulasi)",
        kind: 'notes',
        duration: "20 min read",
        content: "SIMULASI UJIAN\nMODUL TEST\nRELATIONAL DATABASE DESIGN\nMateri 1 - Introduction to DBMSMateri 2 - Data ModelMateri 3 - Normalization\n40 SOAL PILIHAN GANDA  |  100 POIN\nKunci jawaban • Pembahasan • Analisis prioritas ujian\n\n1. Petunjuk dan Desain Penilaian\nDokumen ini merupakan pendamping Google Form simulasi ujian. Form berisi 40 soal pilihan ganda dengan satu jawaban paling tepat untuk setiap soal. Penilaian dilakukan otomatis oleh Google Forms melalui kunci jawaban yang ditanamkan pada script.\nKomponen\nJumlah soal\nPoin per soal\nTotal poin\nSoal konsep/pemahaman\n20\n2\n40\nSoal aplikasi/analisis\n20\n3\n60\nTOTAL\n40\n-\n100\nRumus bobot: 20 soal × 2 poin + 20 soal × 3 poin = 100 poin. Soal bernilai 3 poin umumnya meminta penerapan aturan, analisis kasus, atau pemetaan struktur; soal 2 poin berfokus pada konsep inti dan pengenalan istilah.\nSebaran soal per materi\nMateri\nNomor soal\nJumlah soal\nBobot\nMateri 1 - Introduction to DBMS\n01-10\n10\n24 poin (24%)\nMateri 2 - Data Model\n11-25\n15\n36 poin (36%)\nMateri 3 - Normalization\n26-40\n15\n40 poin (40%)\nCara membaca prediksi ujian\nSangat tinggi: konsep/kemampuan disebut langsung dalam learning outcomes dan membutuhkan pemahaman inti atau praktik yang berulang pada materi.\nTinggi: pembahasan mendapat ruang yang cukup besar dan berpotensi diuji sebagai pemahaman konsep atau penerapan kasus.\nMenengah: tetap bagian dari materi, tetapi cenderung berupa pengayaan, sejarah, atau konsep yang lebih spesifik.\nCatatan integritas akademik: label prioritas merupakan analisis berdasarkan learning outcomes, luas pembahasan, contoh, dan kemampuan yang ditekankan pada tiga PDF. Label ini bukan bocoran, kepastian, atau klaim mengetahui soal ujian sungguhan.\n2. Peta Prioritas Belajar\nSangat tinggi\nTiga level abstraksi DBMS (soal 04); Enam tahap DDLC (soal 06); Cardinality M:N (soal 15); Primary key dan foreign key (soal 17); Pemetaan relasi 1:M (soal 18); Junction table (soal 19); Atribut relationship dan junction table (soal 20); Tujuan normalization (soal 26); Functional dependency (soal 30); Full functional dependency (soal 31); Partial dependency (soal 32); Transitive dependency (soal 33); First Normal Form (1NF) (soal 34); Second Normal Form (2NF) (soal 35); Third Normal Form (3NF) (soal 36); Langkah normalisasi 1NF-3NF (soal 37).\nTinggi\nFungsi DBMS (soal 02); DDL dan DML (soal 05); Feasibility study (soal 07); Requirement Definition (soal 08); Dampak poor planning and design (soal 10); Regular dan weak entity (soal 13); Terminologi relasional (soal 16); Restrict dan Project (soal 21); Join dan Product (soal 23); Insertion anomaly (soal 27); Update anomaly (soal 28); Deletion anomaly (soal 29); BCNF (soal 38); BCNF dan overlapping candidate keys (soal 39).\nMenengah\nData vs. informasi (soal 01); Komponen DBMS (soal 03); Data dictionary (soal 09); Sejarah model database (soal 11); Hierarchical vs. Network (soal 12); Recursive relationship (soal 14); Union compatibility (soal 22); Division (soal 24); Specialization dan generalization (soal 25); Kapan BCNF dievaluasi (soal 40).\nRekomendasi urutan belajar\nMulai dari Materi 3: pahami anomaly, functional dependency, lalu latihan 1NF → 2NF → 3NF. Setelah itu pelajari kondisi khusus BCNF.\nLanjutkan Materi 2: latihan membaca cardinality, menentukan letak FK, membangun junction table untuk M:N, dan membedakan operasi relational algebra.\nAkhiri Materi 1: hafalkan tiga level abstraksi dan urutan DDLC, lalu pahami fungsi DBMS, feasibility study, requirement definition, dan data dictionary.\n3. Kunci Jawaban Ringkas\nGunakan tabel ini untuk pemeriksaan cepat. Pembahasan lengkap tersedia pada bagian berikutnya.\nNo.\nKunci / Poin\nNo.\nKunci / Poin\n01\nB / 2\n21\nB / 2\n02\nB / 2\n22\nA / 2\n03\nB / 2\n23\nB / 3\n04\nC / 3\n24\nC / 3\n05\nA / 2\n25\nB / 2\n06\nB / 3\n26\nB / 2\n07\nC / 3\n27\nA / 2\n08\nB / 2\n28\nB / 2\n09\nB / 2\n29\nC / 2\n10\nA / 3\n30\nB / 3\n11\nA / 2\n31\nC / 3\n12\nB / 2\n32\nB / 3\n13\nB / 2\n33\nC / 3\n14\nA / 2\n34\nB / 3\n15\nC / 3\n35\nB / 3\n16\nB / 2\n36\nA / 3\n17\nB / 2\n37\nB / 3\n18\nB / 3\n38\nB / 3\n19\nC / 3\n39\nB / 3\n20\nC / 3\n40\nC / 2\n\n4. Pembahasan Lengkap per Soal\nSetiap soal dilengkapi kunci, alasan jawaban, prioritas prediksi, kata kunci, dan lokasi pembahasan pada materi sumber.\nMateri 1 - Introduction to DBMS\nSOAL 01  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nManakah pernyataan yang paling tepat membedakan data dan informasi?\nA. Data adalah hasil analisis, sedangkan informasi adalah fakta mentah.\nB. Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.\nC. Data dan informasi selalu memiliki arti yang sama.\nD. Informasi hanya dapat berbentuk angka, sedangkan data hanya berbentuk teks.\nKunci: B - Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.\nPembahasan: Materi mendefinisikan data sebagai fakta mentah tentang objek atau entitas. Informasi merupakan hasil analisis dan sintesis data sehingga mempunyai makna untuk digunakan, misalnya dalam pengambilan keputusan.\nKata kunci: Data vs. informasi  |  Rujukan: Materi 1, hlm. 6\nSOAL 02  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nDua pengguna mengubah data yang sama pada waktu hampir bersamaan. DBMS menyediakan mekanisme untuk mengelola akses bersamaan dan mencegah konflik perubahan. Fitur yang dimaksud adalah ...\nA. Data abstraction\nB. Concurrency control\nC. Data modeling\nD. Data dictionary\nKunci: B - Concurrency control\nPembahasan: DBMS mengelola concurrent data access dan memonitor pembaruan agar konflik tidak terjadi. Mekanisme ini dikenal sebagai concurrency control. Pengelolaan transaksi juga memastikan perubahan dilakukan lengkap atau dibatalkan ketika transaksi gagal.\nKata kunci: Fungsi DBMS  |  Rujukan: Materi 1, hlm. 7-8 dan 10-11\nSOAL 03  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nDalam komponen DBMS, informasi tentang struktur tabel, tipe data, aturan, dan relasi disebut ...\nA. Operational data\nB. Metadata\nC. Hardware\nD. End-user data\nKunci: B - Metadata\nPembahasan: Komponen data pada DBMS mencakup data operasional dan metadata. Metadata berarti data tentang data, seperti struktur tabel, aturan, dan relasi.\nKata kunci: Komponen DBMS  |  Rujukan: Materi 1, hlm. 9\nSOAL 04  |  3 POIN   •   Prediksi: Sangat tinggi   •   Materi 1 - Introduction to DBMS\nPerhatikan tiga gambaran berikut: (1) file dan indeks penyimpanan; (2) struktur logis berupa tabel dan relasinya; (3) tampilan data yang digunakan kelompok pengguna tertentu. Urutan level abstraksi yang benar adalah ...\nA. External - Logical - Physical\nB. Logical - Physical - External\nC. Physical - Logical - External\nD. Physical - External - Logical\nKunci: C - Physical - Logical - External\nPembahasan: Physical layer menjelaskan file dan indeks penyimpanan. Logical layer menjelaskan struktur konseptual/logis database. External layer berisi view atau subschema yang menjadi sudut pandang pengguna dan aplikasi.\nKata kunci: Tiga level abstraksi DBMS  |  Rujukan: Materi 1, hlm. 10-11\nSOAL 05  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nPernyataan yang tepat mengenai DDL dan DML menurut materi adalah ...\nA. DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.\nB. DDL digunakan untuk menghapus data, sedangkan DML digunakan untuk membuat hardware.\nC. DDL dan DML hanya digunakan untuk mengatur hak akses pengguna.\nD. DDL digunakan untuk membuat laporan, sedangkan DML digunakan untuk mengatur jaringan.\nKunci: A - DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.\nPembahasan: Materi menyatakan skema didefinisikan menggunakan Data Definition Language (DDL), sementara data dimodifikasi menggunakan Data Manipulation Language (DML). Contoh umum DDL adalah CREATE/ALTER; DML meliputi INSERT/UPDATE/DELETE.\nKata kunci: DDL dan DML  |  Rujukan: Materi 1, hlm. 10-11\nSOAL 06  |  3 POIN   •   Prediksi: Sangat tinggi   •   Materi 1 - Introduction to DBMS\nUrutan enam tahap Database Development Life Cycle (DDLC) yang sesuai materi adalah ...\nA. Feasibility Study - Preliminary Planning - Conceptual Design - Requirement Definition - Implementation - Maintenance\nB. Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance\nC. Requirement Definition - Preliminary Planning - Implementation - Feasibility Study - Conceptual Design - Evaluation\nD. Preliminary Planning - Requirement Definition - Feasibility Study - Implementation - Conceptual Design - Evaluation\nKunci: B - Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance\nPembahasan: Enam tahap DDLC dalam materi adalah Preliminary Planning, Feasibility Study, Requirement Definition, Conceptual Design, Implementation, serta Database Evaluation and Maintenance. Urutan ini penting karena setiap tahap menghasilkan dasar bagi tahap berikutnya.\nKata kunci: Enam tahap DDLC  |  Rujukan: Materi 1, hlm. 12-17\nSOAL 07  |  3 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nOrganisasi sedang menghitung estimasi biaya sistem database, manfaat yang diperoleh, dan jangka waktu Return on Investment (ROI). Aspek feasibility yang sedang dianalisis adalah ...\nA. Technological feasibility\nB. Operational feasibility\nC. Economic feasibility\nD. Physical feasibility\nKunci: C - Economic feasibility\nPembahasan: Economic feasibility menganalisis biaya dan manfaat serta estimasi ROI. Technological feasibility menilai ketersediaan hardware/software dan kebutuhan pelatihan teknologi; operational feasibility menilai personel, keahlian, dan kesiapan operasional.\nKata kunci: Feasibility study  |  Rujukan: Materi 1, hlm. 13-14\nSOAL 08  |  2 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nPada tahap Requirement Definition, informasi kebutuhan pengguna dapat dikumpulkan melalui ...\nA. Hanya pengujian performa server\nB. Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada\nC. Pembuatan indeks dan trigger sebelum kebutuhan diketahui\nD. Penghapusan seluruh file lama tanpa analisis\nKunci: B - Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada\nPembahasan: Materi menyebutkan wawancara karyawan, kuesioner, dan analisis laporan/formulir sebagai sumber untuk memperoleh kebutuhan informasi. Tahap ini juga menetapkan ruang lingkup, kebutuhan hardware/software, jumlah pengguna, dan volume transaksi.\nKata kunci: Requirement Definition  |  Rujukan: Materi 1, hlm. 14-15\nSOAL 09  |  2 POIN   •   Prediksi: Menengah   •   Materi 1 - Introduction to DBMS\nDalam tahap implementasi, data dictionary paling tepat dijelaskan sebagai ...\nA. Kumpulan data transaksi harian yang tidak memiliki struktur\nB. Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses\nC. Diagram yang hanya menggambarkan hubungan antarpengguna\nD. Aplikasi untuk menggantikan seluruh DBMS\nKunci: B - Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses\nPembahasan: Data dictionary merupakan repositori terpusat definisi struktur database. Materi juga menyebut informasi keamanan, otorisasi akses, dan standar data sehingga berfungsi sebagai pusat kendali definisi database.\nKata kunci: Data dictionary  |  Rujukan: Materi 1, hlm. 16\nSOAL 10  |  3 POIN   •   Prediksi: Tinggi   •   Materi 1 - Introduction to DBMS\nSebuah proyek database gagal digunakan karena calon pengguna utama tidak dilibatkan, data yang dikumpulkan tidak sesuai kebutuhan, dan operator tidak mendapat pelatihan. Kesimpulan yang paling sesuai materi adalah ...\nA. Masalah tersebut merupakan dampak dari perencanaan dan desain database yang buruk.\nB. Masalah tersebut menunjukkan database telah mencapai BCNF.\nC. Masalah tersebut hanya disebabkan oleh operasi JOIN.\nD. Masalah tersebut membuktikan bahwa semua database harus m",
      },
    ],
  },
  {
    id: 'se-1',
    subjectId: 'se',
    number: 1,
    title: "Pengantar RPL (Materi 1–2)",
    summary: "Konsep RPL, sejarah, Pressman, model proses, CMM, Cleanroom, ISO 9000.",
    progress: 0,
    materials: [
      {
        id: 'se-1-m1',
        title: "Cheat sheet Materi 1 dan 2",
        kind: 'notes',
        duration: "25 min read",
        content: "BAHAN BELAJAR MAHASISWA\nCheat Sheet Rekayasa Perangkat Lunak\nRingkasan cepat Materi 1 dan Materi 2 — untuk dibagikan setelah kuis\n\nCara menggunakan  Gunakan kata kunci untuk mengingat konsep, lalu jelaskan hubungan antar konsep dengan contoh. Ringkasan ini mengikuti istilah dan penekanan pada modul kelas.\n\nMATERI 1 — PENGANTAR REKAYASA PERANGKAT LUNAK\n1. Konsep inti\nPerangkat lunak (software): kumpulan instruksi/perintah untuk memproses informasi; tujuan utamanya mentransformasi informasi.\nRekayasa Perangkat Lunak (RPL / Software Engineering): disiplin yang membahas seluruh aspek produksi software dari analisis kebutuhan, spesifikasi, desain, coding, testing, hingga pemeliharaan; juga mencakup manajemen proyek, biaya, jadwal, personel, dokumentasi, dan kualitas.\nProgram vs prosedur: dalam definisi modul, program adalah kumpulan perintah yang dimengerti komputer; prosedur adalah perintah yang dibutuhkan pengguna dalam memproses informasi.\nSoftware process: kerangka aktivitas yang diperlukan untuk membangun software berkualitas; RPL lebih luas karena juga memasukkan metode, teknik, teknologi, dan tools.\nSWEBOK: 10 area — kebutuhan, perancangan, konstruksi, pengujian, pemeliharaan, manajemen konfigurasi, manajemen software, proses software, metode & tools, kualitas software.\n2. Sejarah dan tanggal penting\nPeriode / tanggal\nKata kunci dari modul\n1945–1965: Awal\nIstilah software engineering mulai dipakai pada akhir 1950-an/awal 1960-an; konferensi NATO tentang RPL pada 1968 dan 1969.\n1965–1985: Krisis software\nProyek gagal, biaya/jadwal bermasalah, software makin kompleks dan standar/proses belum memadai.\n1985–1989: No Silver Bullet\nFred Brooks menulis artikel pada 1987: tidak ada satu teknologi/praktik yang menyelesaikan semua masalah dengan peningkatan produktivitas 10× dalam 10 tahun.\n1990–1999: Ledakan Informasi\nInternet, e-mail, World Wide Web, serta pengelolaan gambar, peta, animasi, dan data.\n2000–sekarang: Metodologi\nKebutuhan software yang lebih murah dan cepat; modul menyebut rapid prototyping dan Extreme Programming (XP).\nEmpat era umum pada bagian sejarah modul: Era Pemula → Era Stabil → Era Mikro → Era Modern.\n3. Jenis software dan contoh dari modul\nSoftware sistem: menangani sisi internal sistem komputer. Software aplikasi: digunakan langsung untuk kebutuhan tertentu. Bahasa pemrograman disebut sebagai jenis software dalam pengelompokan modul.\nKategori/contoh yang disebut modul: antivirus; software bebas/open source (Amaya); software bisnis/perkantoran (PowerPoint, Word, Excel, Access); desain grafis (Photoshop); jaringan/e-mail (Yahoo Mail, Gmail); kompresi (WinZip, WinRAR); musik/multimedia (FLAC); pembaca gambar (ACDSee); statistik (SPSS, AMOS, Minitab).\nAntivirus berbasis signature mencari penanda virus yang telah dikenal; perlu pembaruan basis data untuk mendeteksi virus baru. Deteksi perilaku memantau tindakan mencurigakan; kelebihannya bisa mendeteksi perilaku baru, tetapi dapat memunculkan false positive.\n4. Fase RPL menurut Pressman\nFase\nPertanyaan\nKegiatan utama / kata kunci\nDefinition\nWHAT / Apa?\nSystem/information engineering, project planning, requirement analysis; fungsi, kinerja, antarmuka, batasan, kriteria sukses.\nDevelopment\nHOW / Bagaimana?\nSoftware design, code generation, software testing.\nSupport\nCHANGE / Perubahan?\nCorrection, adaptation, enhancement, prevention setelah software jadi.\n5. Model pengembangan yang disebut di Materi 1\nWaterfall / Linear Sequential: tahap berurutan; cocok saat tahapan dapat didefinisikan; keterbatasan modul adalah kebutuhan sering sulit dirinci dan pelanggan baru melihat hasil pada fase akhir.\nPrototyping: membuat contoh awal, dievaluasi pelanggan, lalu direvisi berulang; membantu saat kebutuhan belum jelas; prototipe cepat bisa mengorbankan kualitas atau kemudahan pemeliharaan jika salah dipahami sebagai produk final.\nRAD: incremental, berorientasi komponen dan berusaha memperpendek waktu pengembangan; memerlukan pemahaman requirement, komitmen, dan pemecahan modular.\nIncremental: mengirimkan core product lalu menambah fitur/fungsi secara bertahap.\nSpiral: proses iteratif yang memadukan prototyping dan pendekatan sistematis, dengan analisis risiko pada setiap putaran.\nWINWIN Spiral: spiral dengan negosiasi agar kondisi keberhasilan pelanggan dan pengembang sama-sama dapat dicapai.\nConcurrent Development: aktivitas berjalan bersamaan tetapi dapat berada pada state berbeda; perubahan satu aktivitas dapat memicu perubahan state aktivitas lain.\nComponent-Based Development dan Formal Method juga tercantum pada pembahasan model; pahami kata kunci penggunaan kembali komponen serta pendekatan formal/verifikasi.\n\nMATERI 2 — MODEL DAN PROSES PENGEMBANGAN PERANGKAT LUNAK\n6. Waterfall: tahapan dan artefak\nUrutan ringkas  Kebutuhan sistem → spesifikasi kebutuhan software → desain → implementasi → integrasi/pengujian → operasi dan perawatan. ETV = Entry–Task–Validation: setiap langkah punya masukan/kriteria dan validasi.\n\nHLD (High-Level Design): gambar arsitektur, komponen, antarmuka, jaringan, dan aliran kerja/data; menjawab struktur besar sistem.\nLLD (Low-Level Design): detail logika tiap modul, pseudocode, skema/kolom database, API request-response, dependensi, pesan error, input-output.\nCoding: menerjemahkan desain menjadi kode yang dapat dijalankan dan diuji.\nUnit Testing: menguji modul executable yang belum terintegrasi; memeriksa logika, batas, antarmuka internal, dan alur data.\nComponent Testing: menguji bagian-bagian yang telah digabung beserta antarmuka dan fungsi gabungannya.\nSystem Testing: memeriksa perilaku dan stabilitas sistem secara keseluruhan; mencakup aspek kinerja dan kegunaan seperti di modul.\nRegression Testing: memastikan fungsi lama tetap bekerja setelah perubahan atau penambahan fungsi.\nUmpan balik pelanggan / beta dan rilis: memberi peluang evaluasi dari sisi pelanggan; operasi dan perawatan menangani penggunaan setelah rilis.\n7. Bandingkan model berdasarkan kata kunci\nModel\nKata kunci\nGunakan / waspadai\nWaterfall\nLinear, tahapan, validasi tiap tahap\nStruktur mudah ditelusuri; perubahan kebutuhan terlambat dapat mahal.\nPrototyping\nContoh awal, evaluasi pengguna, revisi\nCocok jika kebutuhan/tampilan belum jelas; jangan anggap prototipe cepat sebagai produk berkualitas final.\nSpiral\nIterasi + analisis risiko + prototipe\nMenekankan risiko; penilaian risiko memerlukan keahlian dan biaya/waktu.\nIteratif / IDP\nSiklus analisis, rancangan, risiko, uji, integrasi, rilis\nBelajar dari feedback dan melepaskan iterasi bertahap.\nObject-Oriented\nObjek = data + operasi; kelas; hierarki; reuse\nMemudahkan pemodelan kelas/relasi dan penggunaan kembali.\nCleanroom\nPencegahan cacat, metode formal, pengujian statistik, MTTF\nFokus pada keandalan; modul mencatat kebutuhan pelatihan/formalisme dan pertanyaan skalabilitas.\nConcurrent\nAktivitas bersamaan dengan state berbeda\nPerubahan satu aktivitas dapat mengubah status aktivitas lainnya.\n8. SEI-CMM: lima tingkat kematangan\nLevel\nNama\nKata kunci\n1\nInitial\nKacau; biaya, jadwal, kualitas sulit diprediksi.\n2\nRepeatable\nPraktik manajemen proyek mulai dapat diulang; prosedur masih relatif informal.\n3\nDefined\nProses organisasi ditetapkan/didefinisikan dan pelatihan/koordinasi mulai terstruktur.\n4\nManaged\nPengukuran kuantitatif dan pengendalian statistik terhadap kualitas/proses.\n5\nOptimizing\nPencegahan error, inovasi teknologi, perubahan dan peningkatan proses berkelanjutan.\n9. Kualitas proses: Cleanroom, Malcolm Baldrige, ISO 9000\nCleanroom: proses formal yang berfokus pada pencegahan cacat, verifikasi formal dan pengujian statistik. MTTF = Mean Time To Failure; ukuran keandalan yang digunakan pada pembahasan Cleanroom di modul.\nMalcolm Baldrige: penilaian kualitas/manajemen organisasi yang luas; kategori pada modul mencakup kepemimpinan, strategi, fokus pelanggan/pasar, informasi dan analisis, SDM, manajemen proses, hasil bisnis/kualitas, dan kepuasan pelanggan sesuai penyajian bagian terkait.\nISO 9000: kumpulan standar/panduan sistem manajemen mutu. Penekanannya pada dokumentasi, pengendalian dokumen, pemeriksaan, rekaman kualitas, tindakan perbaikan dan prosedur. Prinsip ringkas modul: “Katakan apa yang anda lakukan, lakukan apa yang anda katakan, dan buktikan.”\nHubungan: ISO 9000 menekankan sistem mutu dan kontrol proses; Malcolm Baldrige menilai proses dan hasil manajemen kualitas lebih luas. Modul menjelaskan keduanya dapat saling melengkapi.\n10. Istilah penting (glossary cepat)\nIstilah\nMakna\nRPL / Software Engineering\nDisiplin untuk seluruh aspek produksi, operasi, pemeliharaan dan kualitas software.\nSDLC\nSoftware Development Life Cycle; siklus aktivitas pengembangan yang membentuk proses.\nRequirement\nKebutuhan/persyaratan fungsi dan karakteristik sistem.\nHLD / LLD\nDesain tingkat tinggi / desain detail tingkat modul.\nUnit / Component / System / Regression Test\nPengujian modul terpisah / gabungan komponen / sistem keseluruhan / memastikan fungsi lama tetap berjalan.\nPrototype\nContoh awal untuk menjelaskan kebutuhan dan memperoleh feedback.\nIterasi\nPengulangan proses untuk memperbaiki solusi berdasarkan evaluasi.\nRisk Analysis\nIdentifikasi dan penilaian risiko, menjadi fokus utama pada Spiral.\nMTTF\nMean Time To Failure; ukuran waktu antar kegagalan yang disebut dalam Cleanroom.\nCMM / CMMI\nKerangka/model kematangan dan peningkatan proses organisasi.\nPSP / TSP\nPersonal Software Process / Team Software Process; praktik disiplin di tingkat individu/tim sebagaimana disebut modul.\nMalcolm Baldrige / ISO 9000\nPendekatan penilaian kualitas dan standar sistem manajemen mutu.\n11. Strategi menjawab soal studi kasus\nTentukan dulu keadaan kebutuhan: sudah jelas atau masih perlu dieksplorasi melalui prototype?\nPeriksa tingkat risiko: jika risiko teknis/proyek menjadi perhatian utama, pertimbangkan ciri Spiral yang berulang dan menganalisis risiko.\nPeriksa kebutuhan rilis bertahap dan feedback: model iteratif/Incremental menekankan penambahan kemampuan per iterasi.\nUntuk soal pengujian, identifikasi objek yang diuji: satu modul, gabungan komponen, sistem utuh, atau regresi setelah perubahan.\nUntuk soal kualitas organisasi, bedakan kematangan proses (SEI-CMM), pencegahan cacat dan pengujian statistik (Cleanroom), sistem manajemen mutu/dokumentasi (ISO 9000), serta penilaian kualitas yang lebih luas (Malcolm Baldrige).\nCatatan: istilah dan tahun pada ringkasan mengikuti isi modul yang digunakan di kelas. Untuk pembelajaran, prioritaskan definisi dan framing dari materi dosen.",
      },
      {
        id: 'se-1-m2',
        title: "Pembahasan kuis Materi 1–2",
        kind: 'exercise',
        duration: "40 PG",
        content: "DOKUMEN PENGAJAR\nKunci Jawaban dan Pembahasan Kuis\nRekayasa Perangkat Lunak — Materi 1: Pengantar RPL | Materi 2: Model dan Proses Pengembangan\n\nKomposisi nilai  50 soal = 100 poin. 40 pilihan ganda × 2 poin = 80 poin; 10 esai × 2 poin = 20 poin. Pilihan ganda dinilai otomatis; esai dinilai dosen menggunakan rubrik.\n\nCatatan sumber  Isi dan kunci disusun berdasarkan dua PDF modul yang diberikan. Nomor halaman pada rujukan adalah nomor halaman tercetak di modul; setiap nomor juga menyebut bab.\n\nBagian A — Materi 1: Pengantar Rekayasa Perangkat Lunak\nPilihan Ganda (20 soal × 2 poin = 40 poin)\nM1-01. Menurut modul, Rekayasa Perangkat Lunak (RPL) paling tepat dipahami sebagai ...\nA. kegiatan menulis kode program saja\nB. disiplin yang mencakup seluruh aspek produksi software dari kebutuhan hingga pemeliharaan\nC. kegiatan memasang perangkat keras komputer\nD. proses menguji software setelah seluruh proyek selesai\nKunci: B. disiplin yang mencakup seluruh aspek produksi software dari kebutuhan hingga pemeliharaan\nPembahasan: Modul menjelaskan bahwa RPL mencakup analisis kebutuhan, spesifikasi, desain, coding, testing, pemeliharaan, serta aspek produksi seperti manajemen proyek, biaya, jadwal, personel, dan kualitas. (Bab 1, hlm. 6–7)\nM1-02. Tujuan utama perangkat lunak menurut Bab 1 adalah ...\nA. mengubah perangkat keras menjadi lebih cepat\nB. mentransformasi informasi: menghasilkan, mengatur, memperoleh, mengubah, menampilkan, dan mentransmisikannya\nC. menggantikan seluruh peran pengguna\nD. membatasi pertukaran data antar sistem\nKunci: B. mentransformasi informasi: menghasilkan, mengatur, memperoleh, mengubah, menampilkan, dan mentransmisikannya\nPembahasan: Modul menyebut software sebagai alat untuk mentransformasi informasi dan melakukan berbagai operasi terhadap informasi. (Bab 1, hlm. 2)\nM1-03. Salah satu akar krisis perangkat lunak pada 1960-an hingga 1980-an menurut modul adalah ...\nA. hardware tidak pernah mengalami perkembangan\nB. ketiadaan standar dan proses pengembangan yang memadai sementara software makin kompleks\nC. semua software dikembangkan menggunakan prototyping\nD. pengguna tidak membutuhkan software berkualitas\nKunci: B. ketiadaan standar dan proses pengembangan yang memadai sementara software makin kompleks\nPembahasan: Modul mengaitkan krisis dengan tidak adanya standar, pertumbuhan kompleksitas dan kebutuhan, desain yang kurang, serta keterbatasan sumber daya. (Bab 1, hlm. 3–4)\nM1-04. Apa gagasan utama artikel *No Silver Bullet* yang ditulis Fred Brooks pada 1987?\nA. satu bahasa pemrograman dapat menyelesaikan semua masalah software\nB. tidak ada satu teknologi atau praktik yang menjamin peningkatan produktivitas pengembangan 10 kali dalam 10 tahun\nC. pengujian tidak lagi diperlukan pada software modern\nD. software hanya dapat dibangun secara formal\nKunci: B. tidak ada satu teknologi atau praktik yang menjamin peningkatan produktivitas pengembangan 10 kali dalam 10 tahun\nPembahasan: Modul menyatakan bahwa Brooks berpendapat tidak ada satu teknologi atau praktik yang sanggup meningkatkan produktivitas 10 kali lipat dalam 10 tahun. (Bab 1, hlm. 5)\nM1-05. Ciri yang sesuai dengan Era Stabil dalam sejarah software pada modul adalah ...\nA. software dan hardware selalu berupa satu kesatuan kabel\nB. muncul multitasking, multiuser, real-time, serta pemisahan program dan data\nC. software hanya dibuat untuk komputer pribadi\nD. software tertanam di hampir semua alat rumah tangga dan selalu dibuat seorang diri\nKunci: B. muncul multitasking, multiuser, real-time, serta pemisahan program dan data\nPembahasan: Era Stabil ditandai penggunaan oleh industri/perusahaan, multitasking, multiuser, real-time, serta mulai dikenalnya pemisahan program dengan data. (Bab 1, hlm. 4)\nM1-06. Pembedaan yang disebutkan dalam Era Mikro adalah ...\nA. software jaringan dan antivirus\nB. software bebas dan software komersial\nC. software sistem untuk menangani sisi internal dan software aplikasi untuk kebutuhan pengguna\nD. software yang diuji dan software yang tidak diuji\nKunci: C. software sistem untuk menangani sisi internal dan software aplikasi untuk kebutuhan pengguna\nPembahasan: Modul membedakan software sistem yang menangani sisi internal dan software aplikasi yang digunakan langsung untuk kebutuhan tertentu. (Bab 1, hlm. 4)\nM1-07. Apa karakteristik utama Era Modern yang ditekankan modul?\nA. software hanya ditemukan di mainframe\nB. pembuatan software menjadi pekerjaan tim lintas disiplin dan software hadir di banyak perangkat\nC. database belum dikenal\nD. setiap aplikasi harus dibuat tanpa proses atau dokumentasi\nKunci: B. pembuatan software menjadi pekerjaan tim lintas disiplin dan software hadir di banyak perangkat\nPembahasan: Modul menyebut software tersebar dari superkomputer hingga perangkat genggam dan alat elektronik, serta dikembangkan oleh banyak orang melalui beberapa tahap. (Bab 1, hlm. 4)\nM1-08. Menurut modul, salah satu ciri Ledakan Informasi pada 1990–1999 adalah ...\nA. berkurangnya kebutuhan e-mail dan WWW\nB. pertumbuhan internet dan permintaan layanan e-mail serta World Wide Web\nC. hilangnya kebutuhan pengelolaan gambar\nD. software kembali dikembangkan hanya sebagai sambungan kabel\nKunci: B. pertumbuhan internet dan permintaan layanan e-mail serta World Wide Web\nPembahasan: Modul menghubungkan periode 1990–1999 dengan pertumbuhan internet, e-mail, WWW, serta kebutuhan mengelola peta, foto, gambar, animasi, dan data. (Bab 1, hlm. 5)\nM1-09. Pernyataan yang paling sesuai dengan pembedaan istilah dalam modul adalah ...\nA. program adalah instruksi untuk pengguna, sedangkan prosedur adalah kode yang dipahami komputer\nB. software dapat mencakup program atau prosedur; program berisi perintah yang dimengerti komputer, sedangkan prosedur membantu pengguna memproses informasi\nC. software hanya berarti kode sumber\nD. prosedur selalu harus ditulis dalam bahasa mesin\nKunci: B. software dapat mencakup program atau prosedur; program berisi perintah yang dimengerti komputer, sedangkan prosedur membantu pengguna memproses informasi\nPembahasan: Pada definisi yang dikutip modul, software adalah seluruh perintah untuk memproses informasi, dan dapat berupa program atau prosedur; program dipahami komputer, prosedur dibutuhkan pengguna. (Bab 1, hlm. 6)\nM1-10. Manakah yang termasuk area pengetahuan SWEBOK yang disebutkan dalam modul?\nA. manajemen kualitas perangkat lunak\nB. manajemen gedung perkantoran\nC. desain mekanik mesin\nD. pengelolaan inventaris fisik saja\nKunci: A. manajemen kualitas perangkat lunak\nPembahasan: SWEBOK dalam modul memuat 10 area, antara lain kebutuhan, perancangan, konstruksi, pengujian, pemeliharaan, manajemen konfigurasi, manajemen, proses, metode dan tool, serta kualitas software. (Bab 1, hlm. 7)\nM1-11. Manakah contoh dampak sosial RPL yang dijelaskan dalam modul?\nA. semua komunikasi harus berlangsung tatap muka\nB. e-mail, WWW, dan jejaring sosial memungkinkan cara komunikasi baru dan lebih instan\nC. software tidak berpengaruh pada komunikasi\nD. software hanya mengubah bentuk perangkat keras\nKunci: B. e-mail, WWW, dan jejaring sosial memungkinkan cara komunikasi baru dan lebih instan\nPembahasan: Modul menjelaskan bahwa e-mail dan WWW mengubah cara manusia berinteraksi dan memungkinkan komunikasi melalui jaringan sosial. (Bab 1, hlm. 7–8)\nM1-12. Keterbatasan deteksi antivirus berbasis *virus signature database* adalah ...\nA. tidak dapat mendeteksi file yang sudah dikenal\nB. tidak dapat mendeteksi virus baru sebelum penanda virusnya tersedia pada basis data\nC. selalu mendeteksi seluruh perilaku berbahaya secara sempurna\nD. hanya dapat bekerja ketika komputer dimatikan\nKunci: B. tidak dapat mendeteksi virus baru sebelum penanda virusnya tersedia pada basis data\nPembahasan: Menurut modul, metode signature cepat dan dapat diandalkan untuk virus yang sudah dianalisis, tetapi tidak mendeteksi virus baru sampai definisinya diperbarui. (Bab 1, hlm. 8–9)\nM1-13. Keuntungan dan kelemahan yang sesuai dengan deteksi perilaku antivirus adalah ...\nA. dapat mengenali per",
      },
    ],
  },
  {
    id: 'se-2',
    subjectId: 'se',
    number: 2,
    title: "Materi 3–4",
    summary: "Ringkasan lanjut proses, kualitas, dan praktik RPL Materi 3–4.",
    progress: 0,
    materials: [
      {
        id: 'se-2-m1',
        title: "Cheat sheet Materi 3 dan 4",
        kind: 'notes',
        duration: "25 min read",
        content: "CHEAT SHEET REKAYASA PERANGKAT LUNAK\nRangkuman Materi 3 dan Materi 4\nBAGIKAN SETELAH KUIS SELESAI\n\nCara memakai cheat sheetGunakan sebagai peta konsep dan pengingat istilah. Poin di bawah merangkum kerangka dan contoh yang dibahas modul; untuk membuat diagram, tetap validasi requirement bersama stakeholder dan pastikan alur/model konsisten.\n\nMATERI 3 — Kebutuhan, Tool dan Metode Rekayasa Perangkat Lunak\n1. Requirement dan kualitas requirement\nRequirement adalah atribut/kemampuan/kualitas yang dibutuhkan agar sistem memberi nilai dan kegunaan bagi customer/user. Requirement menjadi dasar desain, development, testing, implementation, dan operation. Salah paham requirement meningkatkan rework serta biaya/waktu.\nKriteria\nInti yang diingat\nPerlu\nMewakili kebutuhan riil.\nFeasible / dapat dilaksanakan\nRealistis di dalam anggaran dan jadwal.\nBenar\nFaktual serta memungkinkan secara teknis/legal.\nSingkat\nCukup, tidak bertele-tele.\nJelas / tidak ambigu\nHanya satu interpretasi.\nLengkap\nKondisi relevan tidak tertinggal.\nKonsisten\nTidak konflik dengan requirement lain.\nDapat dibuktikan\nImplementasi dapat diverifikasi.\nDapat ditelusuri\nSumber dapat ditautkan ke desain, kode, test, dokumentasi.\nDialokasikan\nDitugaskan pada komponen sistem.\nDesain independen\nTidak terlalu cepat mengunci solusi implementasi.\nTidak redundan\nTidak menggandakan requirement lain.\nIdentifier unik\nSetiap requirement memiliki ID unik.\nBahasa standar\nModul menganjurkan requirement menggunakan kata “harus”.\n2. Tujuh fungsi Requirements Engineering\nInception — memulai pembicaraan tentang kebutuhan dan peluang bisnis.\nElicitation — memperoleh kebutuhan dari client/user.\nElaboration — memperjelas dan memodelkan fungsi, fitur, dan batasan.\nNegotiation — menyelesaikan konflik kebutuhan atau prioritas.\nSpecification — mendokumentasikan kebutuhan dalam dokumen, model, skenario, atau prototype.\nValidation — memeriksa apakah requirement diterima, konsisten, lengkap, dan bebas kesalahan.\nManagement — mengidentifikasi, mengontrol, dan melacak perubahan kebutuhan sepanjang proyek.\n3. Requirement analysis, FAST, dan QFD\nRequirement Analysis berfokus pada WHAT, bukan HOW: data, fungsi, behavior, interface, dan constraints yang dibutuhkan. Lima bagian yang disebut modul: Problem recognition; Evaluation and synthesis; Modeling; Specification; Review.\nMetode\nFokus\nKata kunci\nFAST\nKolaborasi customer + developer dalam pertemuan yang difasilitasi.\nFasilitator, agenda, aturan partisipasi, definisi kebutuhan awal.\nQFD\nMenerjemahkan kebutuhan pelanggan menjadi kebutuhan teknis.\nNormal, Expected, Exciting; nilai dan kepuasan pelanggan.\n4. Use-case dan Activity Diagram\nActor adalah entitas eksternal yang berinteraksi dengan sistem berdasarkan role; bukan selalu orang. Actor biasanya kata benda, use-case biasanya kata kerja.\nUse-case menjelaskan interaksi/fungsi yang disediakan sistem untuk actor. Diagram ini tidak menggambarkan urutan alur secara rinci.\n«include» / «uses» pada contoh modul: memanfaatkan perilaku umum yang dapat digunakan kembali.\n«extend» pada contoh modul: menambahkan perilaku khusus/bersyarat pada use-case yang sudah ada.\nActivity Diagram menunjukkan langkah aktivitas secara grafis; swimlane menandai objek/kelas/area yang bertanggung jawab. Skenario exception (misalnya PIN salah atau saldo tidak cukup) juga perlu dipikirkan.\n \n5. Software Requirements Specification (SRS)\nBagian\nApa yang dicakup\nIntroduction\nPurpose, Scope, Definition, Reference, Overview.\nInformation Description\nProduct Perspective/Benefit, Use-Case Model, Work Plan, Assumptions and Dependencies.\nFunctional Description / Specific Requirements\nFungsi, input/process/output, interface, behavior, batasan, performance dan atribut kualitas.\nValidation Criteria\nCara menilai keberhasilan requirement dan test yang dibutuhkan.\nBibliography and Appendix\nReferensi dan informasi pelengkap.\nCatatan sumber: modul menyebut IEEE/ANSI 830-1993 sebagai standar struktur dokumen kebutuhan. Cantumkan tahun ini sebagai rujukan historis yang ada pada modul, bukan sebagai klaim bahwa itu versi standar terbaru.\n6. Kelompok tool dan metode\nKelompok tool dalam modul: Requirements; Design; Construction; Testing; Maintenance. Tool dapat mengotomatisasi tugas berulang dan mendukung proses, tetapi tidak menggantikan analisis kebutuhan.\nMetode heuristik: pendekatan informal untuk masalah yang sulit/ill-structured; tidak menjamin solusi optimum, tetapi mencari solusi yang memuaskan atau mendekati optimum.\nMetode formal: menggunakan representasi matematika dan verifikasi/pembuktian logis; dapat relevan untuk sistem kritis, namun lebih kompleks dan bukan pilihan paling praktis untuk setiap proyek.\nMetode prototipe: menggunakan prototype untuk memperjelas kebutuhan dan memperoleh masukan sebelum atau selama pengembangan produk.\n\nMATERI 4 — Pemodelan Analisis\n1. Tujuan Analysis Modeling\nMenggambarkan apa yang diperlukan sistem.\nMenentukan dasar desain software.\nMenetapkan requirement yang dapat divalidasi ketika software selesai.\nTiga model besar: Data Model (ERD), Functional/Data Flow Model (DFD), dan Behavioral Model (STD). Data Dictionary menjadi daftar definisi yang menyamakan pemahaman tentang data.\n2. ERD: Data Object, Attribute, Relationship\nData Object / Entity: objek informasi yang digunakan atau dihasilkan sistem.\nAttribute: properti data object; setidaknya satu attribute kunci menjadi identifier.\nRelationship: asosiasi antar data object; perlu diberi makna/nama.\nCardinality: jumlah keterhubungan antar object — One-to-One (1:1), One-to-Many (1:N), Many-to-Many (M:N).\nModality: participation optional (0) atau mandatory (1) sebagaimana notasi dalam modul.\nERD dikenalkan oleh Peter Chen pada 1977 menurut modul.\n3. DFD: simbol dan level\nSimbol\nMakna\nIngat\nLingkaran / bubble\nProcess\nMentransformasikan input menjadi output.\nPersegi panjang\nExternal Entity\nSumber/tujuan data di luar boundary sistem.\nPanah berlabel\nData Flow\nMenunjukkan data dan arah alirannya.\nDua garis paralel\nData Store\nData/file yang disimpan dan digunakan process.\nContext Diagram / DFD Level 0: satu process utama dan interaksi input/output dengan external entity; sesuai petunjuk modul, tidak menampilkan Data Store.\nDFD Level 1: mengurai fungsi utama menjadi beberapa process.\nDFD Level 2: mengurai satu process Level 1 menjadi subproses yang lebih rinci.\nDFD bukan Flowchart: DFD berfokus pada arus/transformasi data, bukan urutan kejadian atau kontrol logis secara eksplisit.\nAturan penting: setiap data flow diberi label; nama process/entity unik; setiap process setidaknya memiliki input dan output; arah data flow dari sumber ke tujuan; jaga konsistensi antarleveI.\n4. SIPus CCIT–TIPS dan Process Specification\nPada DFD Level 1 SIPus CCIT–TIPS di modul terdapat tujuh process: Peminjaman, Pengembalian, Tambah Buku, Hapus Buku, Tambah Anggota, Hapus Anggota, dan Pencarian Data. Contoh data store mencakup Buku, Anggota, dan Peminjaman.\nProcess Specification menjelaskan input, operasi, dan output satu process. Contoh peminjaman memakai nomor buku, nomor anggota, dan tanggal peminjaman untuk mencatat transaksi ke database; process display mengambil data yang cocok untuk ditampilkan.\n5. State Transition Diagram (STD)\nSTD menggambarkan state sistem, event pemicu, dan transition/aksi sebagai respons. Gunakan untuk memeriksa apakah perilaku sistem lengkap: untuk setiap state, pertimbangkan event yang mungkin terjadi serta state tujuan/responsnya. Contoh modul: elevator dan SafeHome.\n6. Data Dictionary dan CASE Tools\nName: nama utama elemen data.\nAlias: nama lain untuk elemen yang sama.\nWhere used/how-used: process yang memakai data dan cara pemakaiannya.\nContent Description: definisi/komposisi elemen data.\nSupplementary Information: tipe data atau informasi tambahan.\nCASE Tools membantu memelihara Data Dictionary agar tetap up to date pada sistem yang relatif besar.\nEasyCASE Professional 4.2 dalam modul mendukung pemodelan DFD dengan pilihan metodologi Yourdon (DFD) atau Gane & Sarson (DFD).\n7. Metode analisis klasik yang disebut modul\nDSSD — Data Structured Systems Development; modul mencantumkan Warnier (1981) dan Orr (1981). Nama metode menekankan pendekatan berdasarkan struktur data.\nJSD — Jackson System Development; modul mencantumkan Jackson (1983). Ingat sebagai salah satu metode analisis klasik yang disebut dalam overview modul.\nSADT — Structured Analysis and Design Technique; modul mencantumkan Ross (1977, 1985). Ingat sebagai pendekatan terstruktur untuk analisis dan desain.\nTanggal dan tahun penting (sesuai modul)\nTahun\nPeristiwa/rujukan\n1970-an\nQFD disebut mulai digunakan pada industri perkapalan Kobe, Jepang, menurut modul Bab 3.\n1977\nPeter Chen memperkenalkan ERD menurut modul Bab 4.\n1977 / 1985\nRoss menerbitkan rujukan SADT pada tahun-tahun tersebut sesuai daftar pada modul.\n1981\nWarnier dan Orr dikaitkan dengan DSSD dalam modul.\n1983\nJackson dikaitkan dengan JSD dalam modul.\n1985 / 1987\nWard (1985) dan Hatley (1987) disebut dalam konteks pemodelan tingkah laku pada Bab 4.\n1993\nIEEE/ANSI 830-1993 disebut modul sebagai rujukan struktur dokumen kebutuhan.\nKeyword cepat sebelum ujian\nRequirement quality • traceability • feasibility • Inception/Elicitation/Elaboration/Negotiation/Specification/Validation/Management • FAST • QFD • actor • use-case • «include»/«extend» • Activity Diagram • SRS • Functional/Non-functional Requirement • ERD • Entity/Attribute/Relationship • Cardinality/Modality • DFD symbols • Context Diagram/Level 0 • Level 1/2 • Process Specification • STD • State/Event/Transition • Data Dictionary • CASE Tools • EasyCASE • Yourdon • Gane & Sarson.\nSumber: Modul Software Engineering Bab 3 (halaman cetak 50–77) dan Bab 4 (halaman cetak 78–111), disesuaikan dengan PDF yang diberikan pengajar.",
      },
      {
        id: 'se-2-m2',
        title: "Pembahasan kuis Materi 3–4",
        kind: 'exercise',
        duration: "kuis",
        content: "PEMBAHASAN KUIS GABUNGAN\nRekayasa Perangkat Lunak — Materi 3 dan Materi 4\nDokumen untuk mahasiswa setelah kuis selesai. Berisi pembahasan konsep untuk 40 soal pilihan ganda dan contoh pembahasan 10 soal esai. Pilihan A–D, tanda kunci, dan rubrik internal pengajar tidak disertakan.\n\nKomposisi: Materi 3: 20 pilihan ganda + 5 esai  |  Materi 4: 20 pilihan ganda + 5 esai  |  Total: 50 soal\nMATERI 3 — Kebutuhan, Tool dan Metode Rekayasa Perangkat Lunak\nPembahasan Pilihan Ganda\n01. Requirement sebagai dasar pengembangan\nPembahasan. Requirement menjadi dasar desain, development, testing, implementation, dan operation. Salah paham di tahap ini dapat menimbulkan rework.\nRujukan modul: Bab 3 §3.1, hlm. 50–51\n02. Aktivitas requirement sepanjang system life cycle\nPembahasan. Modul menyebut identifikasi stakeholder, analisis, prioritisasi, penetapan, dan tracking requirement; pengelolaan perubahan berlanjut selama siklus hidup.\nRujukan modul: Bab 3 §3.2, hlm. 51\n03. Kejelasan dan ambiguitas requirement\nPembahasan. Requirement yang jelas/tidak ambigu hanya dapat diinterpretasikan dengan satu cara.\nRujukan modul: Bab 3 §3.3, hlm. 52\n04. Feasibility terhadap anggaran dan jadwal\nPembahasan. Kriteria dapat dilaksanakan berarti requirement layak dicapai di dalam anggaran dan jadwal.\nRujukan modul: Bab 3 §3.3, hlm. 52\n05. Requirement traceability\nPembahasan. Traceability memungkinkan sumber dan perkembangan requirement ditelusuri hingga artefak seperti desain, kode, pengujian, dan dokumentasi.\nRujukan modul: Bab 3 §3.3, hlm. 52\n06. Negotiation untuk konflik kebutuhan\nPembahasan. Negotiation digunakan saat terjadi konflik kepentingan atau perbedaan kebutuhan di antara pelanggan/pengguna.\nRujukan modul: Bab 3 §3.4, hlm. 55\n07. Tujuan Validation\nPembahasan. Validation memeriksa kualitas spesifikasi agar requirement dapat diterima, konsisten, lengkap, dan bebas kesalahan.\nRujukan modul: Bab 3 §3.4, hlm. 55\n08. Fungsi dokumen requirement: what, bukan how\nPembahasan. Dokumen kebutuhan menyatakan apa yang diperlukan/dilakukan sistem, bukan bagaimana spesifikasi itu diterapkan.\nRujukan modul: Bab 3 §3.6, hlm. 56\n09. Validation Criteria pada SRS\nPembahasan. Validation Criteria menjadi dasar untuk meninjau requirement, menilai keberhasilan aplikasi, dan menentukan pengujian yang diperlukan.\nRujukan modul: Bab 3 §3.8, hlm. 70\n10. Lima aktivitas Software Requirement Analysis\nPembahasan. Modul mengelompokkan software requirement analysis menjadi problem recognition, evaluation and synthesis, modeling, specification, dan review.\nRujukan modul: Bab 3 §3.7, hlm. 57\n11. Fokus what vs. how saat requirement analysis\nPembahasan. Analisis berfokus pada data yang dibutuhkan/dihasilkan, fungsi, behavior, interface, dan batasan sistem.\nRujukan modul: Bab 3 §3.7, hlm. 58\n12. Kolaborasi dalam FAST\nPembahasan. FAST mendorong tim gabungan pelanggan–developer, fasilitator, agenda, dan mekanisme definisi untuk mengenali masalah dan menyepakati requirement awal.\nRujukan modul: Bab 3 §3.7.1, hlm. 59–60\n13. Fungsi Quality Function Deployment (QFD)\nPembahasan. QFD menerjemahkan kebutuhan pelanggan menjadi kebutuhan teknis dan berkonsentrasi pada nilai serta kepuasan pelanggan.\nRujukan modul: Bab 3 §3.7.2, hlm. 60\n14. Kebutuhan normal pada QFD\nPembahasan. Kebutuhan normal adalah tujuan atau target yang dinyatakan pelanggan selama pertemuan, misalnya fungsi sistem khusus atau tingkat kinerja.\nRujukan modul: Bab 3 §3.7.2, hlm. 60\n15. Kebutuhan exciting pada QFD\nPembahasan. QFD menyebut fitur yang melampaui harapan dan memberi kepuasan tinggi sebagai kebutuhan yang menarik.\nRujukan modul: Bab 3 §3.7.2, hlm. 60\n16. Actor pada Use-case Diagram\nPembahasan. Actor ditentukan oleh role terhadap sistem dan berada di luar sistem; actor dapat berupa orang, perangkat keras, atau sistem lain.\nRujukan modul: Bab 3 §3.7.3, hlm. 61–62\n17. Konvensi penamaan actor dan use-case\nPembahasan. Modul menyarankan actor biasanya ditulis sebagai kata benda dan use-case sebagai kata kerja.\nRujukan modul: Bab 3 §3.7.3, hlm. 62\n18. Relasi «include» pada reuse use-case\nPembahasan. Modul menggambarkan «uses»/«include» sebagai use-case yang menggunakan perilaku yang telah tersedia, misalnya perilaku umum transfer keuangan.\nRujukan modul: Bab 3 §3.7.3, hlm. 63–64\n19. Informasi alur dalam Activity Diagram\nPembahasan. Activity Diagram menggambarkan skenario secara grafis; swimlane menunjukkan aktivitas yang berada pada objek/kelas tertentu. Modul juga menganjurkan exception dimodelkan.\nRujukan modul: Bab 3 §3.7.3, hlm. 67–69\n20. Kelompok metode rekayasa perangkat lunak\nPembahasan. Modul membagi metode menjadi heuristik (informal), formal (berbasis matematika), prototipe (berdasarkan prototype), dan metode lainnya.\nRujukan modul: Bab 3 §3.10, hlm. 75–77\nPembahasan Soal Esai\nEsai 1. Sebuah klien meminta “aplikasi harus cepat dan mudah digunakan”. Jelaskan mengapa requirement ini belum cukup baik, lalu tuliskan satu Functional Requirement dan satu Non-functional Requirement yang lebih jelas serta dapat diverifikasi untuk sistem pendaftaran seminar.\nPembahasan / contoh jawaban. Pernyataan “cepat dan mudah” ambigu serta tidak dapat diuji tanpa ukuran. Contoh FR: “Sistem harus memungkinkan mahasiswa mendaftar seminar dengan memilih sesi yang masih tersedia dan mengirimkan konfirmasi pendaftaran.” Contoh NFR: “Pada beban 100 pengguna bersamaan, 95% permintaan pencarian sesi harus mendapat respons dalam ≤2 detik.” Ukuran performa adalah contoh rancangan jawaban, bukan angka yang ditetapkan modul.\nEsai 2. Sebutkan dan jelaskan secara ringkas tujuh fungsi Requirements Engineering menurut modul. Mengapa Validation dan Management tidak boleh diabaikan?\nPembahasan / contoh jawaban. Inception: memulai pembicaraan kebutuhan; Elicitation: memperoleh kebutuhan dari klien; Elaboration: memperjelas dan memodelkan fungsi/fitur/batasan; Negotiation: menyelesaikan konflik kebutuhan; Specification: mendokumentasikan kebutuhan dalam dokumen/model/skenario/prototipe; Validation: memeriksa penerimaan, konsistensi, kelengkapan, dan kesalahan; Management: mengidentifikasi, mengontrol, dan melacak perubahan kebutuhan selama proyek. Validation menjaga mutu spesifikasi, sedangkan Management menjaga perubahan tetap terkendali.\nEsai 3. Untuk sistem pendaftaran seminar kampus, identifikasi minimal dua actor dan empat use-case. Jelaskan satu contoh perilaku yang cocok menjadi «include» dan satu kondisi tambahan yang cocok menjadi «extend» sesuai pembahasan reuse use-case pada modul.\nPembahasan / contoh jawaban. Contoh actor: Mahasiswa dan Petugas Akademik/Administrator (berada di luar sistem dan ditentukan oleh role). Use-case: melihat daftar seminar, mendaftar seminar, membatalkan pendaftaran, melihat status/konfirmasi, mengelola sesi. «Include»: proses mendaftar selalu menggunakan validasi data mahasiswa yang dipakai ulang. «Extend»: pengajuan daftar tunggu terjadi hanya saat sesi penuh sebagai perilaku tambahan bersyarat. Jawaban harus memperjelas fungsi dasar dan perilaku yang dipakai ulang/bersyarat.\nEsai 4. Bandingkan FAST dan QFD dari segi tujuan, kegiatan utama, dan keluaran yang diharapkan saat mengumpulkan kebutuhan.\nPembahasan / contoh jawaban. FAST (Facilitated Application Specification Techniques) mengutamakan pertemuan kolaboratif pelanggan dan developer dengan fasilitator, agenda, aturan partisipasi, serta media definisi untuk mengenali masalah, menegosiasikan solusi, dan menyepakati kebutuhan awal. QFD (Quality Function Deployment) menerjemahkan kebutuhan pelanggan ke kebutuhan teknis dan membantu memprioritaskan nilai/kepuasan pelanggan; modul membagi kebutuhan menjadi normal, expected, dan exciting. Keluaran FAST adalah kesepakatan kebutuhan awal; QFD membantu pemetaan kebutuhan pelanggan menjadi karakteristik teknis.\nEsai 5. Tuliskan kerangka utama SRS menurut modul dan berikan contoh Validation Criteria yang dapat dipakai untuk memeriksa sistem pendaftaran seminar.\nPembahasan / contoh jawaban. Kerangka utama: (1) Introduction, (2) Information Descriptio",
      },
    ],
  },
  {
    id: 'se-3',
    subjectId: 'se',
    number: 3,
    title: "Materi 5",
    summary: "Rangkuman inti Materi 5 dan pembahasan soal mahasiswa.",
    progress: 0,
    materials: [
      {
        id: 'se-3-m1',
        title: "Rangkuman inti Materi 5",
        kind: 'notes',
        duration: "20 min read",
        content: "Rangkuman Materi 5\nAnalisis dan Perancangan Sistem dengan Metodologi Berorientasi Objek\n1. Inti materi\n1.1 Object-Oriented Approach\nObject-Oriented Approach (OOA/OOD) menitikberatkan abstraksi objek-objek dunia nyata yang penting bagi aplikasi. Abstraksi adalah menemukan dan memodelkan fakta penting dari suatu objek. Objek menggabungkan data dan fungsi/perilaku yang bekerja pada data tersebut.\nStructured Approach vs Object-Oriented Approach\nAspek\nStructured Approach\nObject-Oriented Approach\nFokus\nAlgoritma/fungsi yang harus dikerjakan\nObjek, data, dan perilaku\nOrganisasi\nProgram besar dipecah menjadi fungsi/prosedur\nProgram diorganisasi sebagai objek\nData\nDapat bergerak antar fungsi; sering memakai data global\nData dibungkus dan dilindungi dalam objek\nRelasi fungsi-data\nFungsi mentransformasi data\nFungsi yang mengoperasikan data tergabung dalam objek\nKomunikasi\nPemanggilan fungsi/prosedur\nObjek saling mengirim message\nArah pendekatan\nTop-down\nBottom-up\n1.2 Konsep sistem pemodelan objek\nObject: orang, tempat, benda, kejadian, atau konsep dunia nyata yang penting bagi aplikasi; mempunyai identitas.\nClass: himpunan objek yang memiliki kesamaan atribut/properti, perilaku/operasi, dan cara berhubungan dengan objek lain.\nAttribute: data yang merepresentasikan karakteristik penting dari objek.\nBehavior/Method: hal yang dapat dilakukan objek; fungsi yang bekerja pada data/atribut objek.\nEncapsulation: membungkus beberapa elemen menjadi satu unit; data objek diakses/diubah melalui perilaku khusus objek.\nInheritance: kelas turunan mewarisi sebagian/seluruh atribut dan metode kelas asal, lalu dapat menambah fungsionalitas.\nPolymorphism: operasi yang sama dapat mempunyai bentuk/perilaku berbeda pada kelas yang berbeda.\n1.3 OOA — Object-Oriented Analysis\nOOA adalah aktivitas teknik awal dalam rekayasa perangkat lunak berorientasi objek. Tujuannya menentukan semua kelas, hubungan, dan perilaku yang relevan dengan masalah.\nLima prinsip dasar: domain informasi dimodelkan; fungsi modul digambarkan; tingkah laku direpresentasikan; model dipartisi untuk mengekspos detail; model awal merepresentasikan inti masalah dan model berikutnya menambah detail implementasi.\nTugas OOA: komunikasikan persyaratan pemakai; definisikan kelas (atribut dan metode); spesifikasikan hierarki kelas; representasikan hubungan objek; modelkan perilaku objek; ulangi secara iteratif sampai model selesai.\nTujuh langkah generik: cari persyaratan pelanggan; pilih kelas dan objek; identifikasi atribut dan operasi; tentukan struktur/hierarki kelas; bangun model hubungan objek; bangun model perilaku objek; kaji model terhadap skenario use-case.\nMetode OOA yang disebut modul\nBooch: proses mikro dan makro; identifikasi kelas/objek, semantik, relasi, penyaringan model, dan implementasi kelas/objek.\nCoad-Yourdon: identifikasi objek, generalisasi-spesialisasi, struktur keseluruhan-bagian, subject, atribut, dan service.\nJacobson / OOSE: use-case driven; identifikasi pemakai/aktor, tanggung jawab, use-case, interface object, dan model analisis.\nRumbaugh / OMT: membangun Object Model, Dynamic Model, dan Functional Model.\nWirfs-Brock: analisis berlanjut ke desain; ekstraksi kelas dari spesifikasi, tanggung jawab, hubungan, kolaborasi, dan hierarki.\n1.4 OOD — Object-Oriented Design\nOOD mentransformasikan model analisis hasil OOA menjadi model desain yang menjadi blueprint perangkat lunak. Empat konsep desain penting yang disebut modul: Abstraction, Information Hiding, Functional Independence, dan Modularity.\nLangkah generik OOD dalam modul: gambarkan subsistem agar dapat diimplementasikan; desain objek; desain pesan berdasarkan kolaborasi dan hubungan objek; kaji model desain dan lakukan iterasi sesuai kebutuhan. Aliran proses bersifat interaktif dan incremental.\n1.5 UML — Unified Modeling Language\nUML adalah bahasa pemodelan standar, bukan metode pengembangan dan bukan bahasa pemrograman. UML digunakan untuk Visualizing, Specifying, Constructing, dan Documenting sistem/perangkat lunak.\nModeling Language: menyediakan kosakata dan notasi untuk merepresentasikan sistem.\nVisualizing: menggambarkan sistem dengan notasi grafis yang memiliki semantik.\nSpecifying: membangun model yang sesuai, tidak ambigu, dan lengkap.\nConstructing: model dapat dipetakan/dihubungkan dengan bahasa pemrograman atau artefak implementasi.\nDocumenting: mendokumentasikan arsitektur, detail, kebutuhan, pengujian, dan aktivitas proyek.\n1.6 Things, Relationships, dan Diagrams\nEmpat kelompok Things: Structural Things (bagian statis), Behavioral Things (bagian dinamis), Grouping Things (Packages), dan Annotational Things (Notes).\nStructural Things yang disebut: Class, Interface, Collaboration, Use-case, Active Class, Component, Node.\nBehavioral Things: Interaction dan State Machine.\nRelationships: Dependency (perubahan elemen independen memengaruhi elemen bergantung); Association (hubungan antarobjek); Generalization (pewarisan/relasi umum-khusus); Realization (pemenuhan/implementasi suatu kontrak/operasi).\nModul menyebut sembilan diagram dan menekankan bahwa tidak semuanya wajib digunakan; pilih sesuai kebutuhan pemodelan.\nDaftar diagram UML dalam modul\nKelompok\nDiagram\nFokus utama\nStruktur statis\nClass Diagram\nKelas, atribut, metode, dan hubungan kelas\nStruktur statis\nObject Diagram\nInstans objek aktual dan nilai atribut pada suatu waktu\nInteraksi dinamis\nSequence Diagram\nPesan antarobjek berdasarkan urutan waktu\nInteraksi dinamis\nCollaboration Diagram\nKolaborasi/peran dan hubungan objek; tidak menekankan urutan waktu\nPerilaku dinamis\nUse-case Diagram\nAktor dan fungsi sistem dari perspektif pengguna\nPerilaku dinamis\nStateChart Diagram\nState, event, dan transisi siklus hidup objek\nPerilaku dinamis\nActivity Diagram\nAliran aktivitas, keputusan, awal/akhir, dan paralel\nImplementasi\nComponent Diagram\nOrganisasi dan ketergantungan komponen perangkat lunak\nImplementasi\nDeployment Diagram\nArsitektur fisik, node, perangkat, dan penempatan komponen\n1.7 Proses pemodelan objek\nAnalisis berorientasi objek mengidentifikasi fungsionalitas sistem dari perspektif pengguna serta objek, atribut, perilaku, dan hubungan yang mendukung kebutuhan tersebut.\nLima tahap membuat model Use-case analisis\nMengidentifikasi, mendefinisikan, dan mendokumentasikan aktor-aktor baru.\nMengidentifikasi, mendefinisikan, dan mendokumentasikan use-case baru.\nMengidentifikasi kemungkinan komponen yang dapat digunakan kembali.\nMemperbaiki model diagram use-case bila dibutuhkan.\nMendokumentasikan narasi use-case untuk analisis sistem.\nAbstract use-case digunakan kembali/dipanggil oleh dua atau lebih use-case. Extension use-case memperluas fungsionalitas sebuah use-case tunggal. Keduanya dipanggil oleh use-case lain, bukan diinisiasi langsung oleh aktor.\nActivity Diagram: notasi dan cara membangun\nInitial node: titik bulatan hitam tebal sebagai awal proses.\nActivity/action: persegi panjang bersudut bundar.\nFlow: panah yang menunjukkan aliran/trigger antaraktivitas.\nDecision: belah ketupat; kondisi/guard pada alur ditulis dalam tanda kurung siku [ ].\nFork/join atau synchronization bar: menunjukkan aktivitas paralel.\nFinal node: lingkaran dengan titik hitam di bagian dalam sebagai akhir proses.\nSwimlane/object swimlane: memperlihatkan pihak/objek yang bertanggung jawab atas aktivitas.\nTahapan: tambahkan titik awal dan akhir; satu aktivitas untuk tiap tahapan utama; hubungkan transisi; tambahkan synchronization bar jika ada proses paralel.\n2. Detail modul yang perlu diperdalam di luar slide ringkas\nPerbedaan identitas objek dan nilai atribut: dua objek dapat memiliki nilai atribut identik tetapi tetap merupakan objek berbeda karena identitasnya berbeda.\nJenis objek: modul memberi contoh objek orang, tempat, benda, kejadian, dan konsep. Objek dapat bersifat konkret maupun konseptual.\nAtribut tidak hanya data sederhana; modul menyebut atribut dapat berkembang mencakup gambar, suara, atau video.\nClass Diagram memiliki tiga area pokok: nama (dan stereotype), atribut, dan metoda. Visibilitas yang disebut adalah private, protected, dan public.\nRelasi kelas pada pembahasan konsep objek mencakup asosiasi, agregasi, pewarisan, serta hubungan dinamis/message. Bedakan pembahasan ini dari empat Relationship UML yang dibahas terpisah.\nMetode OOA berbeda terminologi dan urutan, tetapi sasarannya serupa. Tidak ada satu kesepakatan universal mengenai satu konsep OOA dalam uraian modul.\nRumbaugh/OMT mengembangkan tiga model saling melengkapi: Object Model (struktur), Dynamic Model (perilaku), Functional Model (aliran informasi).\nOOD memiliki tingkat desain sistem dan desain objek. Desain sistem mengatur subsistem/arsitektur; desain objek merinci objek, operasi, algoritma, dan struktur data.\nUse-case bisnis berorientasi tujuan stakeholder dan level tinggi; use-case sistem/taktis menambahkan rincian fungsional sistem dan dapat menjadi dasar test-case.\nActivity Diagram bukan sekadar flowchart: modul menyoroti dukungan proses paralel dan penggunaan swimlane untuk tanggung jawab aktivitas.\nSatu use-case dapat direalisasikan oleh satu atau lebih Activity Diagram; use-case panjang/kompleks dapat membutuhkan lebih dari satu diagram.\n3. Keyword dan istilah penting\nIstilah\nMakna ringkas\nObject-Oriented Approach\nPendekatan yang memodelkan masalah melalui abstraksi objek dunia nyata.\nAbstraction\nMenemukan dan memodelkan fakta penting dari objek.\nObject\nEntitas relevan yang memiliki identitas, data, dan perilaku.\nClass\nHimpunan/blueprint objek dengan atribut dan perilaku sejenis.\nInstance\nObjek konkret yang merupakan instans dari suatu class.\nAttribute\nData/karakteristik yang merepresentasikan objek.\nBehavior / Method / Operation\nFungsi atau tindakan yang dapat dilakukan objek.\nEncapsulation\nPembungkusan data dan perilaku dalam satu unit serta pengendalian akses.\nInheritance\nPewarisan atribut dan metode dari kelas induk ke kelas turunan.\nPolymorphism\nOperasi sama dapat memiliki perilaku berbeda pada kelas berbeda.\nOOA\nObject-Oriented Analysis; membangun model analisis masalah.\nOOD\nObject-Oriented Design; mengubah model analisis menjadi model desain.\nOOSE\nObject-Oriented Software Engineering; metode Jacobson yang use-case driven.\nOMT\nObject Modeling Technique; metode Rumbaugh.\nUML\nUnified Modeling Language; bahasa pemodelan standar.\nActor\nOrang atau sistem eksternal yang memberi/menerima informasi dari sistem.\nUse-case\nFungsi/kebutuhan sistem dari perspektif pengguna.\nSystem Boundary\nBatas sistem yang memisahkan sistem dari aktor/lingkungan luar.\nAbstract Use-case\nUse-case reusable yang dipanggil oleh dua atau lebih use-case.\nExtension Use-case\nUse-case yang memperluas fungsionalitas satu use-case.\nPrimary System Actor\nStakeholder yang secara aktual menggunakan/berinteraksi dengan sistem.\nSwimlane\nPembagian area Activity Diagram untuk menunjukkan penanggung jawab aktivitas.\nGuard Condition\nKondisi pada transisi/percabangan, biasanya ditulis dalam [ ].\nLifeline\nGaris vertikal pada Sequence Diagram yang merepresentasikan keberadaan objek/aktor sepanjang waktu.\nActivation Bar\nPenanda periode objek menjalankan proses setelah menerima pesan.\nNode\nSumber daya komputasi/perangkat fisik tempat komponen dijalankan.\n4. Tanggal dan kronologi penting UML dalam modul\nWaktu\nPeristiwa menurut modul\nOktober 1994\nRumbaugh bergabung dengan Booch di Relational Software Corporation; proyek penyatuan metode Booch dan OMT dimulai.\nOktober 1995\nUML versi 0.8 dirilis sebagai metode penyatuan.\nJuni 1996\nDokumentasi UML versi 0.9 dirilis.\nJanuari 1997\nUML 1.0 ditawarkan ke OMG dan pada Januari 1997 dijadikan standar bahasa pemodelan menurut uraian modul.\nJanuari–Juli 1997\nKelompok kontributor diperluas sebagai respons terhadap OMG.\nJuli 1997\nUML versi 1.1 ditawarkan kepada OMG untuk standardisasi.\nSeptember 1997\nUML 1.1 diterima oleh OMG Analysis and Design Task Force (ADTF) dan OMG Architecture Board.\nJuni 1998\nEditorial UML 1.2 dirilis oleh OMG Revision Task Force (RTF).\nTahun 1998\nUML 1.3 dirilis bersama user guide dan technical cleanup.\nCatatan sumber penting: Modul memuat ketidakkonsistenan kronologi untuk UML 1.1: disebut diterima OMG pada September 1997, tetapi pada bagian berikutnya juga menyebut “akhirnya pada Juli 1997” menjadi standardisasi. Rangkuman ini mempertahankan kedua pernyataan sebagai catatan ketidakkonsistenan sumber dan tidak menyelesaikannya dengan asumsi eksternal.\n5. Tools pendukung UML yang tercantum dalam modul\nRational Rose\nTogether\nObject Domain\nJvision\nObjecteering\nMagicDraw\nVisual Object Modeller\nCatatan: daftar ini adalah nama tools yang tercantum dalam modul; status ketersediaan atau relevansi produk saat ini tidak diverifikasi.\n6. Peta halaman sumber\nHalaman PDF 1–3: tujuan bab, pengertian Object-Oriented Approach, perbandingan pendekatan.\nHalaman PDF 3–11: konsep object, class, attribute, behavior, encapsulation, relasi, dan polymorphism.\nHalaman PDF 11–16: tujuan/prinsip OOA dan metode Booch, Coad-Yourdon, Jacobson, Rumbaugh, Wirfs-Brock.\nHalaman PDF 16–21: OOD dan metode desain.\nHalaman PDF 21–28: UML, fungsi UML, Things, Relationships, dan diagram.\nHalaman PDF 29–37: uraian diagram Use-case, Class, Object, Sequence, Collaboration, StateChart, Activity, Component, Deployment serta tools.\nHalaman PDF 37–41: proses pemodelan objek dan lima tahap Use-case analysis.\nHalaman PDF 46–50: Activity Diagram, notasi, langkah membangun, dan contoh diagram.",
      },
      {
        id: 'se-3-m2',
        title: "Pembahasan soal Materi 5",
        kind: 'exercise',
        duration: "soal",
        content: "Pembahasan Kuis Materi 5\nMateri belajar mahasiswa · Penjelasan seluruh 20 soal\nDokumen ini menjelaskan konsep yang diuji pada setiap soal. Untuk pilihan ganda, fokus pembahasan adalah alasan konsep yang benar. Untuk esai, disediakan kerangka jawaban agar mahasiswa dapat membandingkan pemahamannya.\nA. Pembahasan pilihan ganda\nSoal 1\nDalam Object-Oriented Approach, fokus utama analisis dan perancangan sistem adalah ...\nKonsep yang perlu dipahami: Object-Oriented Approach menitikberatkan abstraksi objek dunia nyata. Objek menggabungkan data dan fungsi/perilaku yang mengoperasikan data tersebut.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 2\nManakah karakteristik yang paling tepat menggambarkan Structured Approach menurut modul?\nKonsep yang perlu dipahami: Structured Approach berorientasi pada apa yang harus dikerjakan, memecah program menjadi fungsi/prosedur, data dapat bergerak antar fungsi, dan menggunakan pendekatan top-down.\nIngat: Jawaban yang tepat adalah opsi C. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 3\nDua objek dapat memiliki nilai atribut yang sama tetapi tetap dianggap berbeda karena ...\nKonsep yang perlu dipahami: Identitas membedakan satu objek dari objek lain. Kesamaan seluruh nilai atribut tidak menghapus identitas masing-masing objek.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 4\nPernyataan yang paling tepat mengenai hubungan Class dan Object adalah ...\nKonsep yang perlu dipahami: Class mengelompokkan objek yang memiliki kesamaan atribut/properti, perilaku/operasi, dan cara berhubungan. Object merupakan instans konkret dari class.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 5\nPada konsep enkapsulasi, cara yang tepat untuk mengakses atau mengubah atribut objek adalah ...\nKonsep yang perlu dipahami: Enkapsulasi membungkus data dan perilaku dalam satu unit serta melindungi data. Akses/perubahan dilakukan melalui perilaku khusus objek.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 6\nKonsep yang menyatakan operasi bernama sama dapat memiliki implementasi/perilaku berbeda pada kelas berbeda disebut ...\nKonsep yang perlu dipahami: Polimorfisme menyatakan sesuatu yang sama dapat mempunyai bentuk atau perilaku berbeda; operasi yang sama dapat berbeda implementasinya pada kelas yang berbeda.\nIngat: Jawaban yang tepat adalah opsi C. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 7\nTujuan utama Object-Oriented Analysis (OOA) adalah ...\nKonsep yang perlu dipahami: OOA bertujuan menentukan kelas serta hubungan dan tingkah laku yang relevan dengan masalah yang akan dipecahkan.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 8\nManakah pasangan model yang dihasilkan dalam metode Rumbaugh/OMT?\nKonsep yang perlu dipahami: OMT menghasilkan tiga model yang saling melengkapi: Object Model, Dynamic Model, dan Functional Model.\nIngat: Jawaban yang tepat adalah opsi A. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 9\nPerbedaan mendasar OOA dan OOD adalah ...\nKonsep yang perlu dipahami: OOA adalah tahap analisis untuk memahami masalah dan menentukan kelas/relasi/perilaku. OOD mentransformasikan model analisis menjadi model desain sebagai blueprint perangkat lunak.\nIngat: Jawaban yang tepat adalah opsi A. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 10\nUML paling tepat disebut sebagai ...\nKonsep yang perlu dipahami: Modul menegaskan UML adalah bahasa pemodelan, bukan metode atau bahasa pemrograman. UML menyediakan notasi untuk visualisasi, spesifikasi, konstruksi, dan dokumentasi.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 11\nManakah yang termasuk Structural Things dalam UML?\nKonsep yang perlu dipahami: Structural Things merupakan bagian statis model UML dan meliputi tujuh jenis yang disebutkan dalam modul.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 12\nDiagram yang menggambarkan urutan pesan antarobjek berdasarkan dimensi waktu adalah ...\nKonsep yang perlu dipahami: Sequence Diagram menggambarkan interaksi objek melalui pesan dalam urutan waktu. Lifeline ditampilkan vertikal dan pesan menghubungkan objek.\nIngat: Jawaban yang tepat adalah opsi C. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 13\nDiagram yang memodelkan siklus hidup objek, state, event, dan transisi adalah ...\nKonsep yang perlu dipahami: StateChart Diagram menggambarkan perilaku dinamis objek partikular, termasuk state dan event yang menyebabkan transisi.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 14\nDalam Activity Diagram, simbol belah ketupat digunakan untuk menunjukkan ...\nKonsep yang perlu dipahami: Modul menjelaskan diamond/belah ketupat sebagai aktivitas keputusan. Kondisi/guard dituliskan dalam tanda kurung siku pada alur keluar.\nIngat: Jawaban yang tepat adalah opsi C. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nSoal 15\nUrutan yang benar dalam lima tahap membuat model Use-case analisis menurut modul adalah ...\nKonsep yang perlu dipahami: Lima tahap subbab 5.6.1: aktor baru, use-case baru, komponen yang dapat digunakan kembali, perbaikan diagram use-case, dan dokumentasi narasi use-case analisis.\nIngat: Jawaban yang tepat adalah opsi B. Pastikan memahami alasan konsepnya, bukan hanya menghafal pilihan.\nB. Pembahasan esai\nSoal 16\nJelaskan perbedaan Structured Approach dan Object-Oriented Approach berdasarkan fokus, pengorganisasian program, pengelolaan data/fungsi, dan arah pendekatannya.\nKerangka pembahasan: Structured Approach berfokus pada algoritma/fungsi yang mengolah data, memecah program menjadi prosedur lebih kecil, data dapat bergerak antar fungsi dan sering menggunakan data global, serta cenderung top-down. Object-Oriented Approach berfokus pada abstraksi objek; data dan fungsi yang mengoperasikan data dibungkus dalam objek, data dilindungi melalui enkapsulasi, objek berkomunikasi melalui message, dan cenderung bottom-up.\nSaat menjawab, susun uraian dengan definisi, perbedaan atau urutan yang diminta, lalu tambahkan contoh jika relevan.\nSoal 17\nJelaskan hubungan Object, Class, Attribute, Behavior/Method, dan Encapsulation. Berikan satu contoh sederhana yang konsisten.\nKerangka pembahasan: Object adalah entitas yang relevan dalam domain masalah dan memiliki identitas. Class adalah himpunan/blueprint objek dengan atribut dan perilaku sejenis. Attribute menyatakan karakteristik/data objek. Behavior/method menyatakan hal yang dapat dilakukan objek dan bekerja pada datanya. Encapsulation membungkus data dan perilaku serta mengatur akses melalui metode. Contoh: class Buku memiliki ISBN, judul, tahunTerbit sebagai atribut serta buka()/tutup() sebagai metode; satu buku dengan ISBN tertentu adalah object/instance.\nSaat menjawab, susun uraian dengan definisi, perbedaan atau urutan yang diminta, lalu tambahkan contoh jika relevan.\nSoal 18\nUraikan tujuan OOA dan jelaskan tujuh langkah generik proses OOA yang dirangkum dalam modul.\nKerangka pembahasan: Tujuan OOA adalah menentukan kelas, hubungan, dan perilaku yang relevan terhadap masalah. Langkah generik: (1) cari persyaratan pelanggan; (2) pilih kelas dan objek berdasarkan persyaratan; (3) identifikasi atribut dan operasi; (4) tentukan struktur dan hierarki kelas; (5) bangun model hubungan objek; (6) bangun model perilaku objek; (7) kaji model analisis terhadap skenario use-case. Proses dapat iteratif.\nSaat menjawab, susun uraian dengan definisi, perbedaan atau urutan yang diminta, lalu tambahkan contoh jika relevan.\nSoal 19\nJelaskan perbedaan Use-case Diagram, Activity Diagram, Sequence Diagram, dan StateChart Diagram berdasarkan fokus informasi yang ditampilkan.\nKerangka pembahasan: Use-case Diagram menunjukkan aktor dan fungsi/use-case yang diharapkan dari perspektif pengguna. Activity Diagram menunjukkan alur aktivitas/proses, keputusan, awal/akhir, dan kemungkinan paralel. Sequence Diagram menunjukkan pertukaran pesan antarobjek dalam urutan waktu saat skenario dijalankan. StateChart Diagram menunjukkan siklus hidup/state suatu objek serta event dan transisi yang mengubah state.\nSaat menjawab, susun uraian dengan definisi, perbedaan atau urutan yang diminta, lalu tambahkan contoh jika relevan.\nSoal 20\nSebutkan dan jelaskan lima tahap membuat model Use-case analisis. Jelaskan pula perbedaan abstract use-case dan extension use-case sebagaimana dijelaskan modul.\nKerangka pembahasan: Lima tahap: identifikasi/dokumentasi aktor baru; identifikasi/dokumentasi use-case baru; identifikasi komponen reusable; perbaiki diagram use-case; dokumentasikan narasi use-case analisis. Abstract use-case digunakan ketika dipanggil/digunakan kembali oleh dua atau lebih use-case. Extension use-case memperluas fungsionalitas sebuah use-case tunggal. Keduanya umumnya dipanggil oleh use-case lain, bukan diinisiasi langsung oleh aktor.\nSaat menjawab, susun uraian dengan definisi, perbedaan atau urutan yang diminta, lalu tambahkan contoh jika relevan.\nC. Cara belajar setelah mengerjakan kuis\nBuat tabel perbandingan Structured Approach dan Object-Oriented Approach.\nLatih pembedaan Class, Object, Attribute, Behavior/Method, Encapsulation, Inheritance, dan Polymorphism.\nBuat ringkasan terpisah untuk tujuan OOA, tujuan OOD, dan hubungan keduanya.\nLatih membaca diagram: identifikasi apa yang dimodelkan, simbol penting, dan jenis informasi yang tidak ditampilkan.\nUntuk Use-case analysis, hafalkan lima tahap dan pahami alasan munculnya aktor/use-case baru serta reusable use-case.",
      },
    ],
  },
  {
    id: 'se-4',
    subjectId: 'se',
    number: 4,
    title: "Bab 6–9",
    summary: "Rangkuman detail dan pembahasan kuis Bab 6–7 serta Bab 8–9.",
    progress: 0,
    materials: [
      {
        id: 'se-4-m1',
        title: "Rangkuman Bab 6–7",
        kind: 'notes',
        duration: "30 min read",
        content: "PANDUAN BELAJAR MAHASISWA\nRangkuman Materi Detail\nSoftware Engineering — Bab 6 dan Bab 7\nBerdasarkan Modul Software Engineering CCIT FTUI\nBab 6: Tim dan Kualitas Perangkat Lunak  |  Bab 7: Teknik Pengujian Perangkat Lunak\n\nPeta Materi\nBab 6 membahas kualitas perangkat lunak melalui peran manusia/tim, Software Quality Management, Software Quality Assurance, V&V, review/audit, pengukuran kualitas, dan software metrics.\nBab 7 membahas teknik pengujian melalui tujuan/prinsip, testability, desain test case, White Box Testing, Basis Path Testing, Control Structure Testing, dan Black Box Testing.\nKeterkaitan Bab 6 dan Bab 7\nBab 6 menjelaskan bagaimana kualitas dikelola, dijamin, ditinjau, dan diukur. Bab 7 menjelaskan sejumlah teknik untuk memeriksa perangkat lunak dan menemukan kesalahan. Testing merupakan bagian penting dari aktivitas kualitas, tetapi tidak mencakup seluruh kegiatan SQM/SQA.\n\nBAB 6 — Tim dan Kualitas Perangkat Lunak\n6.1 Pendahuluan: Konsep Software Quality\nModul menyajikan beberapa perspektif definisi kualitas. Humphrey menekankan keberhasilan penggunaan; IBM mengaitkan kualitas dengan pemenuhan kebutuhan; IEEE menekankan kesesuaian sistem, komponen, atau proses dengan kebutuhan/harapan pelanggan atau pengguna; ISO menekankan totalitas fitur dan karakteristik produk/layanan dalam memenuhi kebutuhan eksplisit maupun tersirat.\nSoftware Quality berkaitan dengan fungsi perangkat lunak, unjuk kerja, dan standar pembangunan yang terdokumentasi.\nKebutuhan perangkat lunak menjadi dasar ukuran kualitas. Produk yang tidak memenuhi kebutuhan yang ditentukan akan berkurang kualitasnya.\nStandar pembangunan yang digunakan menjadi kriteria bagaimana perangkat lunak direkayasa.\nSelain kebutuhan yang tertulis, ada karakteristik implisit yang diharapkan, misalnya kemudahan penggunaan dan pemeliharaan.\nModul menggambarkan hubungan produk perangkat lunak, kebutuhan, dan karakteristik sebagai konteks kualitas.\nInti yang perlu diingat\nKualitas tidak cukup dinilai dari “program berjalan”. Kualitas harus dilihat dari pemenuhan kebutuhan, standar pengembangan, dan karakteristik yang diharapkan.\n\nAcuan modul: halaman 163–164.\nKarakteristik Perangkat Lunak\nPerangkat lunak berbeda dari produk fisik. Modul menekankan sifat logis dan proses engineering, sehingga pengembangan perangkat lunak tidak dapat dikelola persis seperti proses manufaktur perangkat keras.\nSoftware adalah produk logis yang dibangun dari rangkaian logika, bukan elemen fisik.\nSoftware dibangun melalui proses rekayasa (engineering), bukan produksi manufaktur klasik.\nPenambahan tenaga kerja tidak selalu meningkatkan hasil secara linier karena muncul kebutuhan sinkronisasi, koordinasi, dan waktu adaptasi anggota baru.\nSoftware tidak mengalami wear out fisik sebagaimana perangkat keras. Namun, kebutuhan dan lingkungan berubah sehingga software perlu dimodifikasi melalui maintenance.\nWalaupun pengembangan komponen dasar semakin berkembang, penyesuaian terhadap kebutuhan tetap diperlukan.\nIlustrasi untuk memahami\nPerangkat keras dapat menurun karena faktor fisik seperti debu atau suhu. Software tidak aus secara fisik, tetapi dapat terasa usang jika fungsi dan fiturnya tidak lagi sesuai kebutuhan.\n\nInti yang perlu diingat\nSoftware tidak wear out secara fisik, tetapi tetap dapat menjadi tidak relevan bila tidak dipelihara dan disesuaikan.\n\nAcuan modul: halaman 164.\n6.2 Keahlian yang Dibutuhkan dalam Tim\nModul menyebut enam keahlian tim untuk menghasilkan pengelolaan kebutuhan yang efektif.\nMenganalisis masalah: memahami masalah yang hendak diselesaikan secara menyeluruh.\nMemahami kebutuhan pengguna: memilih teknik yang sesuai untuk menemukan kebutuhan sebenarnya.\nMenyatakan sistem: menggambarkan proses awal dan membangun definisi awal sistem.\nMengatur batasan: menentukan batas proyek dan melakukan negosiasi terhadap hal yang realistis.\nMenyatakan kembali definisi sistem: menyusun kebutuhan agar bisa dirancang, diimplementasikan, dan dipahami bersama.\nMembangun sistem yang tepat: menerapkan desain, verifikasi, validasi, pengujian, manajemen perubahan, dan traceability.\nInti yang perlu diingat\nEnam keahlian bergerak dari pemahaman masalah hingga pembangunan sistem yang dapat diverifikasi dan divalidasi.\n\nAcuan modul: halaman 165–166.\n6.3 Keahlian Anggota Tim yang Berbeda\nTim perangkat lunak membutuhkan kombinasi keahlian, bukan hanya kumpulan programmer dengan keterampilan yang sama.\nSebagian anggota dapat unggul dalam berinteraksi dengan pelanggan, sebagian dalam pemrograman dan pengujian, sementara anggota lain berfokus pada perancangan dan arsitektur.\nTidak ada satu cara mengorganisasikan tim yang paling tepat untuk semua proyek.\nModel tim yang efektif perlu mendukung manajemen kebutuhan dan penyelesaian proyek tepat waktu serta sesuai anggaran.\nAcuan modul: halaman 166.\n6.4 Latar Belakang Multidisiplin Ilmu\nPemecahan masalah software membutuhkan sudut pandang lintas disiplin agar masalah dipahami dengan lebih baik dan solusi lebih efektif.\nRepresentasi dan Struktur: menata dan merepresentasikan sumber daya engineering agar bakat, teknik, dan pengetahuan dapat digunakan secara eksplisit.\nRelevansi dan Pengetahuan: melibatkan orang dengan pengetahuan serta teknik yang beragam; misalnya pemahaman pelanggan, manajemen proyek, pemasaran, psikologi, komunikasi kelompok, dan interaksi sosial.\nPengetahuan yang Diperluas: melihat masalah dari berbagai sudut alternatif sehingga pilihan solusi dapat dianalisis lebih luas.\nAcuan modul: halaman 167.\n6.5 Rekayasa Perangkat Lunak Human-Driven\nModul menempatkan manusia sebagai sumber daya paling kritis dalam pemecahan masalah. Keberhasilan pengembangan memerlukan perhatian pada kebutuhan dan peran berbagai pihak.\nStakeholder: kebutuhan seluruh pihak terkait perlu diperhatikan.\nPelanggan: menjadi sumber kebutuhan dan pertimbangan nilai produk.\nTim pengembangan: perlu terampil, berkualitas, dan memiliki keahlian lintas disiplin.\nManajer proyek: mengatur, mengoordinasikan, mengendalikan, merencanakan, dan berkomunikasi.\nMitra: merupakan stakeholder dan bagian dari ekosistem/dukungan proyek.\nKelompok: kelompok pengembang, pelanggan, manajer, dan lainnya perlu berkomunikasi serta bekerja sama.\nAcuan modul: halaman 168.\n6.6 Faktor Manusia pada Aspek Multidisiplin\nMasalah bisnis dipecahkan oleh manusia untuk manusia. Karena itu pengembangan software merupakan kerja kolaboratif yang memerlukan dukungan manajemen, karyawan, dan unit organisasi terkait.\nStruktur kelompok, efektivitas komunikasi, gaya manajemen, dan keterpaduan memengaruhi efektivitas tim.\nPengguna langsung dapat mencakup operator, sales, personel persediaan, akuntansi, pemasaran, SDM, dan administrator.\nPengguna tidak langsung dapat menerima keluaran sistem, misalnya laporan, tanpa berinteraksi langsung dengan aplikasi.\nStakeholder juga mencakup pelanggan, manajer, mitra/kolaborator, investor/pemilik, pakar, dan konsultan.\nGambar faktor manusia dalam modul merangkum aktivitas Extract, Educate, Moderate, Communicate, Interact, dan Evaluate di sekitar People.\nAcuan modul: halaman 169–170.\n6.7 Dasar-Dasar Kualitas Perangkat Lunak\nModul merumuskan kualitas sebagai kesesuaian terhadap kebutuhan fungsional dan kinerja yang dinyatakan eksplisit, standar pembangunan yang terdokumentasi, serta karakteristik implisit yang diharapkan dari software profesional.\nParameter software berkualitas dalam modul: memenuhi keinginan pengguna (fitur dan interface); berfungsi dan dapat diimplementasikan dalam jangka relatif lama; mudah dimodifikasi; mudah digunakan; dan memberi nilai tambah terhadap proses sebelumnya.\nNilai tambah dapat berupa kecepatan pemrosesan, kemudahan proses, dan keandalan data.\nIndikator software gagal/tidak berkualitas dalam modul: pengguna tidak puas; banyak kesalahan; sulit dimodifikasi; sulit dioperasikan; atau menghasilkan sesuatu yang tidak dikehendaki.\nInti yang perlu diingat\nKualitas menilai apakah software memberi hasil yang benar dan berguna bagi pengguna, sekaligus dapat dikembangkan sesuai kebutuhan yang berubah.\n\nAcuan modul: halaman 171–172.\n6.8 Proses Manajemen Kualitas Perangkat Lunak (SQM)\nProses menjadi fondasi software engineering dan kerangka bagi kontrol proyek, penerapan metode teknis, jadwal, jaminan kualitas, serta manajemen perubahan kebutuhan.\nProses menentukan kerangka aktivitas yang dijalankan untuk menghasilkan produk software secara efisien dan tepat waktu.\nMetode menyediakan cara/petunjuk membangun software dan mencakup analisis kebutuhan, desain, coding, testing, dan support.\nTools memberikan dukungan otomatis atau semiotomatis. Integrasi tools disebut Computer Aided Software Engineering (CASE); informasi dari satu tool dapat digunakan oleh tool lain.\nSQM berlaku bagi proses, produk, dan sumber daya. SQM menggambarkan proses, pemilik proses, kebutuhan proses, dan pengukuran proses.\nPerencanaan kualitas meliputi pendefinisian produk yang diperlukan beserta karakteristik kualitas dan perencanaan proses untuk mencapainya.\nProses yang disebut modul dalam konteks SQM mencakup quality assurance, verification, validation, review, dan audit.\nInti yang perlu diingat\nSQM adalah ranah pengelolaan kualitas yang luas. Jangan menyamakannya dengan satu aktivitas seperti testing atau review.\n\nAcuan modul: halaman 172–174.\n6.9 Jaminan Kualitas Perangkat Lunak (SQA)\nSQA merupakan aktivitas pelindung yang diaplikasikan pada seluruh proses software. Tujuannya menyediakan informasi bagi manajemen dan keyakinan bahwa produk dapat memenuhi sasaran kualitas.\nKomponen SQA mencakup pendekatan manajemen kualitas; metode dan tools engineering yang efektif; formal technical reviews; multitiered testing; kontrol dokumentasi dan perubahan; prosedur kesesuaian standar; serta pengukuran dan pelaporan.\nKelompok SQA bertindak dari sudut pandang pelanggan dan memeriksa apakah faktor kualitas terpenuhi serta standar pengembangan diikuti.\nKelompok SQA independen menyiapkan rencana SQA, berpartisipasi dalam deskripsi proses, mengkaji aktivitas engineering, mengaudit produk kerja, memastikan deviasi didokumentasikan, dan melaporkan ketidaksesuaian kepada manajemen senior.\nRencana SQA menjelaskan evaluasi, audit/review, standar, prosedur pelaporan/penelusuran kesalahan, dokumen, feedback, sumber daya, ukuran, dan aktivitas terkait kualitas.\nInti yang perlu diingat\nSQA tidak hanya melakukan testing; aktivitasnya meliputi perencanaan, review, audit, dokumentasi deviasi, pengukuran, dan pelaporan.\n\nAcuan modul: halaman 174–177.\n6.10 Verification dan Validation (V&V)\nV&V adalah pendekatan disiplin untuk menilai produk perangkat lunak sepanjang siklus hidupnya. Keduanya digunakan untuk memastikan kualitas software memenuhi kebutuhan pengguna.\nVerification memastikan produk dibangun dengan tepat: output aktivitas sesuai dengan spesifikasi aktivitas sebelumnya.\nValidation memastikan produk yang dibangun sudah benar dalam arti memenuhi tujuan khusus yang diharapkan.\nV&V dimulai sejak awal proses pengembangan dan pemeliharaan.\nPerencanaan V&V mencakup sumber daya, aktivitas, peran, teknik, tools, kebijakan, prosedur komunikasi, dokumentasi, dan laporan cacat.\nIlustrasi untuk memahami\nVerification: memeriksa apakah hasil perhitungan fungsi sesuai spesifikasi desain. Validation: memastikan fungsi dan alur sistem benar-benar memenuhi tujuan pengguna.\n\nInti yang perlu diingat\nVerification = sesuai spesifikasi aktivitas; Validation = memenuhi tujuan/kebutuhan pengguna.\n\nAcuan modul: halaman 178.\n6.11 Review dan Audit\nModul mengacu pada lima jenis review yang dikenalkan dalam IEEE 1028-97.\nManagement Review: memantau kemajuan, rencana, jadwal, kebutuhan/alokasi, dan efektivitas manajemen untuk keputusan perbaikan.\nTechnical Review: mengevaluasi kelayakan produk dan menemukan pertentangan/penyimpangan dari spesifikasi atau standar.\nInspection: mendeteksi dan mengidentifikasi keganjilan pada produk; dilakukan secara terstruktur, dipimpin fasilitator/moderator, dengan pencatatan temuan.\nWalk-Through/Formal Technical Review: membantu menemukan kesalahan fungsi/logika/implementasi, memeriksa syarat dan standar, serta mendukung pelatihan dan pengelolaan proyek.\nAudit: evaluasi mandiri kesesuaian produk dan proses terhadap peraturan, standar, petunjuk, rencana, dan prosedur; dapat menghasilkan laporan non-conformance dan tindakan perbaikan.\nAcuan modul: halaman 178–182.\n6.12 Kebutuhan Kualitas dan Istilah Kesalahan\nPerencanaan kualitas dipengaruhi oleh area sistem, kebutuhan, komponen eksternal/internal, standar, metode dan tools, anggaran, staf, organisasi proyek, jadwal, pengguna, penggunaan sistem, dan tingkat integritas.\nArea sistem dapat bersifat safety-critical, mission-critical, atau business-critical. Konsekuensi kegagalan memengaruhi tingkat integritas dan kebutuhan pengamanan.\nModul menyebut Error sebagai perbedaan antara hasil yang diharapkan dan kenyataan.\nFault adalah langkah/proses atau pendefinisian data yang tidak benar di dalam program komputer.\nFailure adalah hasil yang tidak benar karena terdapat kesalahan.\nMistake adalah tindakan manusia yang menimbulkan terjadinya kesalahan.\nData kegagalan yang dikumpulkan selama pengujian dapat membantu menilai reliability dan memperkirakan kegagalan pada masa depan.\nInti yang perlu diingat\nHafalkan perbedaan definisi Mistake, Fault, Error, dan Failure. Modul mendefinisikannya sebagai istilah berbeda; jangan menyederhanakannya menjadi urutan sebab-akibat yang selalu berlaku.\n\nAcuan modul: halaman 182–183.\n6.13 Pengukuran Kualitas Perangkat Lunak\nPengukuran kualitas dapat dilihat dari proses pengembangan dan produk yang dihasilkan. Penilaian kualitas tidak selalu mudah karena pihak berbeda dapat menggunakan sudut pandang yang berbeda.\nDari sisi produk, modul menyebut ISO 9126 sebagai standar/model pengukuran produk.\nDari sisi proses, modul menyebut ISO 9001; CMM, SPICE, dan BOOTSTRAP digunakan untuk melihat kematangan proses pengembangan.\nKualitas dapat dianalisis melalui process, product, dan human dimensions.\nDokumentasi penting untuk komunikasi dan kendali proses. Kompleksitas dokumentasi dan perubahan yang tidak terkontrol dapat menyulitkan evaluasi kualitas.\nAcuan modul: halaman 184–185.\n6.14 Software Metrics: Pengukuran, LOC, dan Function Point\nSoftware metric adalah satuan pengukuran perangkat lunak. Metrik digunakan untuk membandingkan software, memperkirakan usaha/biaya, memantau status proyek, dan memberi indikator proses maupun produk.\nPengukuran langsung: biaya/sumber daya, LOC, kecepatan eksekusi, ukuran memori, dan kesalahan yang ditemukan dalam periode tertentu.\nPengukuran tidak langsung: fungsionalitas, kualitas, kompleksitas, efisiensi, dan reliability.\nMetrik produk dapat dikombinasikan menjadi metrik proyek; metrik proyek dapat dikonsolidasikan menjadi metrik proses. Normalisasi membantu perbandingan dalam cakupan lebih luas.\nLOC berarti Lines of Code; KLOC berarti ribuan LOC. Modul mencontohkan ukuran seperti error per KLOC, cacat spesifikasi per KLOC, biaya per LOC, dan halaman dokumentasi per LOC.\nFunction Point berorientasi pada fungsionalitas dan menggunakan lima acuan: user inputs, user outputs, inquiries, files, dan external interfaces.\nFormula dalam modul: FP = jumlah total × [0.65 + 0.01 × Σ(Fi)]. Fi adalah 14 faktor kompleksitas yang masing-masing dinilai pada skala 0 sampai 5.\nIlustrasi untuk memahami\nLima acuan FP menghitung masukan, keluaran, inquiry, berkas, dan antarmuka eksternal. Setelah bobot kompleksitas diterapkan, nilai total digunakan bersama faktor penyesuaian Σ(Fi).\n\nInti yang perlu diingat\nLOC menghitung ukuran berdasarkan baris kode; FP memperkirakan ukuran fungsionalitas berdasarkan lima kelompok fungsi dan 14 faktor kompleksitas.\n\nAcuan modul: halaman 185–189.\nBAB 7 — Teknik Pengujian Perangkat Lunak\nPengantar: Dua Sudut Pandang Pengujian\nModul menjelaskan bahwa pengujian dilakukan secara sistematis untuk menemukan dan merevisi kesalahan sebelum software diserahkan kepada customer.\nWhite Box Testing memeriksa logika/struktur internal komponen perangkat lunak.\nBlack Box Testing memeriksa requirement perangkat lunak melalui ruang lingkup input dan output.\nTujuan keduanya adalah menemukan sebanyak mungkin kesalahan dengan usaha dan waktu sesedikit mungkin.\nAcuan modul: halaman 190–191.\n7.1 Dasar Pengujian: Tujuan Menurut Glen Myers (1979)\nModul mengutip tiga aturan Myers tentang tujuan pengujian.\nPengujian adalah proses menjalankan program dengan tujuan menemukan kesalahan.\nTest case yang baik memiliki kemungkinan lebih tinggi untuk menemukan kesalahan yang belum diketahui.\nKeberhasilan pengujian ditentukan oleh ditemukannya kesalahan yang belum diketahui, bukan semata-mata karena tes tidak menemukan masalah.\nInti yang perlu diingat\nPengujian yang berhasil bukan selalu pengujian yang menghasilkan nol temuan; menemukan kesalahan yang sebelumnya belum diketahui merupakan tujuan yang penting.\n\nAcuan modul: halaman 191.\n7.1.2 Prinsip Pengujian Menurut Davis (1995)\nDavis menyarankan enam prinsip yang menjadi petunjuk dalam merencanakan dan menjalankan pengujian.\nPengujian dapat ditelusuri ke requirement customer.\nPengujian direncanakan jauh sebelum dilaksanakan.\nPrinsip Pareto diterapkan dalam pengujian.\nPengujian dimulai dari bagian kecil lalu berlanjut ke bagian yang lebih besar.\nPengujian yang mendalam terhadap semua kemungkinan tidak dimungkinkan.\nPihak ketiga yang independen membantu memastikan efektivitas pengujian.\nAcuan modul: halaman 191.\n7.1.3 Testability\nJames Bach (1994) mendefinisikan testability sebagai seberapa mudah sebuah program komputer dapat diuji.\nOperability: software bekerja dengan baik sehingga lebih efisien untuk diuji.\nObservability: kondisi yang tampak/teramati dapat diperiksa.\nControllability: software yang dapat dikontrol dengan baik membuat pengujian lebih optimal.\nDecomposability: modul independen dapat diuji secara independen.\nSimplicity: semakin sedikit komponen yang harus diuji, semakin cepat pengujian dapat dilakukan.\nStability: semakin sedikit perubahan selama tes, semakin sedikit gangguan pada pengujian.\nUnderstandability: semakin banyak informasi tentang software, semakin lancar pengujian.\nAcuan modul: halaman 192.\n7.2 Desain Test Case\nModul menjelaskan dua cara mendesain pengujian: berdasarkan spesifikasi fungsi produk dan berdasarkan pemahaman cara kerja internal produk.\nPendekatan berdasarkan fungsi dan requirement dapat menggunakan Black Box Testing untuk menunjukkan kinerja fungsi dan memeriksa kesalahan fungsi.\nPendekatan yang mengamati cara kerja internal menggunakan White Box Testing untuk memeriksa operasi dan jalur logika.\nBlack Box dapat menunjukkan apakah software menerima input, menghasilkan output sesuai, dan mempertahankan integrasi dengan sumber daya eksternal.\nWhite Box menguji jalur logika, kondisi, serta perulangan dalam prosedur.\nInti yang perlu diingat\nBlack Box berorientasi pada perilaku/fungsi; White Box berorientasi pada detail prosedural dan struktur internal.\n\nAcuan modul: halaman 193.\n7.3 White Box Testing\nWhite Box atau Glass-Box Testing menggunakan struktur kontrol desain prosedural untuk membuat test case.\nMemastikan setiap jalur independen dalam modul diperiksa setidaknya satu kali.\nMemeriksa keputusan logika untuk kondisi true dan false.\nMenjalankan loop pada batasan dan batas operasionalnya.\nMemeriksa struktur data internal untuk memastikan validitas.\nAcuan modul: halaman 193–194.\n7.4 Basis Path Testing dan Flow Graph\nBasis Path Testing diperkenalkan Tom McCabe (1976). Teknik ini menurunkan kompleksitas logikal desain prosedural untuk menentukan jalur dasar yang perlu dieksekusi.\nFlow Graph menggambarkan aliran kontrol logikal dalam program.\nIndependent path adalah jalur yang menambah setidaknya satu kelompok perintah/kondisi atau edge baru yang belum dilalui jalur independen sebelumnya.\nJalur independen menjadi dasar pembuatan test case agar perintah prosedur dapat dieksekusi setidaknya satu kali.\nModul menunjukkan tiga cara menghitung Cyclomatic Complexity: jumlah region; V(G) = E − N + 2; dan V(G) = P + 1.\nE adalah jumlah edge, N jumlah node, dan P jumlah predicate node.\nContoh modul: 11 edge − 9 node + 2 = 4; tiga predicate node + 1 = 4; jumlah region juga 4.\nIlustrasi untuk memahami\nJika suatu flow graph memiliki 11 edge dan 9 node, V(G) = 11 − 9 + 2 = 4. Nilai 4 menjadi jumlah jalur independen yang menjadi dasar penyusunan pengujian Basis Path.\n\nInti yang perlu diingat\nCyclomatic Complexity bukan ukuran jumlah seluruh input. Ia memberi ukuran kompleksitas logikal dan jumlah jalur independen untuk Basis Path Testing.\n\nAcuan modul: halaman 194–196.\n7.5 Control Structure Testing\nTeknik Basis Path merupakan salah satu teknik pengujian struktur kontrol. Modul juga membahas condition testing, data flow testing, dan loop testing.\nCondition Testing memeriksa kondisi logikal pada modul. Kesalahan dapat terjadi pada operator Boolean, variabel Boolean, tanda kurung, operator relational, dan ekspresi aritmatika.\nData Flow Testing memilih jalur berdasarkan lokasi definisi dan penggunaan variabel. Teknik ini berguna pada nested if dan loop, meskipun pemilihan area/jalur lebih sulit.\nLoop Testing berfokus pada validitas struktur perulangan.\nEmpat kategori loop pada modul: simple loop, nested loop, concatenated loop, dan unstructured loop.\nAcuan modul: halaman 197.\n7.6 Black Box Testing\nBlack Box Testing (behavioral testing) berfokus pada requirement fungsional perangkat lunak. Teknik ini bukan alternatif White Box, melainkan pelengkap yang mencari jenis kesalahan berbeda.\nKategori kesalahan: fungsi tidak benar/hilang; kesalahan interface; kesalahan struktur data atau akses external database; kesalahan perilaku/kinerja; kesalahan inisialisasi dan terminasi.\nPengujian Graph-Based dimulai dengan mengidentifikasi objek dan relasinya. Node mewakili objek dan link mewakili hubungan. Test case memverifikasi objek dan relasi yang diharapkan.\nEquivalence Partitioning membagi ruang input menjadi kelas-kelas data tempat test case diturunkan, sehingga mengurangi jumlah pengujian.\nUntuk input yang menentukan batasan: satu kelas valid dan dua kelas tidak valid. Untuk nilai khusus: satu kelas valid dan dua kelas tidak valid. Untuk keanggotaan himpunan: satu kelas valid dan satu tidak valid. Untuk Boolean: satu kelas valid dan satu tidak valid.\nBoundary Value Analysis melengkapi Equivalence Partitioning dengan memilih test case pada tepi/batas kelas. Teknik ini juga memperhatikan ruang lingkup output.\nComparison/Back-to-Back Testing membandingkan hasil beberapa versi software independen yang memiliki spesifikasi sama. Versi diberi data pengujian yang sama dan hasilnya dibandingkan untuk memastikan konsistensi.\nIlustrasi untuk memahami\nUntuk input kuantitas integer yang dibatasi 1–100, kelas valid adalah 1–100; kelas tidak valid adalah di bawah 1 dan di atas 100. BVA dapat menguji 0, 1, 2, 99, 100, dan 101.\n\nInti yang perlu diingat\nEquivalence Partitioning memilih perwakilan dari kelas input; Boundary Value Analysis memilih nilai di tepi kelas; Back-to-Back membandingkan output versi-versi independen.\n\nAcuan modul: halaman 198–200.\nRingkasan Istilah Penting\nIstilah\nMakna ringkas\nBab\nSQM\nManajemen kualitas yang mencakup proses, produk, dan sumber daya.\n6\nSQA\nAktivitas pelindung yang diterapkan sepanjang proses software.\n6\nVerification\nMemastikan output aktivitas sesuai spesifikasi aktivitas sebelumnya.\n6\nValidation\nMemastikan produk memenuhi tujuan yang diharapkan.\n6\nLOC/KLOC\nLines of Code / ribuan Lines of Code.\n6\nFunction Point\nPengukuran berorientasi fungsi dengan lima kelompok acuan.\n6\nWhite Box\nDesain test case berdasarkan struktur internal/prosedural.\n7\nBlack Box\nPengujian berdasarkan requirement dan perilaku input-output.\n7\nFlow Graph\nNotasi aliran kontrol logikal dalam program.\n7\nCyclomatic Complexity\nUkuran kompleksitas logikal dan jumlah jalur independen.\n7\nEquivalence Partitioning\nMembagi input menjadi kelas-kelas ekuivalen.\n7\nBoundary Value Analysis\nMemilih test case pada batas/tepi kelas.\n7\nBack-to-Back Testing\nMembandingkan hasil beberapa versi independen dengan data uji sama.\n7\nSumber Acuan\nRangkuman disusun berdasarkan Modul Software Engineering CCIT FTUI: Bab 6, halaman tercetak 162–189, dan Bab 7, halaman tercetak 190–200. Istilah, pembagian materi, nama tokoh, tahun, dan formula dipertahankan sesuai materi sumber. Contoh aplikasi yang diberi label ilustrasi merupakan contoh bantu, bukan kutipan modul.",
      },
      {
        id: 'se-4-m2',
        title: "Rangkuman Bab 8–9",
        kind: 'notes',
        duration: "25 min read",
        content: "PANDUAN BELAJAR MAHASISWA\nRangkuman Materi Detail\nSoftware Engineering — Bab 8 dan Bab 9\nBerdasarkan Modul Software Engineering CCIT FTUI\nBab 8: Strategi Pengujian Perangkat Lunak  |  Bab 9: Pemeliharaan Perangkat Lunak\n\nPeta Materi\nBab 8 menjelaskan strategi pengujian yang sistematis, Verification dan Validation, Unit Testing, Integration Testing, Validation Testing, System Testing, serta Debugging.\nBab 9 menjelaskan definisi dan kategori Software Maintenance, proses IEEE 1219 dan ISO/IEC 12207, model pemeliharaan, dan biaya pemeliharaan.\nKeterkaitan kedua bab: pengujian membantu menemukan kesalahan sebelum dan selama perubahan; maintenance memodifikasi software setelah penyerahan sambil menjaga integritas sistem.\nBAB 8 — Strategi Pengujian Perangkat Lunak\n8.1 Pendekatan Strategi Pengujian Perangkat Lunak\nModul menjelaskan pengujian sebagai sekumpulan aktivitas yang dapat direncanakan dan dilakukan secara sistematis. Strategi mengintegrasikan metode desain test case menjadi rangkaian langkah yang mendukung keberhasilan pembangunan perangkat lunak. Strategi perlu memperhitungkan waktu, upaya, dan sumber daya.\nPerencanaan pengujian: menentukan pendekatan, waktu, upaya, dan sumber daya yang dibutuhkan.\nDesain test case: menyiapkan data/kasus yang akan digunakan untuk memeriksa program.\nPelaksanaan: menjalankan test case sesuai rencana.\nHasil dan evaluasi: merekam hasil, membandingkan hasil aktual dengan yang diharapkan, dan menilai tindak lanjut.\nModul menyebut empat karakteristik: pengujian dimulai dari modul tingkat bawah lalu bergerak ke atas; teknik berbeda dapat berdampak pada waktu; pengujian dilakukan pengembang dan dapat melibatkan kelompok independen pada proyek besar; testing dan debugging berbeda, namun debugging termasuk dalam strategi pengujian.\n8.1.1 Verification and Validation (V&V)\nPengujian merupakan salah satu elemen dalam ruang lingkup Verification and Validation (V&V). Modul menggunakan dua pertanyaan pembeda: Verification menanyakan “Apakah kita membuat produk dengan benar?”, sedangkan Validation menanyakan “Apakah kita membuat produk yang benar?”.\nVerification berfokus pada kesesuaian hasil aktivitas dengan fungsi/spesifikasi yang ditetapkan pada aktivitas sebelumnya.\nValidation berfokus pada apakah perangkat lunak yang dibangun memenuhi kebutuhan pelanggan/pengguna.\nV&V tidak hanya berupa testing. Modul juga menyebut formal technical review, audit kualitas dan konfigurasi, pemantauan kinerja, simulasi, studi kelayakan, review dokumentasi/database, analisis algoritma, development testing, qualification testing, dan installation testing.\n8.1.2 Strategi Pengujian dalam Spiral\nGambar strategi spiral pada modul menggambarkan level pengujian yang bergerak dari lingkup terkecil ke yang lebih luas. Urutannya adalah Unit Testing → Integration Testing → Validation Testing → System Testing.\nUnit Testing: memeriksa unit atau komponen software yang diimplementasikan dalam kode.\nIntegration Testing: memeriksa integrasi dan konstruksi arsitektur perangkat lunak.\nValidation Testing: memvalidasi kebutuhan yang ditetapkan pada analisis kebutuhan terhadap perangkat lunak yang dibangun.\nSystem Testing: menguji perangkat lunak bersama elemen sistem lainnya secara keseluruhan.\n8.2 Unit Testing\nUnit Testing berfokus pada verifikasi unit terkecil dari desain perangkat lunak, yaitu modul. Modul menyebut Unit Testing berorientasi pada White Box Testing dan dapat dilakukan paralel atau berurutan dengan modul lain.\nPertimbangan Unit Testing\nInterface: memastikan informasi mengalir dengan benar masuk dan keluar dari modul. Checklist Myers dalam modul memeriksa jumlah parameter/argumen, kecocokan atribut, kesesuaian satuan, dan argumen yang dikirim ke modul yang dipanggil.\nLocal Data Structure: memastikan data yang tersimpan sementara tetap menjaga integritas selama algoritma dieksekusi.\nBoundary Conditions: memastikan modul beroperasi dengan benar pada batas pemrosesan yang ditentukan.\nIndependent Paths: memastikan jalur independen yang melalui struktur kontrol digunakan setidaknya satu kali.\nError Handling: memastikan penanganan kesalahan diuji.\nPemeriksaan Interface I/O dan Kesalahan Komputasi\nJika modul melakukan I/O eksternal, pemeriksaan tambahan meliputi atribut file, pernyataan OPEN/CLOSE, kecocokan format, ukuran buffer, file dibuka sebelum digunakan, kondisi End-of-File, I/O errors, dan kesalahan tekstual pada output.\nKesalahan komputasi yang disebut modul meliputi prosedur aritmatika yang salah, mixed-mode operation, inisialisasi yang salah, ketidakakuratan presisi, dan representasi simbolis persamaan yang salah.\nTest case juga perlu mempertimbangkan tipe data yang dibandingkan, operator logika, precision error, variabel/perbandingan yang keliru, penghentian loop, iterasi divergen, dan modifikasi variabel loop yang tidak teratur.\nDriver dan Stub\nDriver adalah program yang menerima data test case, menyalurkan data ke modul yang diuji, dan menyajikan hasilnya.\nStub menggantikan modul yang akan dipanggil oleh modul yang sedang diuji.\nKeduanya membantu menguji modul yang belum dapat berdiri sendiri karena masih memiliki ketergantungan terhadap modul lain.\n8.3 Integration Testing\nIntegration Testing adalah teknik sistematis untuk membangun struktur program sekaligus menguji kesalahan yang berhubungan dengan antarmuka. Tujuannya menggabungkan unit yang telah diuji menjadi struktur program sesuai desain.\nTop-Down Integration\nIntegrasi dimulai dari modul utama, kemudian bergerak ke bawah melalui hierarki kontrol.\nModul subordinat yang belum diintegrasikan digantikan oleh Stub.\nDepth-First mengintegrasikan komponen pada jalur utama kontrol terlebih dahulu.\nBreadth-First mengintegrasikan komponen pada tingkat yang sama secara horizontal, kemudian bergerak ke tingkat berikutnya.\nPengujian dilakukan setiap kali modul dipadukan; stub kemudian digantikan modul sebenarnya. Regression Testing dilakukan untuk mencari kesalahan lain yang mungkin muncul.\nBottom-Up Integration\nIntegrasi dan pengujian dimulai dari modul atomik/tingkat terendah.\nModul tingkat bawah digabung ke dalam cluster yang mewakili subfungsi perangkat lunak.\nDriver ditulis untuk mengatur input test case dan output; cluster diuji menggunakan driver.\nSetelah cluster teruji, driver dilepas ketika cluster dihubungkan ke modul tingkat lebih tinggi. Karena komponen subordinat tersedia, kebutuhan Stub dihilangkan.\nPerbandingan ringkas\nAspek\nTop-Down\nBottom-Up\nTitik awal\nModul utama\nModul atomik/tingkat bawah\nArah integrasi\nAtas ke bawah\nBawah ke atas\nKomponen pendukung\nStub untuk modul subordinat yang belum tersedia\nDriver untuk menguji cluster\nStruktur sementara\nModul utama mengendalikan integrasi bertahap\nCluster dibentuk dan diuji, lalu dihubungkan ke modul yang lebih tinggi\n8.4 Validation Testing, Alpha Testing, dan Beta Testing\nValidation Testing dilakukan setelah kesalahan diperbaiki. Pengujian berhasil bila fungsi software sesuai dengan harapan pemakai. Modul menggambarkannya sebagai rangkaian Black Box Testing yang menunjukkan kesesuaian dengan kebutuhan.\nHasil validasi dapat menunjukkan bahwa karakteristik kinerja/fungsi sesuai spesifikasi dan dapat diterima, atau ditemukan penyimpangan dari spesifikasi yang perlu didaftarkan.\nAcceptance Test memungkinkan pelanggan memvalidasi kebutuhan dan menemukan masalah yang lebih rinci, sekaligus membiasakan pelanggan menggunakan software.\nAlpha Testing dilakukan di sisi pengembang oleh pelanggan dalam setting natural yang diawasi dan lingkungan yang terkontrol. Pengembang merekam kesalahan dan masalah yang muncul.\nBeta Testing dilakukan di lingkungan pelanggan oleh pengguna akhir. Pengembang umumnya tidak hadir; pengguna mencatat masalah dan melaporkannya kepada pengembang secara berkala.\n8.5 System Testing\nSystem Testing menguji keseluruhan elemen sistem yang dikembangkan. Fokusnya memastikan elemen-elemen yang telah terintegrasi bekerja secara benar dan menjalankan fungsi yang sesuai.\nRecovery Testing: memaksa perangkat lunak mengalami kegagalan dalam berbagai cara dan memeriksa apakah pemulihan dilakukan dengan tepat. Konsep fault tolerant juga dibahas dalam konteks sistem yang tetap berfungsi meskipun terjadi kesalahan.\nSecurity Testing: memverifikasi mekanisme perlindungan sistem. Tester dapat berperan sebagai individu yang mencoba menembus sistem, misalnya mencari password, mencoba merusak pertahanan, membebani layanan, memicu kesalahan saat pemulihan, atau menelusuri data yang tidak aman.\nStress Testing: menguji situasi tidak normal, seperti volume/frekuensi data yang tidak biasa, kecepatan input yang ditingkatkan, kebutuhan memori/resource maksimum, atau aktivitas pencarian data yang berlebihan.\n8.6 Debugging\nDebugging terjadi sebagai konsekuensi dari testing ketika test case mengungkap kesalahan. Testing direncanakan untuk menemukan kesalahan; debugging merupakan proses menelusuri dan menghilangkan penyebab kesalahan tersebut.\nAlur umum: jalankan test case → bandingkan hasil aktual dan yang diharapkan → telaah gejala → identifikasi penyebab yang dicurigai → lakukan koreksi → jalankan additional/regression tests.\nDebugging dapat menghasilkan dua keadaan: penyebab kesalahan ditemukan dan diperbaiki, atau penyebab belum ditemukan. Dalam keadaan kedua, dugaan penyebab dapat diuji dan dikoreksi secara iteratif.\nModul mengingatkan bahwa gejala dan penyebab dapat berada di bagian program yang berbeda; gejala dapat hilang sementara ketika kesalahan lain diperbaiki; gejala dapat berasal dari non-error/ketidakakuratan, kesalahan manusia, masalah waktu, input real-time yang sulit direproduksi, gejala intermiten, atau distribusi tugas antarproses.\nBAB 9 — Pemeliharaan Perangkat Lunak\n9.1 Definisi Software Maintenance\nModul menyajikan beberapa perspektif definisi. Martin (1983) menggambarkan maintenance sebagai pekerjaan yang dilakukan pada sistem setelah software beroperasi. Pigoski (1997) menekankan aktivitas dukungan sebelum dan sesudah penyerahan. IEEE Std. 610.12 (1990) mendefinisikan maintenance sebagai modifikasi produk setelah delivery untuk memperbaiki fault, meningkatkan kinerja/atribut lain, atau menyesuaikan lingkungan. ISO/IEC 12207 (2005) menekankan modifikasi kode dan dokumentasi terkait dengan tujuan menjaga integritas sistem sampai retirement.\n9.2 Kategori Software Maintenance\nModul menekankan bahwa maintenance tidak terbatas pada koreksi kesalahan. Kategori yang dibahas berasal dari sejumlah sumber, sehingga daftar kategori antar-referensi tidak boleh dianggap identik.\nLientz dan Swanson (1980): Corrective untuk memperbaiki kesalahan; Adaptive untuk perubahan akibat lingkungan operasi; Perfective untuk perubahan berdasarkan permintaan pengguna, peningkatan fungsi, dokumentasi, kinerja, atau kemudahan penggunaan.\nPigoski (1997): menggabungkan Adaptive dan Perfective sebagai pencapaian peningkatan karena kedua kategori tersebut bukan perubahan korektif.\nPressman (1992): Corrective, Adaptive, Perfective, dan Preventive. Preventive mencakup modifikasi agar perangkat lunak semakin mudah dipelihara.\nIEEE Std. 1219-1998: Corrective, Adaptive, Perfective, dan Emergency. Emergency merupakan corrective maintenance yang tidak dijadwalkan untuk menjaga sistem tetap operasional.\nISO/IEC 9000-3 (1991): Problem Solving, Interface Modification, dan Performance Improvement/Functional Extension.\nCara membedakan kategori dengan contoh\nCorrective: memperbaiki perhitungan total pesanan yang salah.\nAdaptive: menyesuaikan software agar berjalan pada sistem operasi atau DBMS baru.\nPerfective: menambahkan fitur/filter atau meningkatkan kemudahan penggunaan atas permintaan pengguna.\nPreventive: merapikan struktur kode atau dokumentasi agar software lebih mudah dipelihara.\nEmergency: melakukan perbaikan tidak terjadwal agar layanan yang sedang terganggu dapat kembali beroperasi.\n9.3 Proses Software Maintenance\nModul memuat tiga pendekatan proses: Basili et al. (1996), IEEE 1219, dan ISO/IEC 12207.\nBasili et al. (1996)\nLima tahap: analysis/isolation, design, implementation, testing, dan documentation.\nIEEE 1219 — Tujuh Tahapan\n1. Problem/Modification Identification, Classification, and Prioritization: menerima MR, mengidentifikasi, memberi kategori/prioritas/ID unik, dan menentukan apakah permintaan diterima atau ditolak.\n2. Analysis: feasibility analysis menilai solusi alternatif, biaya, dan dampak; detailed analysis menguraikan kebutuhan modifikasi, strategi pengujian, dan rencana implementasi.\n3. Design: merancang perubahan, mengidentifikasi modul terdampak, memperbarui dokumentasi, membuat test case untuk desain baru, dan mengidentifikasi regression test.\n4. Implementation: coding, Unit Testing, integrasi kode yang dimodifikasi, regression testing, analisis risiko, review, dan test-readiness review.\n5. Regression/System Test: menguji keseluruhan sistem yang dimodifikasi, termasuk fungsi dan antarmuka, serta memeriksa apakah ada kesalahan baru akibat perubahan.\n6. Acceptance Test: pengujian sistem terintegrasi penuh dengan pengguna/pelanggan/pihak ketiga; meliputi fungsionalitas, interoperability, dan regression testing.\n7. Delivery: meluncurkan versi modifikasi, melakukan instalasi, pelatihan dan pemberitahuan kepada pengguna, serta menyiapkan versi arsip untuk backup.\nISO/IEC 12207 — Enam Aktivitas\n1. Process Implementation: menetapkan rencana/prosedur maintenance, penerimaan dan pencatatan permintaan, serta hubungan dengan Configuration Management.\n2. Problem and Modification Analysis: mengklasifikasikan permintaan, menentukan lingkup, ukuran, biaya, waktu, serta kepentingannya.\n3. Modification Implementation: mengidentifikasi bagian yang diubah dan menerapkan modifikasi.\n4. Maintenance Review/Acceptance: menilai integritas sistem hasil modifikasi dan mendapat persetujuan penyelesaian. Aktivitas pendukung mencakup QA, verification, validation, dan review.\n5. Migration: memindahkan sistem ke lingkungan lain dengan rencana migrasi dan pemberitahuan kepada pengguna.\n6. Software Retirement: menghentikan sistem melalui rencana retirement dan pemberitahuan kepada pengguna.\n9.4 Model Software Maintenance\nQuick Fix Model: Pendekatan ad hoc: kode dikerjakan lebih dahulu dan dokumentasi diperbarui bila diperlukan. Praktis untuk perubahan cepat, tetapi berisiko mengabaikan analisis dampak, desain, perencanaan, dan pembaruan dokumentasi.\nBoehm’s Model: Diusulkan pada 1983 dan didasarkan pada model/prinsip ekonomi. Pemeliharaan melibatkan keputusan manajemen; perubahan dievaluasi dan disetujui berdasarkan strategi serta biaya.\nOsborne’s Model: Mengaitkan proses pemeliharaan dengan maintenance environment dan melibatkan iterasi siklus hidup perangkat lunak pada masing-masing fase.\nIterative Enhancement Model: Menekankan bahwa perubahan sepanjang siklus hidup bersifat iteratif. Diagram modul menggambarkan analisis sistem yang ada, karakterisasi perubahan yang diusulkan, lalu perancangan ulang dan implementasi versi saat ini.\nReuse-Oriented Model: Berorientasi penggunaan ulang requirements, design, source code, dan test data dari sistem lama/sistem terkait melalui Component Library yang terdokumentasi.\n9.5 Biaya Software Maintenance\nModul menggambarkan maintenance sebagai bagian biaya yang besar dalam life cycle software. Beberapa angka yang dikutip merupakan estimasi historis dari sumber dan tahun yang berbeda:\nArthur (1988): maintenance diperkirakan mengonsumsi 60–80% dari biaya siklus hidup perangkat lunak.\nSurvei yang dikutip modul: sekitar 75–80% upaya/biaya maintenance berkaitan dengan peningkatan dibanding pengoreksian.\nVan Vliet (2000): total biaya maintenance diperkirakan sekitar 50% dari total life-cycle perangkat lunak.\nDiagram Zelkowitz et al. (1979): Requirements Analysis 3%, Specification 3%, Design 5%, Coding 7%, Testing 15%, dan Operations & Maintenance 67%.\nCara membaca angka biaya\nAngka di atas berasal dari referensi/tahun yang berbeda dan harus dipahami sebagai estimasi historis dari sumber yang dikutip modul. Angka tersebut bukan proporsi universal yang wajib berlaku untuk semua jenis proyek atau organisasi saat ini.\n\nIstilah Kunci yang Perlu Dikuasai\nIstilah\nMakna ringkas\nUnit Testing\nPengujian unit terkecil/modul.\nDriver\nProgram yang mengirim input test case ke modul yang diuji dan menampilkan hasil.\nStub\nPengganti modul yang dipanggil oleh modul yang diuji.\nTop-Down Integration\nIntegrasi dari modul utama ke modul di bawahnya.\nBottom-Up Integration\nIntegrasi dari modul tingkat bawah melalui cluster ke struktur yang lebih tinggi.\nRegression Testing\nPengujian ulang untuk memeriksa apakah perubahan memunculkan kesalahan lain.\nAlpha Testing\nPengujian terkontrol di sisi pengembang dengan pelanggan.\nBeta Testing\nPengujian di lingkungan pelanggan oleh pengguna akhir.\nRecovery Testing\nPengujian pemulihan setelah sistem dipaksa mengalami kegagalan.\nSecurity Testing\nPengujian mekanisme perlindungan terhadap penyusupan/akses tidak sah.\nStress Testing\nPengujian pada kondisi tidak normal atau beban/resource tinggi.\nDebugging\nProses menelusuri dan memperbaiki penyebab kesalahan yang terungkap saat testing.\nCorrective Maintenance\nPerubahan untuk memperbaiki kesalahan.\nAdaptive Maintenance\nPerubahan untuk menyesuaikan sistem dengan lingkungan yang berubah.\nPerfective Maintenance\nPerubahan untuk peningkatan fungsi/kinerja/kemudahan penggunaan.\nPreventive Maintenance\nPerubahan agar software lebih mudah dipelihara.\nEmergency Maintenance\nPerbaikan corrective yang tidak terjadwal untuk menjaga sistem tetap beroperasi.\nModification Request (MR)\nPermintaan perubahan/maintenance yang diproses dalam alur IEEE 1219.\n\nChecklist Belajar Mandiri\n☐ Saya dapat menjelaskan urutan Unit, Integration, Validation, dan System Testing.\n☐ Saya dapat membedakan Verification dan Validation.\n☐ Saya dapat menjelaskan pertimbangan Unit Testing serta fungsi Driver dan Stub.\n☐ Saya dapat menggambar dan membandingkan Top-Down serta Bottom-Up Integration.\n☐ Saya dapat membedakan Alpha, Beta, Recovery, Security, dan Stress Testing.\n☐ Saya dapat menjelaskan proses Debugging dan membedakannya dari Testing.\n☐ Saya dapat membedakan kategori maintenance antar-referensi yang dibahas modul.\n☐ Saya dapat menyebutkan tujuh tahap IEEE 1219 dan enam aktivitas ISO/IEC 12207.\n☐ Saya dapat membandingkan lima model maintenance dan menjelaskan estimasi biaya historis dalam modul.\nTips review sebelum kuis\nCobalah menjelaskan tiap konsep tanpa melihat catatan. Untuk proses, gambar kembali urutan tahapannya; untuk kategori/model, bandingkan tujuan dan contoh penerapannya. Pastikan setiap istilah teknis dapat kamu jelaskan dengan kalimat sendiri.\n\nRujukan\nModul Software Engineering CCIT FTUI, Bab 8: Strategi Pengujian Perangkat Lunak, halaman 201–214.\nModul Software Engineering CCIT FTUI, Bab 9: Pemeliharaan Perangkat Lunak, halaman 215–229.",
      },
      {
        id: 'se-4-m3',
        title: "Pembahasan kuis Bab 6–7",
        kind: 'exercise',
        duration: "kuis",
        content: "BAHAN BELAJAR MAHASISWA\nPembahasan Kuis untuk Mahasiswa\nPemahaman konsep dan alasan jawaban — Bab 6 dan Bab 7\nBerdasarkan Modul Software Engineering CCIT FTUI\nBab 6: Tim dan Kualitas Perangkat Lunak  |  Bab 7: Teknik Pengujian Perangkat Lunak\n\nCara Menggunakan Pembahasan\nGunakan dokumen ini setelah mengerjakan kuis atau saat melakukan review mandiri. Fokuskan perhatian pada alasan mengapa sebuah konsep digunakan, perbedaan istilah yang mirip, dan hubungan antartopik. Untuk soal esai, jawaban yang ditampilkan merupakan contoh pokok jawaban; mahasiswa dapat mengembangkan penjelasan dengan susunan kata sendiri.\nKomposisi kuis\nBab 6 dan Bab 7 masing-masing terdiri atas 10 pilihan ganda dan 5 esai. Pilihan ganda menilai pemahaman konsep inti; esai menilai kemampuan menjelaskan hubungan konsep, membuat contoh, dan menyusun analisis.\n\nBAB 6 — Tim dan Kualitas Perangkat Lunak — Pembahasan Pilihan Ganda\nB6-PG-01  Menurut definisi IEEE yang dikutip dalam modul, kualitas adalah tingkat kesesuaian sistem, komponen, atau proses terhadap ....\nA. jumlah baris kode dan kecepatan programmer menyelesaikan pekerjaan\nB. kebutuhan atau harapan pelanggan maupun pengguna\nC. jumlah fitur yang tersedia tanpa mempertimbangkan pengguna\nD. kesamaan tampilan perangkat lunak dengan produk pesaing\nJawaban yang tepat: B. Modul mengutip definisi IEEE: kualitas menunjukkan tingkat kesesuaian sistem, komponen, atau proses dengan kebutuhan atau harapan pelanggan/pengguna. Ukuran kode, banyaknya fitur, atau kemiripan dengan pesaing bukan inti definisi tersebut.\nMengapa pilihan lain tidak tepat? A: Jumlah baris kode dan kecepatan kerja dapat menjadi data pengukuran tertentu, tetapi bukan definisi kualitas menurut IEEE yang dikutip modul. C: Jumlah fitur saja tidak menjamin bahwa fitur tersebut memenuhi kebutuhan pengguna. D: Kesamaan dengan pesaing tidak menjadi unsur definisi kualitas yang disampaikan modul.\nAcuan modul: Modul Bab 6, hlm. 163 dan 171.\nB6-PG-02  Pernyataan yang paling sesuai dengan karakteristik perangkat lunak menurut modul adalah ....\nA. Perangkat lunak merupakan produk fisik yang mengalami keausan karena debu dan suhu.\nB. Perangkat lunak terutama dihasilkan melalui proses manufaktur massal seperti perangkat keras.\nC. Perangkat lunak merupakan produk logis yang dibangun melalui proses rekayasa dan dapat dimodifikasi.\nD. Penambahan jumlah programmer selalu meningkatkan produktivitas secara linier.\nJawaban yang tepat: C. Modul menekankan bahwa perangkat lunak adalah produk logis, dibangun melalui proses engineering, bukan manufaktur klasik, dan dapat direvisi atau dimodifikasi melalui maintenance. Modul juga menjelaskan bahwa koordinasi membuat penambahan personel tidak otomatis menaikkan produktivitas secara linier.\nMengapa pilihan lain tidak tepat? A: Keausan fisik seperti debu dan suhu dijelaskan sebagai karakteristik perangkat keras, bukan perangkat lunak. B: Modul membedakan proses rekayasa perangkat lunak dari proses manufaktur klasik. D: Modul justru menjelaskan bahwa tambahan personel menambah kebutuhan sinkronisasi dan adaptasi.\nAcuan modul: Modul Bab 6, hlm. 164.\nB6-PG-03  Dalam enam keahlian tim yang dibahas pada Bab 6, keahlian yang membantu tim menentukan ruang lingkup proyek dan melakukan negosiasi atas batasannya adalah ....\nA. menganalisis masalah\nB. mengatur batasan\nC. menyatakan sistem\nD. membangun sistem yang tepat\nJawaban yang tepat: B. Keahlian mengatur batasan membantu tim menetapkan batas proyek. Modul menekankan bahwa tim tidak dapat melakukan hal yang tidak mungkin dan membutuhkan negosiasi untuk mencapai keberhasilan.\nMengapa pilihan lain tidak tepat? A: Menganalisis masalah berfokus pada pemahaman menyeluruh terhadap masalah yang akan diselesaikan. C: Menyatakan sistem menggambarkan proses awal dan definisi awal sistem. D: Membangun sistem yang tepat mencakup perancangan, verifikasi, validasi, testing, dan perubahan.\nAcuan modul: Modul Bab 6, hlm. 165.\nB6-PG-04  Dalam pembahasan latar belakang multidisiplin ilmu, istilah “Relevansi dan Pengetahuan” mengacu pada ....\nA. pemakaian representasi eksplisit untuk membagi sumber daya teknik\nB. penggunaan beragam pengetahuan dan teknik dari orang-orang untuk membantu pemecahan masalah\nC. pengumpulan seluruh data tanpa mempertimbangkan latar belakang anggota tim\nD. pembatasan solusi hanya pada satu disiplin ilmu agar proses lebih sederhana\nJawaban yang tepat: B. Modul menjelaskan bahwa Relevansi dan Pengetahuan berhubungan dengan orang-orang yang memungkinkan penerapan pengetahuan beragam dan teknik yang lebih luas dalam pemecahan masalah.\nMengapa pilihan lain tidak tepat? A: Representasi dan Struktur membahas perwakilan serta penataan sumber daya rekayasa. C: Modul menekankan keberagaman pengetahuan dan pemahaman konteks orang yang terlibat. D: Pendekatan yang dibahas justru multidisipliner, bukan membatasi solusi pada satu disiplin.\nAcuan modul: Modul Bab 6, hlm. 167.\nB6-PG-05  Dalam rekayasa perangkat lunak yang human-driven, pihak yang bertanggung jawab mengatur, mengoordinasikan, mengendalikan, merencanakan, dan berkomunikasi secara efektif adalah ....\nA. pelanggan\nB. mitra\nC. manajer proyek\nD. pengguna tidak langsung\nJawaban yang tepat: C. Modul menyebut manajer proyek perlu memiliki pengetahuan multidisipliner dan keahlian untuk mengatur, mengoordinasikan, mengendalikan, merencanakan, serta berkomunikasi secara efektif.\nMengapa pilihan lain tidak tepat? A: Pelanggan terutama menyampaikan dan menjadi sumber kebutuhan serta harapan produk. B: Mitra merupakan stakeholder atau bagian dari hubungan/ekosistem yang mendukung proyek. D: Pengguna tidak langsung menerima manfaat atau keluaran sistem tanpa selalu berinteraksi langsung.\nAcuan modul: Modul Bab 6, hlm. 168.\nB6-PG-06  Cakupan Software Quality Management (SQM) menurut modul meliputi seluruh perspektif ....\nA. proses, produk, dan sumber daya\nB. coding, debugging, dan deployment saja\nC. pelanggan dan pemasaran saja\nD. perangkat keras dan jaringan saja\nJawaban yang tepat: A. Modul menyatakan bahwa SQM berlaku untuk semua perspektif proses-proses perangkat lunak, produk, dan sumber daya. SQM juga mencakup perencanaan dan pengukuran kualitas.\nMengapa pilihan lain tidak tepat? B: Coding, debugging, dan deployment hanya sebagian aktivitas dalam siklus hidup, bukan seluruh cakupan SQM. C: SQM tidak terbatas pada pelanggan dan pemasaran; proses, produk, dan sumber daya juga termasuk. D: Perangkat keras dan jaringan dapat menjadi konteks sistem, tetapi bukan tiga perspektif cakupan SQM yang disebut modul.\nAcuan modul: Modul Bab 6, hlm. 173.\nB6-PG-07  Manakah aktivitas yang sesuai dengan tanggung jawab kelompok Software Quality Assurance (SQA) independen dalam modul?\nA. Menggantikan seluruh programmer untuk menulis source code proyek.\nB. Menentukan kebutuhan bisnis tanpa melibatkan pelanggan.\nC. Mencatat ketidaksesuaian, mendokumentasikannya, dan melaporkannya kepada manajemen senior.\nD. Menghapus seluruh prosedur review agar jadwal proyek lebih singkat.\nJawaban yang tepat: C. Kelompok SQA membantu tim rekayasa mencapai produk berkualitas. Aktivitasnya mencakup menyiapkan rencana SQA, mengkaji proses, mengaudit produk kerja, memastikan deviasi didokumentasikan, serta mencatat dan melaporkan ketidaksesuaian kepada manajemen senior.\nMengapa pilihan lain tidak tepat? A: Kelompok SQA tidak mengambil alih seluruh pekerjaan teknis programmer; ia menjalankan fungsi jaminan kualitas. B: Kebutuhan pelanggan tidak ditetapkan sepihak oleh kelompok SQA. D: Review dan audit merupakan bagian dari aktivitas kualitas; bukan dihapus demi kecepatan.\nAcuan modul: Modul Bab 6, hlm. 175–177.\nB6-PG-08  Pernyataan yang paling tepat membedakan Verification dan Validation adalah ....\nA. Verification menilai kepuasan pelanggan, sedangkan Validation hanya memeriksa sintaks kode.\nB. Verification memeriksa kesesuaian hasil dengan spesifikasi aktivitas sebelumnya, sedangkan Validation memastikan produk memenuhi tujuan yang diharapkan.\nC. Verification dan Validation adalah istilah yan",
      },
      {
        id: 'se-4-m4',
        title: "Pembahasan kuis Bab 8–9",
        kind: 'exercise',
        duration: "kuis",
        content: "BAHAN BELAJAR MAHASISWA\nPembahasan Kuis untuk Mahasiswa\nPemahaman Konsep dan Alasan Jawaban — Bab 8 dan Bab 9\nBerdasarkan Modul Software Engineering CCIT FTUI\nBab 8: Strategi Pengujian Perangkat Lunak  |  Bab 9: Pemeliharaan Perangkat Lunak\n\nCara Menggunakan Pembahasan\nGunakan dokumen ini setelah mengerjakan kuis atau saat review mandiri. Perhatikan alasan di balik setiap jawaban, bukan hanya huruf jawabannya.\nUntuk soal esai, pelajari urutan gagasan dan unsur konsep yang perlu dijelaskan. Jawaban model merupakan contoh; jawaban dengan redaksi berbeda tetap dapat benar jika konsepnya tepat.\nNomor halaman pada setiap soal merujuk pada nomor halaman tercetak dalam modul CCIT.\nKomposisi kuis\nTotal 30 soal: 20 pilihan ganda dan 10 esai. Bab 8 bernilai 50 poin dan Bab 9 bernilai 50 poin. Setiap pilihan ganda bernilai 2 poin dan setiap esai 6 poin.\n\nBAB 8 — Strategi Pengujian Perangkat Lunak — Pembahasan Pilihan Ganda\nB8-PG-01  Menurut modul, strategi pengujian perangkat lunak perlu memuat rangkaian aktivitas yang direncanakan secara sistematis. Rangkaian yang paling lengkap adalah ....\nA. perencanaan pengujian, desain test case, pelaksanaan, pencatatan hasil, dan evaluasi\nB. penulisan kode, deployment, promosi produk, dan pengumpulan umpan balik pemasaran\nC. pemilihan bahasa pemrograman, pembelian perangkat keras, dan penentuan harga produk\nD. perbaikan bug, penghapusan dokumentasi, dan penyerahan sistem tanpa evaluasi\nJawaban yang tepat: A. Strategi pengujian perlu direncanakan dari sisi waktu, upaya, dan sumber daya. Modul menyebut perencanaan uji coba, desain test case, pelaksanaan, hasil, dan evaluasi sebagai bagian strategi.\nMengapa opsi lain tidak tepat? B: Aktivitas pemasaran dan deployment bukan rangkaian inti strategi pengujian yang dijelaskan pada bagian 8.1. C: Pemilihan bahasa, pembelian perangkat, dan harga produk bukan tahapan perencanaan test yang disebut modul. D: Menghapus dokumentasi dan melewati evaluasi bertentangan dengan strategi pengujian yang sistematis.\nAcuan modul: Bab 8, hlm. 201–202.\nB8-PG-02  Pernyataan yang paling tepat membedakan Verification dan Validation menurut Bab 8 adalah ....\nA. Verification memeriksa apakah produk memenuhi kebutuhan pelanggan, sedangkan Validation hanya memeriksa sintaks.\nB. Verification memastikan produk dibangun dengan benar sesuai fungsi/spesifikasi, sedangkan Validation memastikan produk yang dibangun memenuhi kebutuhan pelanggan.\nC. Verification dan Validation merupakan istilah yang sama sehingga tidak perlu dibedakan.\nD. Verification dilakukan hanya setelah sistem dirilis, sedangkan Validation hanya saat coding.\nJawaban yang tepat: B. Verification berfokus pada apakah produk dibangun dengan benar (doing the product right), sedangkan Validation memastikan apakah produk yang dibangun memang produk yang dibutuhkan (building the right product).\nMengapa opsi lain tidak tepat? A: Pilihan ini menukar fokus kedua aktivitas. Pemeriksaan kebutuhan pengguna merupakan fokus Validation. C: Modul secara eksplisit membedakan Verification dan Validation. D: V&V bukan hanya dilakukan pada satu titik akhir; keduanya menjadi bagian aktivitas sepanjang proses.\nAcuan modul: Bab 8, hlm. 202–203.\nB8-PG-03  Urutan level pengujian pada strategi spiral yang dijelaskan dalam modul, dari lingkup terkecil menuju keseluruhan sistem, adalah ....\nA. System Testing → Validation Testing → Integration Testing → Unit Testing\nB. Integration Testing → Unit Testing → System Testing → Validation Testing\nC. Unit Testing → Integration Testing → Validation Testing → System Testing\nD. Validation Testing → System Testing → Unit Testing → Integration Testing\nJawaban yang tepat: C. Strategi pada gambar spiral dimulai dari Unit Testing pada unit terkecil, bergerak ke Integration Testing, lalu Validation Testing, dan akhirnya System Testing.\nMengapa opsi lain tidak tepat? A: Urutan ini terbalik dari urutan strategi spiral di modul. B: Unit Testing seharusnya mendahului Integration Testing; urutan ini memulai dari integrasi. D: Validation dan System Testing berada pada level lebih luar, bukan dimulai sebelum Unit Testing.\nAcuan modul: Bab 8, hlm. 203.\nB8-PG-04  Fokus utama Unit Testing menurut modul adalah ....\nA. memeriksa keseluruhan sistem beserta perangkat keras dan lingkungan operasionalnya\nB. memastikan pelanggan menerima produk akhir melalui acceptance test\nC. menguji hubungan antarsistem yang sudah dipasang di lingkungan produksi\nD. memverifikasi unit terkecil dari desain perangkat lunak, yaitu modul, dengan pendekatan White Box Testing\nJawaban yang tepat: D. Unit Testing berfokus pada verifikasi unit terkecil dari desain perangkat lunak, yaitu modul. Modul menyebut pengujian ini berorientasi White Box Testing.\nMengapa opsi lain tidak tepat? A: Ini menggambarkan System Testing, bukan Unit Testing. B: Acceptance test merupakan bagian dari pengujian penerimaan/validasi oleh pelanggan atau pengguna. C: Pengujian lingkungan dan elemen sistem menyeluruh lebih sesuai dengan System Testing.\nAcuan modul: Bab 8, hlm. 204.\nB8-PG-05  Manakah kelompok pertimbangan yang secara eksplisit diperiksa dalam Unit Testing menurut modul?\nA. interface, local data structure, boundary conditions, independent paths, dan error handling\nB. harga jual, strategi promosi, jumlah pelanggan, dan pangsa pasar\nC. kebijakan pensiun sistem, migrasi server, dan pelatihan pengguna\nD. proses rekrutmen, evaluasi kinerja tim, dan negosiasi kontrak\nJawaban yang tepat: A. Modul menyebut lima area pertimbangan Unit Testing: interface, struktur data lokal, kondisi batas, jalur independen, dan penanganan kesalahan.\nMengapa opsi lain tidak tepat? B: Ini merupakan aktivitas bisnis/pemasaran, bukan pertimbangan pengujian unit. C: Migrasi dan retirement muncul pada konteks Software Maintenance, bukan daftar Unit Testing. D: Ini berkaitan dengan pengelolaan SDM/proyek, bukan pemeriksaan unit program.\nAcuan modul: Bab 8, hlm. 204.\nB8-PG-06  Dalam pengujian unit, sebuah modul yang diuji memerlukan program pengendali untuk mengirim test case dan menerima hasil. Komponen tersebut disebut ....\nA. Stub\nB. Driver\nC. Repository\nD. Compiler\nJawaban yang tepat: B. Driver menerima data test case, menyalurkannya ke modul yang diuji, dan mencetak/menyajikan hasil. Stub menggantikan modul yang dipanggil oleh modul yang diuji.\nMengapa opsi lain tidak tepat? A: Stub berperan sebagai pengganti modul yang dipanggil, bukan pengendali test case. C: Repository menyimpan artefak/data; bukan komponen pengendali pengujian unit yang dimaksud. D: Compiler menerjemahkan kode, bukan mengirim test case dan menampung hasil pengujian unit.\nAcuan modul: Bab 8, hlm. 206.\nB8-PG-07  Pada Top-Down Integration, penggabungan modul dilakukan dengan cara ....\nA. memulai dari modul paling rendah dan membentuk cluster sebelum naik ke modul utama\nB. menggabungkan semua modul sekaligus tanpa memperhatikan hierarki kontrol\nC. memulai dari modul utama lalu bergerak ke bawah melalui hierarki kontrol; modul yang belum tersedia dapat digantikan dengan stub\nD. menguji hanya antarmuka pengguna tanpa mengintegrasikan modul program\nJawaban yang tepat: C. Top-Down Integration dimulai dari modul utama dan bergerak ke bawah dalam hierarki kontrol. Stub digunakan sebagai pengganti modul subordinat yang belum diintegrasikan.\nMengapa opsi lain tidak tepat? A: Ini adalah ciri Bottom-Up Integration. B: Pendekatan Top-Down tetap mengikuti hierarki kontrol dan integrasi dilakukan bertahap. D: Top-Down Integration menguji integrasi struktur program, bukan hanya antarmuka pengguna.\nAcuan modul: Bab 8, hlm. 207–208.\nB8-PG-08  Perbedaan yang tepat antara Depth-First dan Breadth-First dalam Top-Down Integration adalah ....\nA. Depth-First mengintegrasikan komponen pada jalur utama terlebih dahulu, sedangkan Breadth-First mengintegrasikan komponen per tingkat secara horizontal.\nB. Depth-First dimulai dari modul terendah, sedangkan Breadth-First dimulai dari database.\nC. Depth-First selalu menghilangkan kebutuhan stub, sedangkan Breadth-First selalu mem",
      },
    ],
  },
  {
    id: 'sql-1',
    subjectId: 'sql',
    number: 1,
    title: "MySQL dan Laragon",
    summary: "Instalasi lingkungan Laragon, service MySQL, port 3306, dan antarmuka CLI/GUI.",
    progress: 0,
    materials: [
      {
        id: 'sql-1-m1',
        title: "Bab 1 — MySQL Laragon (revisi)",
        kind: 'notes',
        duration: "35 min read",
        content: "MODUL PEMBELAJARAN\nCHAPTER 1\nPENGENALAN MYSQL DATABASEDAN LINGKUNGAN PENGEMBANGAN LARAGON\nKonsep RDBMS • Arsitektur Server • CLI • HeidiSQL\nBasis lingkungan praktik: MySQL Community Server 8.4 LTSLaragon pada Windows • HeidiSQL\nINTEGRATED DATABASE DEVELOPMENT\nVersi revisi pembelajaran\n\nLearning Outcomes\nSetelah menyelesaikan bab ini, mahasiswa diharapkan mampu:\nMenjelaskan peran RDBMS dan posisi MySQL dalam pengembangan aplikasi.\nMengidentifikasi karakteristik MySQL, konsep storage engine, serta perbedaan layanan/produk MySQL secara umum.\nMenjelaskan alur kerja arsitektur MySQL dari koneksi klien, pemrosesan SQL, hingga storage engine.\nMenganalisis kebutuhan lingkungan pengembangan lokal, konfigurasi port, dan aspek keamanan koneksi dasar.\nMenjalankan MySQL Server melalui Laragon serta memverifikasi koneksi menggunakan CLI dan HeidiSQL.\nMembuat database latihan sederhana dan memeriksa hasilnya melalui terminal maupun GUI.\nPeta Pembelajaran Bab\nBagian\nPokok Bahasan\nHasil yang Diharapkan\n1.1\nPengenalan RDBMS dan MySQL\nMemahami fungsi database server dalam sistem informasi.\n1.2\nKarakteristik dan storage engine\nMengenali kemampuan MySQL serta peran InnoDB.\n1.3\nEkosistem dan edisi MySQL\nMembedakan Community, edisi komersial, Embedded, dan HeatWave.\n1.4\nArsitektur MySQL Server\nMemahami jalur request dari client ke penyimpanan.\n1.5–1.6\nKebutuhan sistem dan Laragon\nMenyiapkan lingkungan praktik yang aman dan konsisten.\n1.7\nCLI dan HeidiSQL\nMengakses server dan menjalankan perintah dasar.\n1.8–1.9\nPraktikum dan evaluasi\nMempraktikkan serta memeriksa kompetensi Bab 1.\n\nCatatan ruang lingkup\nBab ini berfokus pada pengenalan server, lingkungan praktik, dan cara terhubung ke MySQL. Pembahasan mendalam tentang CREATE TABLE, pemilihan tipe data, primary key, foreign key, dan constraint akan menjadi fokus Bab 2.\n\nPrasyarat\nMahasiswa telah mengenal konsep dasar komputer, file dan folder, serta mampu menjalankan aplikasi pada Windows. Pengalaman menggunakan terminal atau SQL belum diwajibkan.\n1.1 Pengenalan RDBMS dan MySQL\nDatabase adalah kumpulan data yang disusun agar dapat disimpan, dicari, diperbarui, dan dikelola secara terstruktur. Pada sebuah aplikasi, database menyimpan informasi yang dibutuhkan proses bisnis, misalnya data mahasiswa, mata kuliah, transaksi, pelanggan, produk, dan pembayaran.\nDatabase Management System (DBMS) adalah perangkat lunak yang membantu pengguna dan aplikasi mengelola database. Relational Database Management System (RDBMS) merupakan DBMS yang mengorganisasi data ke dalam tabel-tabel yang memiliki kolom dan baris. Hubungan antartabel dapat dibentuk menggunakan kunci, terutama primary key dan foreign key.\nIstilah\nPenjelasan\nContoh\nDatabase\nKumpulan data dan objek yang dikelola sebagai satu ruang kerja logis.\ndb_akademik\nDBMS\nPerangkat lunak untuk membuat, menyimpan, mengakses, dan mengelola database.\nMySQL Server\nRDBMS\nDBMS yang menggunakan model relasional berbasis tabel dan relasi.\nMySQL, PostgreSQL\nSQL\nBahasa untuk mendefinisikan, memanipulasi, dan mengambil data pada database relasional.\nCREATE, INSERT, SELECT\n\nApa itu MySQL?\nMySQL adalah RDBMS yang menggunakan SQL untuk mengelola data. MySQL banyak digunakan pada aplikasi web, sistem informasi, layanan transaksi, dan berbagai aplikasi bisnis. MySQL Server bertugas menerima koneksi, memeriksa hak akses, memproses perintah SQL, dan berkoordinasi dengan storage engine untuk membaca atau menyimpan data.\nMySQL dikembangkan dan didistribusikan dalam ekosistem Oracle. Tersedia distribusi Community yang bersifat open source, serta pilihan produk dan layanan komersial untuk kebutuhan organisasi yang berbeda.\nMySQL Server dan MySQL Client\nPenting untuk membedakan server dengan client. MySQL Server adalah proses layanan database yang berjalan dan mengelola data. MySQL Client adalah perangkat yang mengirim perintah ke server. CLI dan HeidiSQL merupakan contoh client; aplikasi Java, PHP, atau Python juga dapat terhubung melalui driver atau connector.\n\nGambar 1.1. Alur umum akses client ke MySQL Server.\nJejak singkat MySQL\nMySQL pertama kali dirilis pada Mei 1995. Pada 2000, MySQL mengadopsi lisensi GNU GPL. MySQL AB kemudian diakuisisi Sun Microsystems pada 2008; Oracle menjadi pemilik MySQL setelah akuisisi Sun selesai pada 2010. Riwayat ini menjelaskan mengapa MySQL memiliki distribusi open source sekaligus produk dan layanan komersial. [11]\n1.2 Karakteristik dan Keunggulan Teknis MySQL\nMySQL memiliki beberapa karakteristik yang membuatnya sesuai untuk berbagai kebutuhan aplikasi. Kinerja aktual tetap bergantung pada rancangan skema, indeks, query, konfigurasi server, perangkat keras, dan pola beban kerja.\nKarakteristik\nPenjelasan\nSQL dan relasional\nData disimpan dalam tabel dan dapat dihubungkan melalui key serta query SQL.\nCross-platform\nMySQL tersedia untuk beberapa sistem operasi, termasuk Windows, Linux, dan macOS.\nPluggable storage engine\nMySQL memisahkan pemrosesan SQL dari mekanisme penyimpanan tabel sehingga engine dapat dipilih sesuai kebutuhan.\nTransaksi dan integritas\nInnoDB mendukung transaksi, foreign key, commit, rollback, serta pemulihan setelah kegagalan.\nEkosistem dan konektivitas\nTersedia client, connector, tool administrasi, dokumentasi, dan dukungan komunitas/komersial.\nSkalabilitas\nDapat digunakan mulai dari proyek lokal hingga sistem yang memerlukan replikasi dan arsitektur ketersediaan tinggi.\n\nKonsep Storage Engine\nStorage engine adalah komponen MySQL yang menangani operasi penyimpanan dan pengambilan data untuk tabel. Berbeda dari database atau schema, storage engine ditentukan pada tingkat tabel. MySQL 8.4 menggunakan InnoDB sebagai storage engine default dan serbaguna; engine lain tersedia untuk kasus penggunaan khusus. [1]\nStorage Engine\nKarakteristik Utama\nCatatan Penggunaan\nInnoDB\nMendukung transaksi ACID, commit/rollback, crash recovery, row-level locking, dan foreign key.\nPilihan default dan rekomendasi umum untuk tabel aplikasi.\nMyISAM\nTidak mendukung transaksi ACID dan foreign key; menggunakan table-level locking.\nEngine legacy untuk kebutuhan khusus, bukan pilihan umum sistem transaksional baru.\nMEMORY\nMenyimpan data tabel di memori; isi tabel tidak ditujukan sebagai penyimpanan permanen.\nData sementara atau lookup khusus yang dapat dibangun ulang.\n\nRekomendasi pembelajaran\nUntuk latihan RDBMS pada bab-bab berikutnya, gunakan InnoDB. Mahasiswa akan memerlukan transaksi dan foreign key ketika membangun relasi antartabel.\n\nOLTP dan OLAP secara ringkas\nOLTP (Online Transaction Processing) berfokus pada transaksi operasional sehari-hari seperti pendaftaran, pemesanan, dan pembayaran. OLAP (Online Analytical Processing) berfokus pada analisis data untuk pelaporan dan pengambilan keputusan. Keduanya memiliki pola query dan kebutuhan desain yang berbeda. MySQL dapat menjadi bagian dari solusi keduanya, tetapi kebutuhan analitik skala besar dapat memerlukan arsitektur atau layanan tambahan.\n1.3 Ekosistem dan Pilihan Produk MySQL\nIstilah “edisi MySQL” perlu digunakan secara cermat karena katalog MySQL mencakup edisi server komersial, distribusi Community, opsi embedded, dan layanan cloud. Ringkasan berikut membantu membedakannya. [2]\nProduk / Opsi\nFokus Umum\nKeterangan\nMySQL Community Edition\nPengembangan, pembelajaran, dan aplikasi yang memerlukan distribusi open source.\nPilihan yang digunakan dalam modul praktik ini.\nMySQL Standard Edition\nKebutuhan database komersial dengan paket fitur dan dukungan berlangganan.\nSalah satu edisi komersial MySQL.\nMySQL Enterprise Edition\nKebutuhan organisasi yang memerlukan fitur enterprise, keamanan, manajemen, dan dukungan komersial.\nMencakup fitur komersial seperti Enterprise Backup, Firewall, dan Thread Pool.\nMySQL Cluster Carrier Grade Edition (CGE)\nKebutuhan sistem terdistribusi dengan target ketersediaan dan skala tertentu.\nProduk komersial untuk skenario khusus.\nMySQL Embedded Database\nIntegrasi database ke dalam produk/perangkat lunak vendor atau ISV/OEM.\nOpsi deployment, bukan sinonim untuk edisi server umum.\nMySQL HeatWave\nLayanan MySQL terkelola di cloud yang menggabungkan pemrosesan transaksional dan kemampuan analitik, ML, serta GenAI.\nLayanan cloud; jangan disajikan sebagai edisi server Community/Enterprise yang setara.\n\nMemilih yang tepat untuk pembelajaran\nGunakan MySQL Community Server untuk latihan SQL dan administrasi dasar tanpa kebutuhan fitur komersial.\nKenali bahwa fitur tertentu, seperti MySQL Enterprise Thread Pool, termasuk fitur Enterprise dan bukan perilaku default Community Server. [3]\nPahami HeatWave sebagai layanan cloud terkelola yang memperluas kemampuan MySQL, bukan paket instalasi lokal yang dibutuhkan untuk praktikum ini. [4]\nIstilah yang perlu diingat\nMySQL Server = perangkat lunak server database. Community / Standard / Enterprise / Cluster CGE = pilihan distribusi atau edisi produk. Embedded = opsi integrasi. HeatWave = layanan cloud. Pemisahan ini menghindari anggapan bahwa semua istilah merupakan jenis instalasi server lokal yang setara.\n\n1.4 Arsitektur Dasar MySQL Server\nSecara konseptual, proses permintaan pada MySQL dapat dipelajari melalui tiga lapisan: pengelolaan koneksi klien, pemrosesan SQL, dan storage engine. Diagram ini merupakan model pembelajaran yang disederhanakan, bukan peta seluruh komponen internal MySQL.\n\nGambar 1.2. Model konseptual tiga lapisan MySQL Server.\n1. Client / Connection Management\nLapisan ini mengelola koneksi dari MySQL client. Prosesnya mencakup penerimaan koneksi, autentikasi akun, pemeriksaan hak akses, pengelolaan sesi, dan mekanisme komunikasi seperti TCP/IP. Koneksi dapat berasal dari terminal, HeidiSQL, maupun aplikasi yang memakai connector.\n2. SQL Layer / Core Services\nSetelah koneksi diterima, perintah SQL diproses. Parser memeriksa struktur sintaks dan komponen query; optimizer menyusun rencana eksekusi; kemudian execution engine menjalankan operasi dengan memanfaatkan storage engine. MySQL juga menyediakan stored procedure, function, trigger, dan view sebagai objek database.\n3. Storage Engine Layer\nStorage engine menangani detail penyimpanan, indeks, locking, transaksi, dan pembacaan/penulisan data. Pada MySQL 8.4, InnoDB merupakan engine default. Pemilihan engine memengaruhi kemampuan tabel, termasuk dukungan transaksi dan foreign key. [1]\nPembaruan penting untuk MySQL 8.x\nQuery Cache tidak boleh dicantumkan sebagai komponen aktif pada diagram arsitektur MySQL 8.x karena fitur tersebut telah dihapus sejak MySQL 8.0.3. Diagram dan contoh pada bab ini tidak menggunakan Query Cache. [5]\n\nThread per connection dan Thread Pool\nModel penanganan koneksi default MySQL menggunakan satu thread untuk setiap koneksi klien. MySQL Enterprise menyediakan plugin Thread Pool sebagai opsi komersial untuk mengatur eksekusi query pada beban koneksi tinggi. Dengan demikian, istilah “connection thread pooling” tidak tepat diperlakukan sebagai fitur default setiap instalasi MySQL Community. [3]\n1.5 Kebutuhan Sistem dan Pertimbangan Instalasi\nSebelum memasang MySQL, periksa sistem operasi, kapasitas perangkat, ruang disk, hak akses instalasi, dan kemungkinan benturan port. Kebutuhan produksi tidak dapat ditentukan hanya dari satu angka RAM atau jumlah core; kebutuhan harus dihitung berdasarkan ukuran data, jumlah koneksi, pola query, dan target layanan.\nRekomendasi praktis untuk komputer laboratorium\nKomponen\nRekomendasi praktik\nPenjelasan\nSistem operasi\nWindows 10/11 64-bit untuk Laragon.\nLaragon merupakan lingkungan pengembangan yang dirancang untuk Windows. MySQL sendiri tersedia lintas platform.\nCPU\nProsesor 64-bit, minimal 2 core disarankan.\nLebih banyak core membantu ketika beberapa aplikasi berjalan bersamaan.\nRAM\n8 GB disarankan untuk kenyamanan praktik.\n4 GB dapat berjalan pada konfigurasi ringan, tetapi ruang untuk browser, IDE, dan server akan terbatas.\nPenyimpanan\nSediakan ruang kosong beberapa GB.\nDiperlukan untuk aplikasi, binary database, file data, log, dan latihan.\nJaringan\nLocalhost untuk praktikum dasar.\nKoneksi remote hanya diaktifkan ketika memang diperlukan dan dikonfigurasi secara aman.\n\nPenting\nAngka pada tabel merupakan rekomendasi operasional untuk kelas, bukan persyaratan minimum resmi MySQL dan bukan sizing untuk server produksi.\n\nPort default dan konflik port\nMySQL Server menggunakan TCP port 3306 secara default. Jika program lain sudah menggunakan port tersebut, MySQL tidak dapat melakukan bind ke port yang sama pada alamat IP yang sama. Solusinya adalah menghentikan layanan lain dengan aman atau mengonfigurasi salah satu instance ke port berbeda, misalnya 3307. Pastikan port yang sama digunakan pada konfigurasi server dan client. [6]\nContoh pemeriksaan port pada Windows\n# Windows PowerShell / Command Prompt: cek proses yang listen di port 3306netstat -ano | findstr :3306# Lihat nama proses berdasarkan PID (ganti 1234 dengan PID hasil pemeriksaan)tasklist /FI \"PID eq 1234\"\n\nLocalhost, remote access, dan firewall\n127.0.0.1 atau localhost menunjuk ke komputer yang sedang digunakan. Ini cukup untuk koneksi Laragon dan HeidiSQL pada komputer yang sama.\nKoneksi remote berasal dari komputer lain. Selain port, perlu memeriksa bind address, akun dan host yang diizinkan, firewall, serta enkripsi koneksi bila diperlukan.\nJangan membuka port database ke jaringan publik hanya agar koneksi praktikum berhasil. Gunakan localhost atau jaringan internal yang dikendalikan.\n1.6 Laragon sebagai Lingkungan Pengembangan Lokal\nLaragon adalah lingkungan pengembangan lokal yang bersifat portable dan isolated untuk Windows. Laragon dapat mengelola beberapa layanan pengembangan, misalnya web server dan database, melalui dashboard serta terminal terintegrasi. Dokumentasi Laragon menjelaskan bahwa Laragon memiliki mekanisme orkestrasi layanan sendiri dan tidak mengandalkan Windows Services sebagai mekanisme utama pengelolaan layanan. [7]\nFitur\nCara Kerja / Manfaat\nPortable\nFolder Laragon dapat dipindahkan ke drive atau komputer lain; installer tetap disarankan untuk menyiapkan komponen pendukung.\nIsolated\nBinary, konfigurasi, dan data layanan dikel",
      },
    ],
  },
  {
    id: 'sql-2',
    subjectId: 'sql',
    number: 2,
    title: "Creating dan Managing Databases/Tables",
    summary: "CREATE DATABASE/TABLE, tipe data, constraint, dan praktik DDL aman.",
    progress: 0,
    materials: [
      {
        id: 'sql-2-m1',
        title: "Bab 2 — Creating dan Managing DB/Tables",
        kind: 'notes',
        duration: "40 min read",
        content: "MODUL PEMBELAJARAN\nCHAPTER 2\nMEMBUAT DAN MENGELOLADATABASE DAN TABEL\nDDL  •  Data Types  •  Integrity Constraints  •  ALTER TABLE\nBasis pembahasan: MySQL Community Server 8.4 LTS\nContoh dan praktikum menggunakan CLI serta HeidiSQL / GUI database client\nINTEGRATED DATABASE DEVELOPMENT\nVersi revisi pembelajaran\n\nLearning Outcomes\nSetelah menyelesaikan bab ini, mahasiswa diharapkan mampu:\nMenjelaskan peran database dan schema dalam MySQL serta memahami perintah DDL untuk mengelolanya.\nMemilih tipe data numerik, teks, dan tanggal/waktu sesuai kebutuhan data yang disimpan.\nMembuat tabel dengan struktur kolom, tipe data, dan constraint yang tepat.\nMenjelaskan hubungan parent table dan child table menggunakan PRIMARY KEY dan FOREIGN KEY.\nMengubah struktur tabel menggunakan ALTER TABLE dan membedakan DROP, TRUNCATE, serta DELETE.\nMemeriksa struktur database melalui CLI maupun GUI database client.\nPeta Pembelajaran Bab\nBagian\nFokus pembahasan\nHasil yang diharapkan\n2.1\nDatabase, schema, identifier, character set, collation, DDL\nMampu membuat dan mengelola database\n2.2\nNumeric, string/text, date/time data types\nMampu memilih tipe data yang sesuai\n2.3\nCREATE TABLE dan integrity constraints\nMampu membangun struktur tabel relasional\n2.4\nALTER, rename, DROP, TRUNCATE, DELETE\nMampu mengubah dan mengelola objek tabel\n2.5\nCLI dan GUI client\nMampu memeriksa dan mengelola schema\n2.6\nLab worksheets dan evaluasi\nMampu menerapkan konsep ke studi kasus\n\nGambaran besarnya\nBab ini bergerak dari wadahnya dulu (database), lalu isi di dalamnya (tabel dan kolom), kemudian aturan yang menjaga kualitas data. Jadi, saat menulis CREATE TABLE, kita tidak hanya mengejar query berhasil dijalankan; kita juga memikirkan apakah struktur tersebut masuk akal untuk kebutuhan aplikasi.\n\nPrasyarat\nMahasiswa sebaiknya sudah dapat membuka MySQL Server dan terhubung melalui CLI atau aplikasi GUI dari Bab 1. Praktikum dalam bab ini menggunakan MySQL Community Server 8.4 LTS. Jika versi atau client yang digunakan berbeda, beberapa label menu bisa sedikit berubah, tetapi konsep SQL-nya tetap sama.\n2.1 Membuat dan Mengelola Database\nSebuah aplikasi biasanya menyimpan banyak jenis informasi. Sistem akademik, misalnya, memiliki data mahasiswa, dosen, mata kuliah, kelas, jadwal, dan nilai. Agar data tersebut tidak bercampur dengan aplikasi lain, MySQL mengelompokkannya ke dalam database (atau schema). Di dalamnya, kita dapat membuat tabel, view, index, stored procedure, function, dan trigger.\n2.1.1 Database dan Schema di MySQL\nDi MySQL, istilah database dan schema merujuk pada konsep yang sama. Keduanya merupakan wadah logis untuk mengelompokkan objek-objek database. Perintah CREATE DATABASE membuat schema baru, sedangkan USE menentukan schema aktif untuk perintah berikutnya.\nPada versi modern MySQL, metadata database dan tabel dikelola oleh data dictionary. Informasi tersebut dapat dibaca melalui INFORMATION_SCHEMA, misalnya untuk melihat daftar schema, tabel, kolom, dan constraint. INFORMATION_SCHEMA bukan folder atau tabel fisik yang sebaiknya diedit langsung; anggap saja sebagai jendela untuk membaca metadata yang dikelola MySQL.\nSQL Listing 2.1. Memeriksa database dan metadata schema\n-- Melihat daftar database yang dapat diakses user\nSHOW DATABASES;\n \n-- Memeriksa database aktif pada sesi ini\nSELECT DATABASE();\n \n-- Membaca metadata daftar schema\nSELECT SCHEMA_NAME\nFROM INFORMATION_SCHEMA.SCHEMATA\nORDER BY SCHEMA_NAME;\n\nIngat\nJangan menghapus, memindahkan, atau mengubah file database secara manual dari folder data MySQL. Kelola objek melalui SQL atau database client agar metadata dan file penyimpanan tetap konsisten.\n\n2.1.2 Aturan Penamaan Database\nNama database akan sering muncul di query, konfigurasi aplikasi, dan script deployment. Karena itu, sebaiknya nama dibuat singkat, jelas, dan konsisten. MySQL mengizinkan identifier hingga 64 karakter untuk nama database. Dalam proyek, format huruf kecil dengan snake_case biasanya paling mudah dibaca.\nPedoman\nContoh yang disarankan\nCatatan\nGunakan nama deskriptif\ndb_digital_library\nMewakili fungsi database\nGunakan huruf kecil\ndb_academic_system\nMengurangi perbedaan perilaku lintas OS\nPisahkan kata dengan underscore\ndb_online_store\nLebih mudah dibaca daripada spasi\nHindari keyword SQL\ndb_user_records\nHindari nama seperti SELECT atau TABLE\nHindari tanda baca yang tidak perlu\ndb_student_portal\nJika identifier khusus diperlukan, backtick dapat digunakan\n\nSQL Listing 2.2. Contoh penamaan database\n-- Nama database dengan format yang mudah dibaca\nCREATE DATABASE db_student_portal;\n \n-- Identifier yang sama dengan reserved keyword sebaiknya dihindari.\n-- Jika benar-benar diperlukan, gunakan backtick:\nCREATE DATABASE `order`;\n\nNama database juga dapat bersifat case-sensitive pada sistem operasi tertentu. Karena itu, biasakan menggunakan huruf kecil secara konsisten sejak awal agar perpindahan dari Windows ke Linux tidak menimbulkan masalah penamaan.\n2.1.3 Character Set dan Collation\nSaat database menyimpan teks, MySQL perlu tahu karakter apa saja yang boleh disimpan dan bagaimana teks dibandingkan ketika diurutkan atau dicari. Dua pengaturan yang berperan di sini adalah character set dan collation.\nCharacter set menentukan kumpulan karakter dan cara karakter tersebut direpresentasikan dalam byte. Untuk aplikasi modern, utf8mb4 merupakan pilihan yang aman karena mendukung seluruh rentang Unicode, termasuk karakter yang membutuhkan sampai empat byte, seperti banyak emoji dan simbol.\nCollation menentukan aturan membandingkan dan mengurutkan teks. Aturan ini memengaruhi apakah huruf besar/kecil dianggap sama dan bagaimana aksen atau karakter bahasa tertentu diurutkan.\nCollation\nKarakteristik ringkas\nKapan digunakan\nutf8mb4_0900_ai_ci\nBerbasis UCA 9.0; accent-insensitive dan case-insensitive; default utf8mb4 pada MySQL 8.4\nPilihan modern untuk MySQL 8.x jika aplikasi tidak membutuhkan aturan kompatibilitas lama\nutf8mb4_unicode_ci\nBerbasis UCA 4.0; case-insensitive\nDapat dipakai untuk kompatibilitas dengan schema/aplikasi lama\nutf8mb4_unicode_520_ci\nBerbasis UCA 5.2\nUntuk kebutuhan kompatibilitas aturan pengurutan versi tersebut\nutf8mb4_bin\nPerbandingan berbasis nilai kode karakter; sensitif terhadap perbedaan karakter\nKasus yang membutuhkan perbandingan lebih ketat\n\nNama collation sering memiliki akhiran yang memberi petunjuk: `ai` berarti accent-insensitive, `as` accent-sensitive, `ci` case-insensitive, dan `cs` case-sensitive. Akhiran `_bin` menunjukkan perbandingan berdasarkan nilai kode karakter. Perlu dicatat bahwa `utf8mb4_unicode_ci` bukan collation UCA 9.0; collation tersebut menggunakan UCA 4.0. Sementara itu, default MySQL 8.4 untuk utf8mb4 adalah `utf8mb4_0900_ai_ci` [1][2].\nSQL Listing 2.3. Menentukan dan memeriksa character set/collation\n-- Membuat database dengan default MySQL 8.4 untuk utf8mb4\nCREATE DATABASE db_academic_system\n    DEFAULT CHARACTER SET utf8mb4\n    DEFAULT COLLATE utf8mb4_0900_ai_ci;\n \n-- Contoh untuk kebutuhan kompatibilitas aplikasi lama\nCREATE DATABASE db_legacy_app\n    DEFAULT CHARACTER SET utf8mb4\n    DEFAULT COLLATE utf8mb4_unicode_ci;\n \n-- Melihat character set dan collation yang tersedia\nSHOW CHARACTER SET LIKE 'utf8%';\nSHOW COLLATION WHERE Charset = 'utf8mb4';\n\nJangan tertukar\nutf8mb4 adalah character set. utf8mb4_0900_ai_ci atau utf8mb4_unicode_ci adalah collation. Keduanya saling berkaitan, tetapi fungsinya berbeda.\n\n2.1.4 Perintah DDL untuk Mengelola Database\nDDL (Data Definition Language) digunakan untuk mendefinisikan atau mengubah struktur objek database. Pada bagian ini, perintah yang paling sering digunakan adalah CREATE DATABASE, SHOW DATABASES, USE, ALTER DATABASE, dan DROP DATABASE.\nPerintah\nTujuan\nHal yang perlu diperhatikan\nCREATE DATABASE\nMembuat database baru\nAkan menghasilkan error jika nama sudah digunakan\nCREATE DATABASE IF NOT EXISTS\nMembuat database hanya jika belum tersedia\nCocok untuk script yang dapat dijalankan berulang\nSHOW DATABASES\nMenampilkan database yang dapat dilihat user\nHasil mengikuti privilege user yang sedang login\nUSE db_name\nMenetapkan database aktif pada sesi saat ini\nTidak mengubah data; hanya mengubah konteks sesi\nALTER DATABASE\nMengubah default character set/collation database\nTidak otomatis mengubah collation seluruh kolom yang sudah ada\nDROP DATABASE\nMenghapus database beserta objek di dalamnya\nOperasi destruktif; pastikan target dan backup\n\nSQL Listing 2.4a. Membuat, melihat, dan mengaktifkan database\n-- 1. Membuat database dengan encoding yang ditentukan\nCREATE DATABASE IF NOT EXISTS db_online_store\n    CHARACTER SET utf8mb4\n    COLLATE utf8mb4_0900_ai_ci;\n \n-- 2. Melihat daftar database\nSHOW DATABASES;\n \n-- 3. Mengaktifkan database untuk sesi saat ini\nUSE db_online_store;\n \n-- 4. Memastikan database yang sedang aktif\nSELECT DATABASE();\n\nSQL Listing 2.4b. Mengubah dan menghapus database\n-- 5. Mengubah default character set dan collation database\nALTER DATABASE db_online_store\n    CHARACTER SET utf8mb4\n    COLLATE utf8mb4_unicode_ci;\n \n-- 6. Menghapus database latihan (hati-hati!)\nDROP DATABASE IF EXISTS db_temp_testing;\n\nPeringatan sebelum DROP\nDROP DATABASE menghapus database dan objek di dalamnya. Perintah ini bukan cara untuk sekadar mengosongkan tabel. Untuk pekerjaan nyata, pastikan nama database benar dan backup tersedia sebelum menjalankannya.\n\nCatatan transaksi: banyak perintah DDL di MySQL melakukan implicit commit. Artinya, transaksi yang sedang aktif dapat diakhiri secara otomatis sebelum atau sesudah DDL dijalankan. Jangan mengandalkan ROLLBACK untuk membatalkan CREATE, ALTER, DROP, atau TRUNCATE yang sudah dieksekusi [8].\n2.2 Memilih Data Type MySQL\nTipe data bukan sekadar formalitas ketika membuat kolom. Pilihan ini menentukan nilai apa yang dapat disimpan, seberapa besar ruang yang digunakan, bagaimana nilai dibandingkan, dan operasi apa yang masuk akal dilakukan terhadapnya. Contoh sederhana: harga produk sebaiknya tidak disimpan sebagai FLOAT jika kita membutuhkan nilai uang yang presisi.\n2.2.1 Tipe Data Numerik\nMySQL menyediakan tipe bilangan bulat (integer) serta tipe bilangan pecahan. Integer dipilih ketika nilai tidak membutuhkan angka di belakang koma, sedangkan nilai pecahan dapat menggunakan DECIMAL, FLOAT, atau DOUBLE sesuai kebutuhan presisi.\nTipe\nUkuran\nRentang SIGNED\nRentang UNSIGNED\nTINYINT\n1 byte\n-128 s.d. 127\n0 s.d. 255\nSMALLINT\n2 byte\n-32.768 s.d. 32.767\n0 s.d. 65.535\nMEDIUMINT\n3 byte\n-8.388.608 s.d. 8.388.607\n0 s.d. 16.777.215\nINT / INTEGER\n4 byte\n-2.147.483.648 s.d. 2.147.483.647\n0 s.d. 4.294.967.295\nBIGINT\n8 byte\n-9.223.372.036.854.775.808 s.d. 9.223.372.036.854.775.807\n0 s.d. 18.446.744.073.709.551.615\n\nTabel 2.2. Rentang tipe integer MySQL (angka BIGINT diperbaiki dari salah ketik pada materi sumber).\nSIGNED berarti kolom menerima nilai negatif dan positif. UNSIGNED hanya menerima nilai nol atau positif, sehingga rentang maksimumnya menjadi lebih besar. Gunakan UNSIGNED hanya ketika domain data memang tidak mengenal bilangan negatif; bukan semata-mata agar kapasitas terlihat lebih besar [3].\nDECIMAL, FLOAT, dan DOUBLE\nTipe\nKarakteristik\nContoh penggunaan\nDECIMAL(M,D)\nBilangan fixed-point dengan presisi desimal yang dijaga. M adalah total digit, D jumlah digit di belakang koma.\nHarga, saldo, pajak, nilai akuntansi\nFLOAT\nBilangan floating-point presisi tunggal; hasil perhitungan dapat mengalami pembulatan biner.\nPengukuran ilmiah yang toleran terhadap aproksimasi\nDOUBLE\nFloating-point presisi ganda; lebih presisi dibanding FLOAT, tetapi tetap aproksimasi.\nKoordinat, pengukuran, data ilmiah\n\nContoh: `DECIMAL(12,2)` menyediakan 12 digit keseluruhan dengan 2 digit desimal. Dengan demikian, tersedia 10 digit di bagian bilangan bulat dan nilai maksimum positifnya adalah 9.999.999.999,99. Jika kebutuhan sistem menyimpan nominal sampai 10 miliar (10.000.000.000,00), maka gunakan minimal `DECIMAL(13,2)` karena diperlukan 11 digit sebelum koma.\nSQL Listing 2.5. Contoh pemilihan tipe data numerik\nCREATE TABLE tb_payments (\n    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,\n    amount DECIMAL(13,2) NOT NULL,\n    exchange_rate DOUBLE NULL\n);\n\nPrinsip untuk data uang\nPilih DECIMAL untuk nominal uang yang perlu presisi desimal. FLOAT dan DOUBLE menyimpan nilai perkiraan dalam representasi biner, sehingga tidak ideal untuk perhitungan saldo atau pembukuan yang menuntut angka desimal tepat.\n\n2.2.2 Tipe Data String dan Text\nTipe data string digunakan untuk menyimpan teks, kode, nama, alamat, dan berbagai informasi berbentuk karakter. Dua tipe yang paling sering dipakai adalah CHAR dan VARCHAR. Keduanya terlihat mirip, tetapi cara menyimpan dan mengambil nilainya berbeda.\nTipe\nPanjang yang dideklarasikan\nGambaran penyimpanan\nContoh penggunaan\nCHAR(M)\nPanjang tetap, 0-255 karakter\nNilai disimpan sebagai karakter berpanjang tetap; dapat dipenuhi spasi di sisi kanan\nKode negara, kode yang panjangnya tetap\nVARCHAR(M)\nPanjang variabel; batas efektif tergantung ukuran baris dan character set\nMenyimpan panjang aktual ditambah 1 atau 2 byte informasi panjang\nNama, email, alamat\nTEXT\nHingga 65.535 byte\nString variabel; membutuhkan 2 byte length prefix\nDeskripsi, ulasan\nMEDIUMTEXT\nHingga 16.777.215 byte\nString variabel; membutuhkan 3 byte length prefix\nDokumen teks lebih panjang\nLONGTEXT\nHingga 4.294.967.295 byte\nString variabel; membutuhkan 4 byte length prefix\nArsip teks berukuran sangat besar\n\nUntuk VARCHAR dan keluarga TEXT, istilah length prefix berarti informasi panjang nilai yang disimpan bersama data. Jadi, angka 2, 3, dan 4 byte pada TEXT/MEDIUMTEXT/LONGTEXT bukan ukuran pointer. Pada implementasi InnoDB, sebagian data yang panjang dapat disimpan di luar halaman utama (off-page), tetapi detailnya bergantung pada row format dan ukuran data [4].\nPerlu diingat juga bahwa ukuran maksimum tabel baris MySQL adalah 65.535 byte untuk representasi baris (dengan perlakuan khusus bagi kolom BLOB/TEXT). Karena utf8mb4 dapat membutuhkan hingga empat byte per karakter, batas efektif VARCHAR akan dipengaruhi character set serta total kolom lain di baris yang sama.",
      },
      {
        id: 'sql-2-m2',
        title: "Pembahasan kuis MySQL Bab 1–2",
        kind: 'exercise',
        duration: "kuis",
        content: "PAKET KUIS\nPembahasan Kuis MySQLBab 1 & Bab 2\nBahan Review untuk Mahasiswa\n10 Pilihan Ganda  •  4 Esai  •  60 Poin Maksimum\nBerdasarkan IDD Materi 1 bagian 1.9 dan IDD Materi 2 bagian 2.6\n\nCara Menggunakan Dokumen Ini\nDokumen ini membantu mengulang konsep yang diuji dalam kuis. Untuk bagian pilihan ganda, pembahasan disajikan sebagai penjelasan materi tanpa mencantumkan huruf jawaban atau menampilkan opsi yang benar. Gunakan penjelasan untuk memahami alasan teknis di balik setiap topik, bukan sekadar menghafal pilihan.\nKomposisi kuis10 soal pilihan ganda dan 4 soal esai. Bagian pilihan ganda mengacu pada evaluasi Bab 1 dan Bab 2; bagian esai mengajak mahasiswa menjelaskan konsep dan menyusun DDL.\n\nA. Pembahasan Konsep Pilihan Ganda\n1. Bab 1 – Arsitektur Pluggable Storage Engine\nDalam MySQL, pemrosesan perintah SQL dan penyimpanan fisik data merupakan bagian yang memiliki tanggung jawab berbeda. Arsitektur pluggable memungkinkan pemilihan storage engine berdasarkan kebutuhan tabel atau workload. Saat mempelajari engine, perhatikan dukungan transaksi, foreign key, pola baca/tulis, dan kebutuhan integritas data.\n2. Bab 1 – Ekosistem dan variasi produk MySQL\nProduk dalam ekosistem MySQL memiliki fokus penggunaan yang berbeda. Ada server open-source untuk kebutuhan umum, produk yang ditujukan bagi organisasi enterprise, layanan cluster untuk kebutuhan ketersediaan tinggi, serta layanan cloud untuk analitik dan workload modern. Saat membandingkan produk, lihat target pengguna dan fitur utamanya, bukan hanya nama edisinya.\n3. Bab 1 – Cara Laragon mengelola layanan\nLaragon dirancang untuk memudahkan pengembangan lokal di Windows. Salah satu karakteristiknya adalah pengelolaan proses layanan yang ringan dan tidak bergantung pada pola Windows Service statis untuk setiap komponen. Karena itu, mahasiswa perlu membedakan aplikasi pengelola lingkungan lokal dengan server database yang dijalankannya.\n4. Bab 1 – Port koneksi MySQL\nPort merupakan nomor endpoint yang digunakan aplikasi client untuk berkomunikasi dengan server melalui jaringan. Setiap layanan memiliki port default yang perlu diketahui saat membuat koneksi. Jika port yang sama sudah digunakan layanan lain, server dapat gagal melakukan bind dan tidak bisa menerima koneksi pada port tersebut.\n5. Bab 1 – Auto Virtual Hosts\nDalam pengembangan web lokal, nama domain yang mudah dibaca dapat membantu pengujian beberapa proyek. Virtual host mengarahkan nama domain lokal ke folder proyek yang sesuai. Fitur otomatis mengurangi kebutuhan konfigurasi manual pada file hosts, sehingga developer dapat fokus pada aplikasi yang sedang dibuat.\n6. Bab 2 – Tipe data untuk nilai uang\nPemilihan tipe data harus mempertimbangkan rentang nilai dan tingkat presisi. Nilai uang biasanya membutuhkan representasi desimal yang konsisten, karena selisih pembulatan dapat berdampak pada total transaksi. Pahami arti precision sebagai jumlah digit keseluruhan dan scale sebagai jumlah digit di belakang tanda desimal.\n\n7. Bab 2 – Perbedaan TRUNCATE dan DELETE\nTRUNCATE dan DELETE sama-sama dapat menghilangkan data dari tabel, tetapi cara kerja dan dampaknya berbeda. DELETE dapat menghapus baris berdasarkan kondisi dan memproses baris yang sesuai. TRUNCATE mengosongkan seluruh tabel sebagai operasi DDL dan pada materi ini dibahas bersama reset AUTO_INCREMENT. Perhatikan juga bahwa struktur tabel tetap tersedia setelah data dikosongkan.\n8. Bab 2 – Mengubah struktur tabel dengan ALTER TABLE\nPerintah DDL digunakan ketika struktur objek database perlu diubah. Untuk menambahkan kolom pada tabel yang sudah ada, pahami susunan ALTER TABLE, nama tabel, klausa ADD COLUMN, nama kolom, tipe data, dan constraint yang dibutuhkan. Perintah yang mengubah nilai record tidak sama dengan perintah yang mengubah definisi tabel.\n9. Bab 2 – ON DELETE RESTRICT dan hubungan parent-child\nForeign key menjaga hubungan antara record pada tabel child dengan record pada tabel parent. Aturan referential action menentukan apa yang terjadi ketika data parent diubah atau dihapus. RESTRICT mencegah parent dihapus selama masih ada record child yang merujuk kepadanya. Ini membantu mencegah record relasi kehilangan induknya.\n10. Bab 2 – Character set dan collation\nCharacter set menentukan karakter apa yang dapat direpresentasikan dan disimpan, sedangkan collation menentukan aturan perbandingan serta pengurutan teks. Nama collation sering memiliki akhiran yang memberi petunjuk perilaku, misalnya aturan yang tidak membedakan huruf besar-kecil atau perbandingan berbasis biner. Pilih kombinasi yang sesuai dengan cakupan karakter dan kebutuhan pencarian aplikasi.\n\nB. Pembahasan Soal Esai\nBab 1 – Esai 1: Engine Architecture Comparative Analysis\nJelaskan perbedaan mendasar antara storage engine InnoDB dan MyISAM pada MySQL. Jika sebuah sistem informasi perbankan membutuhkan transaksi dengan durability yang tinggi, storage engine mana yang harus dipilih? Berikan penjelasan teknis berdasarkan prinsip ACID.\nArah pembahasan\nInnoDB mendukung transaksi dan prinsip ACID, serta menyediakan dukungan foreign key untuk menjaga referential integrity. InnoDB juga menjadi pilihan yang sesuai untuk aplikasi yang membutuhkan konsistensi dan pemulihan transaksi.\nMyISAM merupakan storage engine non-transactional yang dalam materi diperkenalkan sebagai engine untuk kebutuhan yang cenderung read-heavy. MyISAM tidak menyediakan dukungan transaksi ACID dan foreign key seperti InnoDB.\nUntuk sistem perbankan, InnoDB merupakan pilihan yang tepat karena transaksi harus dijalankan secara utuh, menjaga konsistensi data, mengisolasi transaksi yang berjalan bersamaan, dan memastikan perubahan yang sudah berhasil commit tetap tersimpan.\nBab 1 – Esai 2: Network Port Conflict Resolution\nSebuah laboratorium komputer universitas memiliki sejumlah PC yang port TCP 3306-nya sudah digunakan oleh aplikasi lain. Ketika Laragon dijalankan, layanan MySQL gagal melakukan start. Analisis dua solusi teknis berbeda yang dapat dilakukan mahasiswa untuk mengatasi konflik port tersebut.\nArah pembahasan\nSolusi pertama adalah mengidentifikasi aplikasi atau service yang sedang menggunakan port 3306, lalu menghentikan service tersebut jika memang tidak sedang dibutuhkan dan aman untuk dihentikan. Identifikasi dapat dilakukan melalui informasi port dan process ID, kemudian diperiksa kembali nama proses atau service-nya.\nSolusi kedua adalah mengubah port MySQL Laragon ke port lain yang belum digunakan, misalnya 3307. Setelah konfigurasi server diubah dan layanan dijalankan ulang, parameter port pada client database seperti HeidiSQL juga harus disesuaikan.\nKedua solusi perlu diakhiri dengan verifikasi bahwa MySQL berhasil berjalan dan client dapat terhubung ke host serta port yang benar. Jangan menghentikan service yang tidak dikenal tanpa memeriksa dampaknya.\nBab 1 – Esai 3: CLI vs. GUI (HeidiSQL) Interface Evaluation\nBandingkan kelebihan dan kekurangan penggunaan Command Line Interface (CLI) dengan Graphical User Interface (GUI) HeidiSQL untuk pekerjaan administrasi database sehari-hari yang dilakukan seorang Database Administrator (DBA).\nArah pembahasan\nCLI memungkinkan DBA menjalankan perintah secara langsung, menggabungkan perintah ke dalam script, melakukan otomasi, serta mengelola server yang tidak memiliki antarmuka grafis. Kekurangannya, pengguna perlu mengingat sintaks dan memahami pesan error berbasis teks.\nHeidiSQL menyediakan tampilan visual untuk menelusuri database dan tabel, melihat struktur, memeriksa data, serta menulis dan menjalankan SQL melalui editor. GUI lebih mudah dipahami untuk eksplorasi, tetapi pekerjaan berulang dan otomasi biasanya lebih mudah direproduksi melalui script.\nKeduanya saling melengkapi. DBA sebaiknya memahami SQL dan CLI, serta memanfaatkan GUI untuk navigasi dan inspeksi visual. Operasi yang mengubah atau menghapus data tetap harus diperiksa sebelum dijalankan, apa pun antarmuka yang digunakan.\nBab 2 – Esai 1: Case Study 1 – University Registrar Database Schema\nAnda diminta merancang skema DDL untuk University Registrar System. Sistem membutuhkan dua tabel: tb_courses (course_id, course_code, course_name, credits) dan tb_class_schedules (schedule_id, course_id, room_number, day_of_week, start_time). Ketentuan: course_code harus unik; credits harus berada pada rentang 1 sampai 6; course_id pada tb_class_schedules harus mengacu ke tb_courses dengan ON UPDATE CASCADE dan ON DELETE RESTRICT. Tuliskan script SQL DDL lengkap untuk kedua tabel tersebut.\nArah pembahasan\nTabel tb_courses dibuat lebih dahulu karena menjadi parent table yang dirujuk oleh tb_class_schedules.\ncourse_code diberi UNIQUE agar satu kode mata kuliah tidak digunakan oleh lebih dari satu record. credits diberi CHECK agar nilainya tetap berada di antara 1 dan 6.\nKolom course_id pada tabel child menggunakan tipe data yang sama dengan primary key pada tabel parent. Foreign key diberi ON UPDATE CASCADE dan ON DELETE RESTRICT sesuai kebutuhan soal.\nContoh penyusunan DDL – University Registrar\nSaat menyusun skema relasional, mulai dari tabel parent yang menjadi referensi. Setelah itu buat tabel child dan pasang foreign key. Periksa kembali tipe data kolom yang saling berelasi, primary key, unique constraint, check constraint, serta aturan ON DELETE dan ON UPDATE.\n-- Parent table: daftar mata kuliah\nCREATE TABLE tb_courses (\n    course_id INT AUTO_INCREMENT,\n    course_code VARCHAR(15) NOT NULL,\n    course_name VARCHAR(150) NOT NULL,\n    credits TINYINT NOT NULL DEFAULT 3,\n    CONSTRAINT pk_courses PRIMARY KEY (course_id),\n    CONSTRAINT uq_course_code UNIQUE (course_code),\n    CONSTRAINT chk_course_credits CHECK (credits BETWEEN 1 AND 6)\n) ENGINE=InnoDB\n  DEFAULT CHARSET=utf8mb4\n  COLLATE=utf8mb4_unicode_ci;\n \n-- Child table: jadwal kelas\nCREATE TABLE tb_class_schedules (\n    schedule_id BIGINT AUTO_INCREMENT,\n    course_id INT NOT NULL,\n    room_number VARCHAR(20) NOT NULL,\n    day_of_week ENUM(\n        'Monday', 'Tuesday', 'Wednesday',\n        'Thursday', 'Friday', 'Saturday'\n    ) NOT NULL,\n    start_time TIME NOT NULL,\n    CONSTRAINT pk_schedules PRIMARY KEY (schedule_id),\n    CONSTRAINT fk_schedules_course FOREIGN KEY (course_id)\n        REFERENCES tb_courses(course_id)\n        ON DELETE RESTRICT\n        ON UPDATE CASCADE\n) ENGINE=InnoDB\n  DEFAULT CHARSET=utf8mb4\n  COLLATE=utf8mb4_unicode_ci;\n\nC. Checklist Review Mandiri\n☐  Saya dapat menjelaskan fungsi storage engine dan membedakan peran InnoDB dengan MyISAM.\n☐  Saya memahami fungsi port koneksi dan penyebab konflik port.\n☐  Saya dapat membedakan CLI dan GUI berdasarkan kebutuhan pekerjaan DBA.\n☐  Saya dapat memilih tipe data berdasarkan rentang nilai dan kebutuhan presisi.\n☐  Saya dapat menjelaskan perbedaan CREATE, ALTER, DROP, TRUNCATE, dan DELETE.\n☐  Saya memahami hubungan primary key, foreign key, parent table, dan child table.\n☐  Saya dapat menyusun DDL sederhana yang memuat PRIMARY KEY, UNIQUE, CHECK, dan FOREIGN KEY.\nSumber Pembahasan\nIDD Materi 1.pdf – bagian 1.9 Chapter 1 Learning Evaluation, halaman 11–12.\nIDD Materi 2.pdf – bagian 2.6 Chapter 2 Learning Evaluation, halaman 13–15.\nPembahasan pilihan ganda sengaja tidak menampilkan huruf maupun teks opsi yang benar.",
      },
    ],
  },
];

export const quizSets: QuizSet[] = [
  {
    id: 'quiz-idd-core',
    subjectId: 'idd',
    chapterId: 'idd-1',
    title: 'IDD Simulasi — Bagian 1 (Soal 1–15)',
    mcqs: [
      {
        id: 'idd-a-1',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah aplikasi membutuhkan penyimpanan data relasional dengan tabel yang saling terhubung melalui primary key dan foreign key. Pernyataan yang paling tepat mengenai MySQL adalah ...",
        options: [
          "MySQL merupakan sistem operasi yang menyediakan layanan penyimpanan file.",
          "MySQL merupakan RDBMS yang mengelola data dalam tabel relasional dan mendukung relasi antartabel.",
          "MySQL hanya dapat digunakan untuk menyimpan data berbentuk dokumen JSON tanpa struktur tabel.",
          "MySQL merupakan antarmuka grafis untuk menggantikan SQL."
        ],
        correctIndex: 1,
        explanation: "MySQL adalah Relational Database Management System (RDBMS). Data diorganisasikan dalam tabel yang dapat dihubungkan melalui primary key dan foreign key.",
      },
      {
        id: 'idd-a-2',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Dalam arsitektur MySQL Server, komponen yang bertugas mengevaluasi jalur eksekusi dan memilih rencana query adalah ...",
        options: [
          "Connection Layer",
          "SQL Parser",
          "Query Optimizer",
          "Pluggable Storage Engine"
        ],
        correctIndex: 2,
        explanation: "Query Optimizer berada pada SQL Layer dan mengevaluasi alternatif jalur eksekusi untuk menghasilkan execution plan.",
      },
      {
        id: 'idd-a-3',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah komputer menjalankan MySQL dari Laragon, tetapi koneksi gagal karena port 3306 sudah digunakan instalasi MySQL lain. Tindakan awal yang paling tepat adalah ...",
        options: [
          "Menghapus seluruh database pada Laragon",
          "Memeriksa proses yang menggunakan port 3306 dan mengatur port/service agar tidak konflik",
          "Mengganti semua tabel menjadi MyISAM",
          "Menjalankan SELECT tanpa koneksi ke server"
        ],
        correctIndex: 1,
        explanation: "MySQL secara default menggunakan TCP port 3306. Port conflict dapat menyebabkan server gagal melakukan bind, sehingga proses dan konfigurasi port perlu diperiksa.",
      },
      {
        id: 'idd-a-4',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Seorang administrator ingin menjalankan perintah SQL berulang pada server Linux tanpa antarmuka grafis. Antarmuka yang paling sesuai adalah ...",
        options: [
          "HeidiSQL Data Grid",
          "MySQL Command Line Interface (CLI)",
          "Database Tree View",
          "Laragon Virtual Host"
        ],
        correctIndex: 1,
        explanation: "CLI merupakan antarmuka berbasis teks yang dapat digunakan pada server headless dan mendukung otomasi melalui perintah.",
      },
      {
        id: 'idd-a-5',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Tim pengembang ingin menyimpan karakter multibahasa dan emoji pada kolom teks MySQL. Pilihan character set yang direkomendasikan pada materi adalah ...",
        options: [
          "ascii",
          "latin1",
          "utf8mb3",
          "utf8mb4"
        ],
        correctIndex: 3,
        explanation: "utf8mb4 mendukung rentang UTF-8 penuh hingga empat byte, termasuk karakter internasional dan emoji.",
      },
      {
        id: 'idd-a-6',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah database akademik akan dibuat agar aman dijalankan berulang kali oleh script deployment. Perintah yang paling tepat adalah ...",
        options: [
          "CREATE DATABASE db_akademik;",
          "CREATE DATABASE IF NOT EXISTS db_akademik;",
          "ALTER TABLE db_akademik;",
          "SHOW DATABASE db_akademik;"
        ],
        correctIndex: 1,
        explanation: "CREATE DATABASE IF NOT EXISTS mencegah error ketika database dengan nama yang sama telah tersedia.",
      },
      {
        id: 'idd-a-7',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Kolom kode_produk harus selalu terisi dan tidak boleh memiliki nilai duplikat. Kombinasi constraint yang paling tepat adalah ...",
        options: [
          "DEFAULT dan CHECK",
          "NOT NULL dan UNIQUE",
          "AUTO_INCREMENT dan DEFAULT",
          "FOREIGN KEY dan NULL"
        ],
        correctIndex: 1,
        explanation: "NOT NULL mencegah nilai kosong/NULL, sedangkan UNIQUE memastikan nilai pada kolom tidak duplikat.",
      },
      {
        id: 'idd-a-8',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Tabel detail_pesanan menyimpan pesanan_id yang harus merujuk ke tabel pesanan. Constraint yang menjaga keterkaitan tersebut adalah ...",
        options: [
          "CHECK",
          "DEFAULT",
          "FOREIGN KEY",
          "AUTO_INCREMENT"
        ],
        correctIndex: 2,
        explanation: "Foreign key menjaga referential integrity dengan memastikan nilai pada kolom anak merujuk pada key yang valid di tabel induk.",
      },
      {
        id: 'idd-a-9',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah kolom menyimpan harga dengan dua angka di belakang koma dan nilai yang cukup besar. Tipe data yang paling tepat adalah ...",
        options: [
          "FLOAT(3)",
          "DECIMAL(12,2)",
          "DATE",
          "VARCHAR(12)"
        ],
        correctIndex: 1,
        explanation: "DECIMAL menyimpan angka desimal dengan presisi tetap, sehingga sesuai untuk nilai keuangan seperti harga.",
      },
      {
        id: 'idd-a-10',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Apa dampak penting operasi DDL seperti CREATE TABLE atau ALTER TABLE terhadap transaksi aktif pada MySQL sebagaimana dijelaskan dalam materi?",
        options: [
          "Selalu disimpan sebagai SAVEPOINT",
          "Otomatis melakukan commit terhadap transaksi yang sedang berjalan",
          "Selalu dapat dibatalkan dengan ROLLBACK",
          "Hanya mengubah data pada session tanpa memperbarui metadata"
        ],
        correctIndex: 1,
        explanation: "Materi menjelaskan bahwa operasi DDL secara otomatis melakukan commit dan memperbarui data dictionary MySQL.",
      },
      {
        id: 'idd-a-11',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Tabel tb_books memiliki kolom title, category, price, dan stock_quantity. Admin hanya membutuhkan judul dan harga buku, bukan seluruh kolom. Praktik query yang paling tepat adalah ...",
        options: [
          "SELECT * FROM tb_books;",
          "SELECT title, price FROM tb_books;",
          "SELECT title, price, category, stock_quantity FROM tb_books;",
          "SHOW COLUMNS FROM tb_books;"
        ],
        correctIndex: 1,
        explanation: "Column projection mengambil hanya kolom yang diperlukan. Materi menyarankan menghindari SELECT * pada query produksi untuk mengurangi I/O, penggunaan RAM, dan transfer data.",
      },
      {
        id: 'idd-a-12',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Admin ingin menampilkan produk dengan harga antara 50.000 dan 100.000 termasuk kedua batas nilai. Operator yang tepat adalah ...",
        options: [
          "LIKE",
          "BETWEEN",
          "IS NULL",
          "NOT IN"
        ],
        correctIndex: 1,
        explanation: "BETWEEN digunakan untuk memeriksa rentang nilai dan mencakup batas bawah serta batas atas.",
      },
      {
        id: 'idd-a-13',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah query perlu mencari pelanggan yang nomor teleponnya belum diisi. Kondisi yang benar adalah ...",
        options: [
          "phone = NULL",
          "phone <> NULL",
          "phone IS NULL",
          "phone LIKE NULL"
        ],
        correctIndex: 2,
        explanation: "NULL harus diperiksa menggunakan IS NULL atau IS NOT NULL, bukan operator kesetaraan biasa.",
      },
      {
        id: 'idd-a-14',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Tabel transaksi menyimpan banyak baris. Admin ingin menghitung jumlah transaksi yang memiliki nilai customer_id terisi. Fungsi agregat yang tepat adalah ...",
        options: [
          "COUNT(customer_id)",
          "SUM(customer_id)",
          "AVG(customer_id)",
          "MAX(customer_id)"
        ],
        correctIndex: 0,
        explanation: "COUNT(column) menghitung baris ketika nilai kolom tersebut bukan NULL. Berbeda dengan COUNT(*) yang menghitung seluruh baris.",
      },
      {
        id: 'idd-a-15',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: "Sebuah laporan hanya menampilkan kategori yang total penjualannya lebih dari Rp25.000.000 setelah proses pengelompokan. Klausa yang digunakan untuk menyaring hasil agregasi adalah ...",
        options: [
          "WHERE",
          "ORDER BY",
          "HAVING",
          "LIMIT"
        ],
        correctIndex: 2,
        explanation: "HAVING melakukan filtering terhadap kelompok setelah GROUP BY dan agregasi dijalankan.",
      }
    ],
    essays: [
      {
        id: 'idd-e1',
        subjectId: 'idd',
        chapterId: 'idd-1',
        prompt: 'Jelaskan perbedaan WHERE dan HAVING, lalu berikan contoh query GROUP BY yang memakai keduanya.',
        keyPoints: ['WHERE sebelum agregasi', 'HAVING setelah GROUP BY', 'Contoh konkret dengan agregat'],
        modelAnswer: 'WHERE menyaring baris sebelum pengelompokan; HAVING menyaring grup setelah agregasi. Contoh: SELECT category, AVG(price) FROM tb_books WHERE stock_quantity <> 0 GROUP BY category HAVING AVG(price) > 100000;',
      },
      {
        id: 'idd-e2',
        subjectId: 'idd',
        chapterId: 'idd-2',
        prompt: 'Bandingkan ON DUPLICATE KEY UPDATE dengan REPLACE INTO, termasuk risiko ON DELETE CASCADE.',
        keyPoints: ['UPSERT mempertahankan baris', 'REPLACE menghapus lalu insert', 'CASCADE dapat menghapus child'],
        modelAnswer: 'ON DUPLICATE KEY UPDATE memperbarui baris yang konflik tanpa menghapus PK. REPLACE menghapus baris lama lalu insert baru, sehingga ON DELETE CASCADE pada child dapat ikut terhapus.',
      },
    ],
  },
  {
    id: 'quiz-idd-adv',
    subjectId: 'idd',
    chapterId: 'idd-3',
    title: 'IDD Simulasi — Bagian 2 (Soal 16–30)',
    mcqs: [
      {
        id: 'idd-b-1',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Tabel customers berisi seluruh pelanggan dan tabel orders berisi pesanan. Laporan harus menampilkan semua pelanggan termasuk pelanggan yang belum pernah memesan. Jenis join yang paling tepat adalah ...",
        options: [
          "INNER JOIN",
          "LEFT JOIN",
          "CROSS JOIN",
          "SELF JOIN"
        ],
        correctIndex: 1,
        explanation: "LEFT JOIN mempertahankan seluruh baris dari tabel kiri. Kolom tabel kanan akan bernilai NULL jika tidak ada pasangan.",
      },
      {
        id: 'idd-b-2',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Dua tabel masing-masing memiliki 4 dan 6 baris. Jika dilakukan CROSS JOIN tanpa kondisi tambahan, berapa baris hasil Cartesian Product?",
        options: [
          "10",
          "12",
          "24",
          "46"
        ],
        correctIndex: 2,
        explanation: "Cartesian Product menghasilkan m × n kombinasi. Dengan 4 dan 6 baris, hasilnya 24 baris.",
      },
      {
        id: 'idd-b-3',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Tabel employees memiliki kolom manager_id yang merujuk kembali ke employee_id pada tabel yang sama. Teknik join yang sesuai untuk menampilkan nama pegawai dan nama manajernya adalah ...",
        options: [
          "CROSS JOIN",
          "SELF JOIN",
          "UNION",
          "RIGHT JOIN tanpa kondisi"
        ],
        correctIndex: 1,
        explanation: "Self join menggabungkan sebuah tabel dengan dirinya sendiri menggunakan alias berbeda, cocok untuk struktur hierarki seperti pegawai dan manajer.",
      },
      {
        id: 'idd-b-4',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Sebuah query perlu memilih pelanggan yang pernah memiliki setidaknya satu pesanan, tanpa perlu mengambil detail pesanan. Predikat subquery yang secara langsung menguji keberadaan baris adalah ...",
        options: [
          "EXISTS",
          "BETWEEN",
          "ROLLUP",
          "DISTINCT"
        ],
        correctIndex: 0,
        explanation: "EXISTS menguji apakah subquery menghasilkan setidaknya satu baris dan tepat untuk conditional existence check.",
      },
      {
        id: 'idd-b-5',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Dua query menghasilkan daftar kode pelanggan dari sumber berbeda. Hasil perlu digabungkan dan duplikasi dihilangkan. Operator yang tepat adalah ...",
        options: [
          "UNION ALL",
          "UNION",
          "CROSS JOIN",
          "INTERSECT ALL"
        ],
        correctIndex: 1,
        explanation: "UNION menggabungkan result set yang kompatibel dan menghilangkan duplikasi. UNION ALL mempertahankan duplikasi.",
      },
      {
        id: 'idd-b-6',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Sistem menerima 500 baris data inventori dalam satu batch. Pendekatan INSERT yang dapat mengurangi overhead dibanding menjalankan 500 perintah terpisah adalah ...",
        options: [
          "Menjalankan multi-row INSERT",
          "Menggunakan DROP TABLE",
          "Menggunakan SELECT DISTINCT",
          "Menjalankan satu INSERT per koneksi baru"
        ],
        correctIndex: 0,
        explanation: "Multi-row INSERT memasukkan banyak baris dalam satu statement sehingga mengurangi overhead transaksi dan jaringan.",
      },
      {
        id: 'idd-b-7',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Sebuah proses sinkronisasi stok harus memperbarui jumlah stok jika SKU sudah ada, atau memasukkan baris baru jika SKU belum ada. Pola MySQL yang sesuai adalah ...",
        options: [
          "REPLACE DATABASE",
          "ON DUPLICATE KEY UPDATE",
          "TRUNCATE ON UPDATE",
          "ALTER TABLE IF EXISTS"
        ],
        correctIndex: 1,
        explanation: "ON DUPLICATE KEY UPDATE menangani konflik unique/primary key dengan memperbarui baris yang sudah ada tanpa menghapus lalu membuat ulang baris.",
      },
      {
        id: 'idd-b-8',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Tabel products memiliki parent row yang dirujuk order_items dengan ON DELETE CASCADE. Apa risiko menggunakan REPLACE INTO pada SKU yang sudah ada?",
        options: [
          "Hanya mengganti nama kolom produk",
          "Menghapus baris lama terlebih dahulu sehingga dapat memicu cascade pada baris anak, lalu memasukkan baris baru",
          "Selalu mengabaikan duplicate key",
          "Mengubah foreign key menjadi nullable"
        ],
        correctIndex: 1,
        explanation: "REPLACE INTO secara semantik menghapus baris yang konflik kemudian memasukkan baris baru. Penghapusan dapat memicu aksi foreign key ON DELETE CASCADE.",
      },
      {
        id: 'idd-b-9',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Sebuah transaksi transfer dana sudah mengurangi saldo rekening A, tetapi proses penambahan saldo rekening B gagal. Agar perubahan pertama tidak tertinggal, perintah yang tepat adalah ...",
        options: [
          "COMMIT",
          "ROLLBACK",
          "SAVEPOINT tanpa rollback",
          "ANALYZE TABLE"
        ],
        correctIndex: 1,
        explanation: "ROLLBACK membatalkan perubahan dalam transaksi yang belum di-commit sehingga proses bersifat all-or-nothing.",
      },
      {
        id: 'idd-b-10',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Dua transaksi berjalan pada InnoDB dengan isolation level REPEATABLE READ. Transaksi A membaca saldo 1.000. Transaksi B mengubah saldo menjadi 1.500 dan commit. Ketika transaksi A membaca ulang baris yang sama dalam transaksi yang sama, hasil yang diharapkan menurut materi adalah ...",
        options: [
          "1.500 karena semua commit langsung terlihat",
          "1.000 karena consistent read menggunakan snapshot MVCC",
          "NULL karena baris otomatis terkunci permanen",
          "2.500 karena nilai dijumlahkan"
        ],
        correctIndex: 1,
        explanation: "Pada InnoDB REPEATABLE READ, consistent read menggunakan snapshot sehingga pembacaan berulang dalam transaksi yang sama melihat versi yang konsisten.",
      },
      {
        id: 'idd-b-11',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Sebuah query laporan memerlukan analisis rencana eksekusi, termasuk estimasi dan operasi aktual yang terjadi. Perintah yang paling informatif untuk analisis aktual adalah ...",
        options: [
          "DESCRIBE",
          "EXPLAIN ANALYZE",
          "SHOW DATABASES",
          "CHECK TABLE"
        ],
        correctIndex: 1,
        explanation: "EXPLAIN ANALYZE menjalankan query dan menampilkan informasi rencana beserta timing/row aktual, berbeda dari EXPLAIN yang terutama menampilkan estimasi.",
      },
      {
        id: 'idd-b-12',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Index komposit dibuat pada kolom (status, created_at, customer_id). Query hanya memfilter customer_id tanpa menyertakan status atau created_at. Berdasarkan Leftmost Prefix Rule, kesimpulan yang tepat adalah ...",
        options: [
          "Indeks pasti digunakan karena customer_id bagian dari indeks",
          "Indeks tidak dapat dimanfaatkan sebagai prefix berurutan dari kolom paling kiri",
          "MySQL otomatis membalik urutan indeks",
          "Indeks komposit hanya dapat digunakan untuk ORDER BY"
        ],
        correctIndex: 1,
        explanation: "Composite index (A,B,C) secara efektif mendukung prefix A, (A,B), atau (A,B,C). Mengakses C saja melewati kolom paling kiri.",
      },
      {
        id: 'idd-b-13',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Setelah statistik distribusi data berubah besar, administrator ingin memperbarui statistik kardinalitas yang digunakan optimizer. Perintah yang paling sesuai adalah ...",
        options: [
          "ANALYZE TABLE",
          "DROP USER",
          "TRUNCATE TABLE",
          "REVOKE ALL"
        ],
        correctIndex: 0,
        explanation: "ANALYZE TABLE memperbarui statistik key distribution/cardinality yang digunakan optimizer dalam memilih execution plan.",
      },
      {
        id: 'idd-b-14',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Akun auditor hanya perlu membaca kolom product_name dan price, tetapi tidak boleh melihat cost_price. Prinsip keamanan yang paling tepat adalah ...",
        options: [
          "GRANT ALL PRIVILEGES pada seluruh database",
          "Memberikan SELECT pada kolom yang diperlukan saja",
          "Menggunakan akun root untuk semua auditor",
          "Menghapus kolom cost_price setiap kali auditor login"
        ],
        correctIndex: 1,
        explanation: "Column-level privilege dan Principle of Least Privilege memberikan hanya hak minimum yang dibutuhkan, misalnya SELECT pada kolom tertentu.",
      },
      {
        id: 'idd-b-15',
        subjectId: 'idd',
        chapterId: 'idd-3',
        question: "Administrator membuat akun aplikasi yang hanya perlu membaca data dari satu tabel. Perintah untuk memberikan hak akses tersebut adalah ...",
        options: [
          "GRANT SELECT ON db_store.products TO 'app_user'@'localhost';",
          "GRANT ALL ON *.* TO 'app_user'@'%';",
          "REVOKE SELECT ON db_store.products FROM 'app_user'@'localhost';",
          "CREATE USER SELECT ON products;"
        ],
        correctIndex: 0,
        explanation: "GRANT SELECT pada objek yang spesifik memberikan hak baca tanpa memberi privilege modifikasi atau administrasi yang tidak diperlukan.",
      }
    ],
    essays: [
      {
        id: 'idd-e3',
        subjectId: 'idd',
        chapterId: 'idd-3',
        prompt: 'Jelaskan Leftmost Prefix Rule pada composite index (status, created_at, customer_id) dan dampaknya jika query hanya memfilter customer_id.',
        keyPoints: ['Prefix dari kiri', '(A,B,C) tidak untuk C saja', 'Implikasi desain indeks'],
        modelAnswer: 'Composite index hanya optimal untuk prefix berurutan dari kolom paling kiri. Filter customer_id saja tidak memakai indeks (status, created_at, customer_id) sebagai leftmost prefix, sehingga perlu indeks yang diawali customer_id atau susunan ulang sesuai pola query.',
      },
    ],
  },
  {
    id: 'quiz-rdd-1',
    subjectId: 'rdd',
    chapterId: 'rdd-1',
    title: 'RDD Simulasi — Materi 1–2 (20 soal)',
    mcqs: [
      {
        id: 'rdd-q-1',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Manakah pernyataan yang paling tepat membedakan data dan informasi?",
        options: [
          "Data adalah hasil analisis, sedangkan informasi adalah fakta mentah.",
          "Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.",
          "Data dan informasi selalu memiliki arti yang sama.",
          "Informasi hanya dapat berbentuk angka, sedangkan data hanya berbentuk teks."
        ],
        correctIndex: 1,
        explanation: "Materi mendefinisikan data sebagai fakta mentah tentang objek atau entitas. Informasi merupakan hasil analisis dan sintesis data sehingga mempunyai makna untuk digunakan, misalnya dalam pengambilan keputusan.",
      },
      {
        id: 'rdd-q-2',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Dua pengguna mengubah data yang sama pada waktu hampir bersamaan. DBMS menyediakan mekanisme untuk mengelola akses bersamaan dan mencegah konflik perubahan. Fitur yang dimaksud adalah ...",
        options: [
          "Data abstraction",
          "Concurrency control",
          "Data modeling",
          "Data dictionary"
        ],
        correctIndex: 1,
        explanation: "DBMS mengelola concurrent data access dan memonitor pembaruan agar konflik tidak terjadi. Mekanisme ini dikenal sebagai concurrency control. Pengelolaan transaksi juga memastikan perubahan dilakukan lengkap atau dibatalkan ketika transaksi gagal.",
      },
      {
        id: 'rdd-q-3',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Dalam komponen DBMS, informasi tentang struktur tabel, tipe data, aturan, dan relasi disebut ...",
        options: [
          "Operational data",
          "Metadata",
          "Hardware",
          "End-user data"
        ],
        correctIndex: 1,
        explanation: "Komponen data pada DBMS mencakup data operasional dan metadata. Metadata berarti data tentang data, seperti struktur tabel, aturan, dan relasi.",
      },
      {
        id: 'rdd-q-4',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Perhatikan tiga gambaran berikut: (1) file dan indeks penyimpanan; (2) struktur logis berupa tabel dan relasinya; (3) tampilan data yang digunakan kelompok pengguna tertentu. Urutan level abstraksi yang benar adalah ...",
        options: [
          "External - Logical - Physical",
          "Logical - Physical - External",
          "Physical - Logical - External",
          "Physical - External - Logical"
        ],
        correctIndex: 2,
        explanation: "Physical layer menjelaskan file dan indeks penyimpanan. Logical layer menjelaskan struktur konseptual/logis database. External layer berisi view atau subschema yang menjadi sudut pandang pengguna dan aplikasi.",
      },
      {
        id: 'rdd-q-5',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Pernyataan yang tepat mengenai DDL dan DML menurut materi adalah ...",
        options: [
          "DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.",
          "DDL digunakan untuk menghapus data, sedangkan DML digunakan untuk membuat hardware.",
          "DDL dan DML hanya digunakan untuk mengatur hak akses pengguna.",
          "DDL digunakan untuk membuat laporan, sedangkan DML digunakan untuk mengatur jaringan."
        ],
        correctIndex: 0,
        explanation: "Materi menyatakan skema didefinisikan menggunakan Data Definition Language (DDL), sementara data dimodifikasi menggunakan Data Manipulation Language (DML). Contoh umum DDL adalah CREATE/ALTER; DML meliputi INSERT/UPDATE/DELETE.",
      },
      {
        id: 'rdd-q-6',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Urutan enam tahap Database Development Life Cycle (DDLC) yang sesuai materi adalah ...",
        options: [
          "Feasibility Study - Preliminary Planning - Conceptual Design - Requirement Definition - Implementation - Maintenance",
          "Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance",
          "Requirement Definition - Preliminary Planning - Implementation - Feasibility Study - Conceptual Design - Evaluation",
          "Preliminary Planning - Requirement Definition - Feasibility Study - Implementation - Conceptual Design - Evaluation"
        ],
        correctIndex: 1,
        explanation: "Enam tahap DDLC dalam materi adalah Preliminary Planning, Feasibility Study, Requirement Definition, Conceptual Design, Implementation, serta Database Evaluation and Maintenance. Urutan ini penting karena setiap tahap menghasilkan dasar bagi tahap berikutnya.",
      },
      {
        id: 'rdd-q-7',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Organisasi sedang menghitung estimasi biaya sistem database, manfaat yang diperoleh, dan jangka waktu Return on Investment (ROI). Aspek feasibility yang sedang dianalisis adalah ...",
        options: [
          "Technological feasibility",
          "Operational feasibility",
          "Economic feasibility",
          "Physical feasibility"
        ],
        correctIndex: 2,
        explanation: "Economic feasibility menganalisis biaya dan manfaat serta estimasi ROI. Technological feasibility menilai ketersediaan hardware/software dan kebutuhan pelatihan teknologi; operational feasibility menilai personel, keahlian, dan kesiapan operasional.",
      },
      {
        id: 'rdd-q-8',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Pada tahap Requirement Definition, informasi kebutuhan pengguna dapat dikumpulkan melalui ...",
        options: [
          "Hanya pengujian performa server",
          "Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada",
          "Pembuatan indeks dan trigger sebelum kebutuhan diketahui",
          "Penghapusan seluruh file lama tanpa analisis"
        ],
        correctIndex: 1,
        explanation: "Materi menyebutkan wawancara karyawan, kuesioner, dan analisis laporan/formulir sebagai sumber untuk memperoleh kebutuhan informasi. Tahap ini juga menetapkan ruang lingkup, kebutuhan hardware/software, jumlah pengguna, dan volume transaksi.",
      },
      {
        id: 'rdd-q-9',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Dalam tahap implementasi, data dictionary paling tepat dijelaskan sebagai ...",
        options: [
          "Kumpulan data transaksi harian yang tidak memiliki struktur",
          "Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses",
          "Diagram yang hanya menggambarkan hubungan antarpengguna",
          "Aplikasi untuk menggantikan seluruh DBMS"
        ],
        correctIndex: 1,
        explanation: "Data dictionary merupakan repositori terpusat definisi struktur database. Materi juga menyebut informasi keamanan, otorisasi akses, dan standar data sehingga berfungsi sebagai pusat kendali definisi database.",
      },
      {
        id: 'rdd-q-10',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Sebuah proyek database gagal digunakan karena calon pengguna utama tidak dilibatkan, data yang dikumpulkan tidak sesuai kebutuhan, dan operator tidak mendapat pelatihan. Kesimpulan yang paling sesuai materi adalah ...",
        options: [
          "Masalah tersebut merupakan dampak dari perencanaan dan desain database yang buruk.",
          "Masalah tersebut menunjukkan database telah mencapai BCNF.",
          "Masalah tersebut hanya disebabkan oleh operasi JOIN.",
          "Masalah tersebut membuktikan bahwa semua database harus menggunakan model hierarkis."
        ],
        correctIndex: 0,
        explanation: "Materi menyoroti beberapa penyebab kegagalan: pengguna utama tidak dilibatkan, jumlah informasi terlalu banyak/sedikit, sistem sulit beradaptasi, pengujian tidak memadai, kurang pelatihan, hilangnya kesinambungan perencanaan, dan kurang komitmen sumber daya.",
      },
      {
        id: 'rdd-q-11',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Pernyataan yang benar mengenai tokoh dan tahun perkembangan model database dalam materi adalah ...",
        options: [
          "Edgar F. Codd memperkenalkan model relasional pada 1970; Peter Chen memperkenalkan ER Model pada 1976; model Network/DBTG distandardisasi pada 1971.",
          "Peter Chen memperkenalkan model relasional pada 1970; Codd memperkenalkan ER Model pada 1976.",
          "Model Hierarchical diperkenalkan oleh Peter Chen pada 1976.",
          "Model Network/DBTG distandardisasi pada 1980 oleh Edgar F. Codd."
        ],
        correctIndex: 0,
        explanation: "Materi menyebut Codd menerbitkan model relasional pada 1970, model Network/DBTG distandardisasi pada 1971, dan Peter Chen memperkenalkan ER Model pada 1976.",
      },
      {
        id: 'rdd-q-12',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Perbedaan utama antara Hierarchical Data Model dan Network Data Model adalah ...",
        options: [
          "Pada hierarchical, satu child dapat memiliki banyak parent; pada network, child hanya satu parent.",
          "Pada hierarchical, setiap child hanya memiliki satu parent; pada network, satu child dapat memiliki lebih dari satu parent.",
          "Hierarchical menggunakan tabel, sedangkan network hanya menggunakan file gambar.",
          "Keduanya tidak mengenal hubungan parent-child."
        ],
        correctIndex: 1,
        explanation: "Hierarchical berbentuk pohon dan setiap child hanya memiliki satu parent. Network (DBTG/CODASYL) memungkinkan sebuah child memiliki lebih dari satu parent, sehingga mampu merepresentasikan relasi yang lebih fleksibel termasuk N:M.",
      },
      {
        id: 'rdd-q-13',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Dalam ERD perkuliahan, COURSE_OFFERING hanya dapat ada jika COURSE induknya sudah ada. COURSE_OFFERING termasuk ...",
        options: [
          "Regular entity",
          "Weak/dependent entity",
          "Supertype",
          "Alternate key"
        ],
        correctIndex: 1,
        explanation: "Weak entity adalah entitas yang keberadaannya bergantung pada entitas lain. Contoh dari materi adalah COURSE_OFFERING yang bergantung pada COURSE.",
      },
      {
        id: 'rdd-q-14',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Dalam ERD, entitas DOSEN memiliki relationship MEMBIMBING dengan entitas DOSEN itu sendiri. Pola ini disebut ...",
        options: [
          "Recursive relationship",
          "Weak relationship",
          "Union relationship",
          "Composite relationship"
        ],
        correctIndex: 0,
        explanation: "Recursive relationship terjadi ketika suatu entitas berhubungan dengan dirinya sendiri. Materi memberi contoh entitas Faculty yang memiliki hubungan Seminar dengan Faculty itu sendiri.",
      },
      {
        id: 'rdd-q-15',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Sebuah sistem akademik memiliki aturan: satu mahasiswa dapat mengambil banyak mata kuliah, dan satu mata kuliah dapat diambil banyak mahasiswa. Kardinalitas hubungan tersebut adalah ...",
        options: [
          "One-to-One (1:1)",
          "One-to-Many (1:M)",
          "Many-to-Many (M:N)",
          "Many-to-One (M:1) saja"
        ],
        correctIndex: 2,
        explanation: "Kedua sisi sama-sama dapat berhubungan dengan banyak instance: mahasiswa mengambil banyak mata kuliah dan satu mata kuliah diambil banyak mahasiswa. Karena itu kardinalitasnya M:N.",
      },
      {
        id: 'rdd-q-16',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Sebuah tabel memiliki 7 baris data dan 5 kolom. Dalam istilah relational model, cardinality dan degree tabel tersebut adalah ...",
        options: [
          "Cardinality 5 dan degree 7",
          "Cardinality 7 dan degree 5",
          "Cardinality 12 dan degree 35",
          "Cardinality 7 dan degree 7"
        ],
        correctIndex: 1,
        explanation: "Cardinality adalah jumlah tuple/baris dalam relasi, sedangkan degree adalah jumlah atribut/kolom. Jadi tabel tersebut memiliki cardinality 7 dan degree 5.",
      },
      {
        id: 'rdd-q-17',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Pernyataan yang paling tepat mengenai Primary Key (PK) dan Foreign Key (FK) adalah ...",
        options: [
          "PK boleh berisi nilai duplikat selama tipe datanya sama; FK harus selalu unik.",
          "PK mengidentifikasi baris secara unik; FK pada suatu tabel merujuk pada key di tabel lain untuk membangun relasi.",
          "PK dan FK hanya digunakan pada tabel yang tidak memiliki relasi.",
          "FK selalu menjadi satu-satunya PK pada setiap tabel."
        ],
        correctIndex: 1,
        explanation: "Primary Key berfungsi sebagai pengenal unik dalam tabel dan nilainya tidak boleh duplikat. Foreign Key menyimpan nilai yang merujuk pada Primary Key tabel lain sehingga hubungan antartabel dapat dibangun.",
      },
      {
        id: 'rdd-q-18',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Entitas DEPARTMENT memiliki banyak EMPLOYEE, sedangkan setiap EMPLOYEE hanya berada pada satu DEPARTMENT. Saat ERD dipetakan ke tabel relasional, FK yang benar ditempatkan pada ...",
        options: [
          "Tabel DEPARTMENT, dengan Employee_ID sebagai FK",
          "Tabel EMPLOYEE, dengan Department_ID sebagai FK yang merujuk ke DEPARTMENT",
          "Kedua tabel harus digabung menjadi satu tabel",
          "Tabel ketiga selalu wajib dibuat untuk relasi 1:M"
        ],
        correctIndex: 1,
        explanation: "Untuk relasi 1:M, PK dari sisi One ditempatkan sebagai FK pada tabel sisi Many. Satu department memiliki banyak employee, sehingga Department_ID berada di tabel EMPLOYEE.",
      },
      {
        id: 'rdd-q-19',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Hubungan STUDENT dan COURSE bersifat M:N. Desain relasional yang tepat untuk mengubah hubungan tersebut adalah ...",
        options: [
          "Menaruh banyak Course_ID dalam satu kolom di tabel STUDENT",
          "Menaruh Student_ID sebagai satu-satunya FK di tabel COURSE",
          "Membuat junction table yang memuat Student_ID dan Course_ID sebagai FK, biasanya digabung menjadi composite PK",
          "Menghapus salah satu entitas karena hubungan M:N tidak dapat disimpan"
        ],
        correctIndex: 2,
        explanation: "Relasi M:N tidak dapat diwakili dengan satu FK pada salah satu tabel tanpa menyimpan banyak nilai dalam satu kolom. Solusinya adalah junction/associative table yang memuat kedua PK asal sebagai FK; kombinasi keduanya lazim menjadi composite primary key.",
      },
      {
        id: 'rdd-q-20',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: "Pada hubungan M:N CUSTOMER dan PROMO, terdapat atribut Participation_Date yang menjelaskan kapan customer mengikuti promo tertentu. Atribut tersebut paling tepat ditempatkan pada ...",
        options: [
          "Tabel CUSTOMER, karena tanggal selalu menjadi atribut customer",
          "Tabel PROMO, karena tanggal selalu menjadi atribut promo",
          "Junction table CUSTOMER_PROMO, karena tanggal melekat pada pasangan customer-promo",
          "Tabel baru terpisah tanpa foreign key"
        ],
        correctIndex: 2,
        explanation: "Participation_Date menjelaskan kejadian hubungan antara satu customer dan satu promo, bukan karakteristik customer atau promo secara mandiri. Karena itu atribut hubungan disimpan pada junction table yang merepresentasikan pasangan tersebut.",
      }
    ],
    essays: [
      {
        id: 'rdd-e1',
        subjectId: 'rdd',
        chapterId: 'rdd-3',
        prompt: 'Jelaskan tujuan normalisasi dan bedakan partial dependency vs transitive dependency dengan contoh singkat.',
        keyPoints: ['Kurangi anomaly/redundansi', 'Partial: bagian PK komposit', 'Transitive: non-key ke non-key'],
        modelAnswer: 'Normalisasi menyusun relasi agar mengurangi redundansi dan anomaly. Partial dependency: atribut non-key bergantung hanya pada sebagian PK komposit (langgar 2NF). Transitive: non-key bergantung pada non-key lain (langgar 3NF).',
      },
    ],
  },
  {
    id: 'quiz-se-1',
    subjectId: 'se',
    chapterId: 'se-1',
    title: 'Kuis RPL Materi 1 (Pengantar)',
    mcqs: [
      {
        id: 'se-m1-1',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Menurut modul, Rekayasa Perangkat Lunak (RPL) paling tepat dipahami sebagai ...",
        options: [
          "kegiatan menulis kode program saja",
          "disiplin yang mencakup seluruh aspek produksi software dari kebutuhan hingga pemeliharaan",
          "kegiatan memasang perangkat keras komputer",
          "proses menguji software setelah seluruh proyek selesai"
        ],
        correctIndex: 1,
        explanation: "Modul menjelaskan bahwa RPL mencakup analisis kebutuhan, spesifikasi, desain, coding, testing, pemeliharaan, serta aspek produksi seperti manajemen proyek, biaya, jadwal, personel, dan kualitas. (Bab 1, hlm. 6–7)",
      },
      {
        id: 'se-m1-2',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Tujuan utama perangkat lunak menurut Bab 1 adalah ...",
        options: [
          "mengubah perangkat keras menjadi lebih cepat",
          "mentransformasi informasi: menghasilkan, mengatur, memperoleh, mengubah, menampilkan, dan mentransmisikannya",
          "menggantikan seluruh peran pengguna",
          "membatasi pertukaran data antar sistem"
        ],
        correctIndex: 1,
        explanation: "Modul menyebut software sebagai alat untuk mentransformasi informasi dan melakukan berbagai operasi terhadap informasi. (Bab 1, hlm. 2)",
      },
      {
        id: 'se-m1-3',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Salah satu akar krisis perangkat lunak pada 1960-an hingga 1980-an menurut modul adalah ...",
        options: [
          "hardware tidak pernah mengalami perkembangan",
          "ketiadaan standar dan proses pengembangan yang memadai sementara software makin kompleks",
          "semua software dikembangkan menggunakan prototyping",
          "pengguna tidak membutuhkan software berkualitas"
        ],
        correctIndex: 1,
        explanation: "Modul mengaitkan krisis dengan tidak adanya standar, pertumbuhan kompleksitas dan kebutuhan, desain yang kurang, serta keterbatasan sumber daya. (Bab 1, hlm. 3–4)",
      },
      {
        id: 'se-m1-4',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Apa gagasan utama artikel *No Silver Bullet* yang ditulis Fred Brooks pada 1987?",
        options: [
          "satu bahasa pemrograman dapat menyelesaikan semua masalah software",
          "tidak ada satu teknologi atau praktik yang menjamin peningkatan produktivitas pengembangan 10 kali dalam 10 tahun",
          "pengujian tidak lagi diperlukan pada software modern",
          "software hanya dapat dibangun secara formal"
        ],
        correctIndex: 1,
        explanation: "Modul menyatakan bahwa Brooks berpendapat tidak ada satu teknologi atau praktik yang sanggup meningkatkan produktivitas 10 kali lipat dalam 10 tahun. (Bab 1, hlm. 5)",
      },
      {
        id: 'se-m1-5',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Ciri yang sesuai dengan Era Stabil dalam sejarah software pada modul adalah ...",
        options: [
          "software dan hardware selalu berupa satu kesatuan kabel",
          "muncul multitasking, multiuser, real-time, serta pemisahan program dan data",
          "software hanya dibuat untuk komputer pribadi",
          "software tertanam di hampir semua alat rumah tangga dan selalu dibuat seorang diri"
        ],
        correctIndex: 1,
        explanation: "Era Stabil ditandai penggunaan oleh industri/perusahaan, multitasking, multiuser, real-time, serta mulai dikenalnya pemisahan program dengan data. (Bab 1, hlm. 4)",
      },
      {
        id: 'se-m1-6',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Pembedaan yang disebutkan dalam Era Mikro adalah ...",
        options: [
          "software jaringan dan antivirus",
          "software bebas dan software komersial",
          "software sistem untuk menangani sisi internal dan software aplikasi untuk kebutuhan pengguna",
          "software yang diuji dan software yang tidak diuji"
        ],
        correctIndex: 2,
        explanation: "Modul membedakan software sistem yang menangani sisi internal dan software aplikasi yang digunakan langsung untuk kebutuhan tertentu. (Bab 1, hlm. 4)",
      },
      {
        id: 'se-m1-7',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Apa karakteristik utama Era Modern yang ditekankan modul?",
        options: [
          "software hanya ditemukan di mainframe",
          "pembuatan software menjadi pekerjaan tim lintas disiplin dan software hadir di banyak perangkat",
          "database belum dikenal",
          "setiap aplikasi harus dibuat tanpa proses atau dokumentasi"
        ],
        correctIndex: 1,
        explanation: "Modul menyebut software tersebar dari superkomputer hingga perangkat genggam dan alat elektronik, serta dikembangkan oleh banyak orang melalui beberapa tahap. (Bab 1, hlm. 4)",
      },
      {
        id: 'se-m1-8',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Menurut modul, salah satu ciri Ledakan Informasi pada 1990–1999 adalah ...",
        options: [
          "berkurangnya kebutuhan e-mail dan WWW",
          "pertumbuhan internet dan permintaan layanan e-mail serta World Wide Web",
          "hilangnya kebutuhan pengelolaan gambar",
          "software kembali dikembangkan hanya sebagai sambungan kabel"
        ],
        correctIndex: 1,
        explanation: "Modul menghubungkan periode 1990–1999 dengan pertumbuhan internet, e-mail, WWW, serta kebutuhan mengelola peta, foto, gambar, animasi, dan data. (Bab 1, hlm. 5)",
      },
      {
        id: 'se-m1-9',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Pernyataan yang paling sesuai dengan pembedaan istilah dalam modul adalah ...",
        options: [
          "program adalah instruksi untuk pengguna, sedangkan prosedur adalah kode yang dipahami komputer",
          "software dapat mencakup program atau prosedur; program berisi perintah yang dimengerti komputer, sedangkan prosedur membantu pengguna memproses informasi",
          "software hanya berarti kode sumber",
          "prosedur selalu harus ditulis dalam bahasa mesin"
        ],
        correctIndex: 1,
        explanation: "Pada definisi yang dikutip modul, software adalah seluruh perintah untuk memproses informasi, dan dapat berupa program atau prosedur; program dipahami komputer, prosedur dibutuhkan pengguna. (Bab 1, hlm. 6)",
      },
      {
        id: 'se-m1-10',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Manakah yang termasuk area pengetahuan SWEBOK yang disebutkan dalam modul?",
        options: [
          "manajemen kualitas perangkat lunak",
          "manajemen gedung perkantoran",
          "desain mekanik mesin",
          "pengelolaan inventaris fisik saja"
        ],
        correctIndex: 0,
        explanation: "SWEBOK dalam modul memuat 10 area, antara lain kebutuhan, perancangan, konstruksi, pengujian, pemeliharaan, manajemen konfigurasi, manajemen, proses, metode dan tool, serta kualitas software. (Bab 1, hlm. 7)",
      },
      {
        id: 'se-m1-11',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Manakah contoh dampak sosial RPL yang dijelaskan dalam modul?",
        options: [
          "semua komunikasi harus berlangsung tatap muka",
          "e-mail, WWW, dan jejaring sosial memungkinkan cara komunikasi baru dan lebih instan",
          "software tidak berpengaruh pada komunikasi",
          "software hanya mengubah bentuk perangkat keras"
        ],
        correctIndex: 1,
        explanation: "Modul menjelaskan bahwa e-mail dan WWW mengubah cara manusia berinteraksi dan memungkinkan komunikasi melalui jaringan sosial. (Bab 1, hlm. 7–8)",
      },
      {
        id: 'se-m1-12',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Keterbatasan deteksi antivirus berbasis *virus signature database* adalah ...",
        options: [
          "tidak dapat mendeteksi file yang sudah dikenal",
          "tidak dapat mendeteksi virus baru sebelum penanda virusnya tersedia pada basis data",
          "selalu mendeteksi seluruh perilaku berbahaya secara sempurna",
          "hanya dapat bekerja ketika komputer dimatikan"
        ],
        correctIndex: 1,
        explanation: "Menurut modul, metode signature cepat dan dapat diandalkan untuk virus yang sudah dianalisis, tetapi tidak mendeteksi virus baru sampai definisinya diperbarui. (Bab 1, hlm. 8–9)",
      },
      {
        id: 'se-m1-13',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Keuntungan dan kelemahan yang sesuai dengan deteksi perilaku antivirus adalah ...",
        options: [
          "dapat mengenali perilaku mencurigakan yang belum dikenal, tetapi dapat menimbulkan false positive",
          "hanya bekerja berdasarkan tanda tangan virus dan tidak pernah membuat alarm palsu",
          "tidak memantau perilaku aplikasi",
          "selalu memerlukan penghapusan basis data antivirus"
        ],
        correctIndex: 0,
        explanation: "Modul menyebut deteksi perilaku dapat menemukan ancaman baru, tetapi konfigurasi terlalu ketat dapat memicu alarm palsu dan konfigurasi terlalu longgar dapat melewatkan ancaman. (Bab 1, hlm. 9)",
      },
      {
        id: 'se-m1-14',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Rapid Application Development (RAD) pada modul paling tepat digambarkan sebagai model yang ...",
        options: [
          "menekankan pengembangan cepat secara incremental dan penggunaan komponen",
          "melarang penggunaan kembali komponen",
          "hanya cocok bila sistem tidak dapat dibagi menjadi modul",
          "mengharuskan seluruh kode dibuat setelah semua tahap selesai tanpa iterasi"
        ],
        correctIndex: 0,
        explanation: "Modul menjelaskan RAD sebagai adaptasi model linear sequential yang menekankan waktu pengembangan singkat, pendekatan komponen, dan penggunaan kembali komponen bila tersedia. (Bab 1, hlm. 17–18)",
      },
      {
        id: 'se-m1-15',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Salah satu masalah Waterfall yang disebut modul adalah ...",
        options: [
          "hasil dapat dilihat pengguna sejak hari pertama di semua proyek",
          "pelanggan sering kesulitan merinci kebutuhan dan baru melihat hasil pada fase akhir sehingga kesalahan besar terlambat ditemukan",
          "tidak memiliki tahapan analisis atau desain",
          "tidak pernah menggunakan pengujian"
        ],
        correctIndex: 1,
        explanation: "Modul menyebut proyek nyata jarang mengikuti urutan sepenuhnya, pelanggan sulit menjelaskan kebutuhan, dan hasil baru terlihat pada tahap akhir. (Bab 1, hlm. 16)",
      }
    ],
    essays: [
      {
        id: 'se-e1',
        subjectId: 'se',
        chapterId: 'se-1',
        prompt: 'Bandingkan Waterfall dan Prototyping menurut modul. Kapan masing-masing lebih cocok?',
        keyPoints: ['Waterfall linear dan validasi tahap', 'Prototyping untuk kebutuhan belum jelas', 'Risiko menganggap prototipe sebagai produk final'],
        modelAnswer: 'Waterfall cocok bila tahapan dapat didefinisikan jelas; keterbatasannya hasil baru terlihat di akhir. Prototyping membantu saat kebutuhan/tampilan belum jelas melalui evaluasi berulang, tetapi prototipe cepat tidak boleh disalahartikan sebagai produk final berkualitas.',
      },
    ],
  },
  {
    id: 'quiz-se-2',
    subjectId: 'se',
    chapterId: 'se-1',
    title: 'Kuis RPL Materi 2 (Model dan Proses)',
    mcqs: [
      {
        id: 'se-m2-1',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Urutan yang paling sesuai dengan gambaran dasar Waterfall di Bab 2 adalah ...",
        options: [
          "kebutuhan → spesifikasi → desain → implementasi → integrasi/pengujian → operasi dan perawatan",
          "implementasi → kebutuhan → operasi → desain → spesifikasi",
          "pengujian → kebutuhan → rilis → desain saja",
          "prototipe → rilis → kebutuhan → perawatan tanpa desain"
        ],
        correctIndex: 0,
        explanation: "Gambar 2.1 menunjukkan kebutuhan sistem, spesifikasi kebutuhan software, desain, implementasi, uji/integrasi, lalu operasi dan perawatan. (Bab 2, hlm. 26)",
      },
      {
        id: 'se-m2-2',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Karakteristik ETV pada Waterfall merujuk pada ...",
        options: [
          "Entry–Task–Validation; setiap langkah memiliki masukan/kriteria dan validasi untuk melacak kemajuan serta kesalahan",
          "Estimate–Test–Value; semua testing dilakukan setelah produk dijual",
          "Error–Time–Version; metode untuk menghapus dokumentasi",
          "Execute–Transfer–Verify; mekanisme untuk mengganti software"
        ],
        correctIndex: 0,
        explanation: "Modul menyebut paradigma entry-task-validation (ETV), dengan masukan dan kriteria pada tiap langkah serta pelacakan yang membantu mengidentifikasi kesalahan. (Bab 2, hlm. 26)",
      },
      {
        id: 'se-m2-3',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Tujuan utama High Level Design (HLD) menurut modul adalah ...",
        options: [
          "menuliskan seluruh detail kode setiap fungsi",
          "menggambarkan arsitektur, komponen, antarmuka, jaringan, dan aliran kerja/data pada tingkat tinggi",
          "menentukan nilai akhir kuis",
          "menggantikan kebutuhan pengguna"
        ],
        correctIndex: 1,
        explanation: "HLD memberi gambaran platform/sistem dan diagram arsitektur yang menunjukkan komponen, antarmuka, jaringan, serta aliran kerja atau data. (Bab 2, hlm. 28)",
      },
      {
        id: 'se-m2-4',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Manakah artefak yang lebih sesuai dengan Low Level Design (LLD)?",
        options: [
          "gambaran makro seluruh platform saja",
          "logika modul dalam pseudocode, rincian tabel database, API request/response, input-output, dan pesan error",
          "daftar marketing kampanye produk",
          "hasil akhir kepuasan seluruh pelanggan tanpa rincian teknis"
        ],
        correctIndex: 1,
        explanation: "LLD menerjemahkan HLD menjadi rancangan detail per modul, termasuk pseudocode, skema database, API, dependensi, pesan error, dan input-output. (Bab 2, hlm. 28–29)",
      },
      {
        id: 'se-m2-5',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Unit Testing pada uraian Waterfall Bab 2 ditujukan terutama untuk ...",
        options: [
          "memverifikasi modul/kode yang belum terintegrasi, termasuk logika, batas, antarmuka internal, dan jalur data",
          "menilai kepuasan pasar terhadap produk",
          "menguji gabungan semua sistem di lingkungan pelanggan saja",
          "mengganti kebutuhan pengujian sistem"
        ],
        correctIndex: 0,
        explanation: "Modul mendefinisikan Unit Test sebagai pengujian pertama terhadap modul executable dan menyebut pemeriksaan logika, batas, antarmuka internal, serta jalur data. (Bab 2, hlm. 29)",
      },
      {
        id: 'se-m2-6',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Apa fokus uji komponen menurut Bab 2?",
        options: [
          "hanya menguji warna antarmuka tanpa integrasi",
          "mengevaluasi bagian-bagian software yang telah digabungkan, termasuk antarmuka antarkomponen dan fungsi gabungan",
          "mengukur produktivitas organisasi selama lima tahun",
          "memastikan semua kebutuhan awal sudah ditulis tanpa menjalankan software"
        ],
        correctIndex: 1,
        explanation: "Uji komponen mengevaluasi gabungan bagian software yang telah diintegrasikan dan memeriksa antarmuka, fungsi, pemulihan kerusakan, serta jalur gabungan. (Bab 2, hlm. 29–30)",
      },
      {
        id: 'se-m2-7',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Tujuan khas regression testing dalam modul adalah ...",
        options: [
          "memastikan fungsi yang sudah ada tetap berjalan setelah fungsi baru ditambahkan",
          "memastikan prototipe belum pernah dilihat pengguna",
          "menggantikan semua jenis pengujian lain",
          "mengukur biaya hardware"
        ],
        correctIndex: 0,
        explanation: "Modul menyatakan uji regresi memverifikasi paket akhir dan memastikan fungsi asli tetap berjalan setelah penambahan fungsi baru. (Bab 2, hlm. 30)",
      },
      {
        id: 'se-m2-8',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Situasi yang paling sesuai untuk menggunakan Prototyping adalah ketika ...",
        options: [
          "semua kebutuhan rinci sudah pasti dan pelanggan tidak perlu memberi masukan",
          "kebutuhan awal belum diketahui secara terperinci dan pengguna perlu mengevaluasi contoh sistem",
          "risiko teknis harus diabaikan",
          "tim tidak ingin berinteraksi dengan pengguna"
        ],
        correctIndex: 1,
        explanation: "Prototyping cocok ketika kebutuhan belum dapat dirinci; contoh sistem dibangun, dievaluasi pengguna, direvisi, dan diulang sampai mendekati kebutuhan yang diharapkan. (Bab 2, hlm. 31–32)",
      },
      {
        id: 'se-m2-9',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Urutan inti proses Prototyping yang benar adalah ...",
        options: [
          "pengumpulan kebutuhan → desain cepat → prototipe → evaluasi pelanggan → revisi/ulang",
          "kode akhir → rilis → kebutuhan → evaluasi tanpa revisi",
          "pengujian statistik → sertifikasi → penghentian umpan balik",
          "integrasi semua komponen → desain cepat → kebutuhan terakhir"
        ],
        correctIndex: 0,
        explanation: "Modul menggambarkan pengumpulan dan analisis kebutuhan, perancangan cepat, pembuatan prototipe, evaluasi pelanggan, perubahan, dan pengulangan bila belum puas. (Bab 2, hlm. 32)",
      },
      {
        id: 'se-m2-10',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Risiko Prototyping yang disebutkan dalam modul adalah ...",
        options: [
          "prototipe dapat mengabaikan efisiensi, kualitas, kemudahan pemeliharaan, atau lingkungan produksi sebenarnya",
          "pelanggan tidak dapat memberi masukan terhadap prototipe",
          "prototipe selalu memerlukan waktu lebih lama dari semua metode",
          "prototyping meniadakan seluruh kemungkinan perubahan"
        ],
        correctIndex: 0,
        explanation: "Modul memperingatkan bahwa prototipe cepat dapat mengabaikan kualitas, efisiensi, maintainability, dan kecocokan lingkungan sebenarnya; kompromi teknologi juga mungkin terjadi. (Bab 2, hlm. 33)",
      },
      {
        id: 'se-m2-11',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Ciri pembeda utama model Spiral dibanding model yang berpusat pada urutan dokumen adalah ...",
        options: [
          "analisis risiko menjadi karakteristik utama dan dilakukan berulang pada tiap putaran",
          "tidak melibatkan prototipe",
          "tidak mengizinkan penyesuaian rencana",
          "semua tahapan hanya dilakukan sekali tanpa evaluasi"
        ],
        correctIndex: 0,
        explanation: "Model Spiral memadukan prototyping dan proses sistematis, dengan analisis risiko dan pendekatan yang dikendalikan risiko sebagai karakteristik penting. (Bab 2, hlm. 34–35)",
      },
      {
        id: 'se-m2-12',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Iterative Development Process (IDP) dalam modul menggunakan ...",
        options: [
          "satu kali pengembangan tanpa revisi",
          "serangkaian iterasi yang merevisi kebutuhan/desain berdasarkan umpan balik dan pembelajaran",
          "hanya pengujian setelah sistem diserahkan",
          "pengembangan tanpa integrasi dengan hasil iterasi sebelumnya"
        ],
        correctIndex: 1,
        explanation: "IDP melakukan analisis, perancangan, dan kebutuhan yang dimodifikasi secara terus-menerus melalui serangkaian iterasi dan feedback pengguna. (Bab 2, hlm. 36–37)",
      },
      {
        id: 'se-m2-13',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Menurut modul, pendekatan berorientasi objek mengorganisasikan software berdasarkan ...",
        options: [
          "objek dengan data dan operasi yang dapat dilakukan terhadap data tersebut",
          "urutan file berdasarkan nama saja",
          "kumpulan prosedur tanpa hubungan dengan data",
          "dokumen mutu dan sertifikat saja"
        ],
        correctIndex: 0,
        explanation: "Modul menjelaskan pendekatan object-oriented menggunakan objek, sekumpulan data yang ditetapkan, dan operasi yang dapat dilakukan pada data tersebut. (Bab 2, hlm. 38)",
      },
      {
        id: 'se-m2-14',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Apa fokus Cleanroom yang ditekankan modul?",
        options: [
          "mencegah masuknya cacat/kerusakan melalui kontrol formal dan sertifikasi kualitas, termasuk pengujian statistik",
          "menghapus kebutuhan spesifikasi",
          "mempercepat coding dengan melewati verifikasi",
          "mengukur hanya kepuasan visual pengguna"
        ],
        correctIndex: 0,
        explanation: "Cleanroom berfokus pada pencegahan cacat, bukti formal rancangan/kode, dan sertifikasi kualitas melalui pengujian statistik; modul juga menyebut MTTF. (Bab 2, hlm. 40–42)",
      },
      {
        id: 'se-m2-15',
        subjectId: 'se',
        chapterId: 'se-1',
        question: "Urutan tingkat kematangan SEI-CMM dalam modul adalah ...",
        options: [
          "Initial → Repeatable → Defined → Managed → Optimizing",
          "Repeatable → Initial → Managed → Defined → Optimizing",
          "Defined → Initial → Optimizing → Managed → Repeatable",
          "Initial → Defined → Repeatable → Optimizing → Managed"
        ],
        correctIndex: 0,
        explanation: "Modul mengurutkan lima tingkat: 1 Initial Process, 2 Repeatable Process, 3 Defined, 4 Managed, dan 5 Optimizing. (Bab 2, hlm. 43–44)",
      }
    ],
    essays: [
      {
        id: 'se-e2',
        subjectId: 'se',
        chapterId: 'se-1',
        prompt: 'Jelaskan lima tingkat SEI-CMM dan mengapa Level 5 disebut Optimizing.',
        keyPoints: ['Initial hingga Optimizing', 'Pengukuran di Level 4', 'Pencegahan dan perbaikan berkelanjutan di Level 5'],
        modelAnswer: 'CMM: 1 Initial (kacau), 2 Repeatable, 3 Defined, 4 Managed (kuantitatif), 5 Optimizing (pencegahan error, inovasi, peningkatan proses berkelanjutan). Level 5 menekankan perbaikan terus-menerus berbasis data dan inovasi.',
      },
    ],
  },
  {
    id: 'quiz-sql-1',
    subjectId: 'sql',
    chapterId: 'sql-1',
    title: 'MySQL Fundamentals (dari simulasi IDD 1–12)',
    mcqs: [
      {
        id: 'sql-q-1',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Sebuah aplikasi membutuhkan penyimpanan data relasional dengan tabel yang saling terhubung melalui primary key dan foreign key. Pernyataan yang paling tepat mengenai MySQL adalah ...",
        options: [
          "MySQL merupakan sistem operasi yang menyediakan layanan penyimpanan file.",
          "MySQL merupakan RDBMS yang mengelola data dalam tabel relasional dan mendukung relasi antartabel.",
          "MySQL hanya dapat digunakan untuk menyimpan data berbentuk dokumen JSON tanpa struktur tabel.",
          "MySQL merupakan antarmuka grafis untuk menggantikan SQL."
        ],
        correctIndex: 1,
        explanation: "MySQL adalah Relational Database Management System (RDBMS). Data diorganisasikan dalam tabel yang dapat dihubungkan melalui primary key dan foreign key.",
      },
      {
        id: 'sql-q-2',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Dalam arsitektur MySQL Server, komponen yang bertugas mengevaluasi jalur eksekusi dan memilih rencana query adalah ...",
        options: [
          "Connection Layer",
          "SQL Parser",
          "Query Optimizer",
          "Pluggable Storage Engine"
        ],
        correctIndex: 2,
        explanation: "Query Optimizer berada pada SQL Layer dan mengevaluasi alternatif jalur eksekusi untuk menghasilkan execution plan.",
      },
      {
        id: 'sql-q-3',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Sebuah komputer menjalankan MySQL dari Laragon, tetapi koneksi gagal karena port 3306 sudah digunakan instalasi MySQL lain. Tindakan awal yang paling tepat adalah ...",
        options: [
          "Menghapus seluruh database pada Laragon",
          "Memeriksa proses yang menggunakan port 3306 dan mengatur port/service agar tidak konflik",
          "Mengganti semua tabel menjadi MyISAM",
          "Menjalankan SELECT tanpa koneksi ke server"
        ],
        correctIndex: 1,
        explanation: "MySQL secara default menggunakan TCP port 3306. Port conflict dapat menyebabkan server gagal melakukan bind, sehingga proses dan konfigurasi port perlu diperiksa.",
      },
      {
        id: 'sql-q-4',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Seorang administrator ingin menjalankan perintah SQL berulang pada server Linux tanpa antarmuka grafis. Antarmuka yang paling sesuai adalah ...",
        options: [
          "HeidiSQL Data Grid",
          "MySQL Command Line Interface (CLI)",
          "Database Tree View",
          "Laragon Virtual Host"
        ],
        correctIndex: 1,
        explanation: "CLI merupakan antarmuka berbasis teks yang dapat digunakan pada server headless dan mendukung otomasi melalui perintah.",
      },
      {
        id: 'sql-q-5',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Tim pengembang ingin menyimpan karakter multibahasa dan emoji pada kolom teks MySQL. Pilihan character set yang direkomendasikan pada materi adalah ...",
        options: [
          "ascii",
          "latin1",
          "utf8mb3",
          "utf8mb4"
        ],
        correctIndex: 3,
        explanation: "utf8mb4 mendukung rentang UTF-8 penuh hingga empat byte, termasuk karakter internasional dan emoji.",
      },
      {
        id: 'sql-q-6',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Sebuah database akademik akan dibuat agar aman dijalankan berulang kali oleh script deployment. Perintah yang paling tepat adalah ...",
        options: [
          "CREATE DATABASE db_akademik;",
          "CREATE DATABASE IF NOT EXISTS db_akademik;",
          "ALTER TABLE db_akademik;",
          "SHOW DATABASE db_akademik;"
        ],
        correctIndex: 1,
        explanation: "CREATE DATABASE IF NOT EXISTS mencegah error ketika database dengan nama yang sama telah tersedia.",
      },
      {
        id: 'sql-q-7',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Kolom kode_produk harus selalu terisi dan tidak boleh memiliki nilai duplikat. Kombinasi constraint yang paling tepat adalah ...",
        options: [
          "DEFAULT dan CHECK",
          "NOT NULL dan UNIQUE",
          "AUTO_INCREMENT dan DEFAULT",
          "FOREIGN KEY dan NULL"
        ],
        correctIndex: 1,
        explanation: "NOT NULL mencegah nilai kosong/NULL, sedangkan UNIQUE memastikan nilai pada kolom tidak duplikat.",
      },
      {
        id: 'sql-q-8',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Tabel detail_pesanan menyimpan pesanan_id yang harus merujuk ke tabel pesanan. Constraint yang menjaga keterkaitan tersebut adalah ...",
        options: [
          "CHECK",
          "DEFAULT",
          "FOREIGN KEY",
          "AUTO_INCREMENT"
        ],
        correctIndex: 2,
        explanation: "Foreign key menjaga referential integrity dengan memastikan nilai pada kolom anak merujuk pada key yang valid di tabel induk.",
      },
      {
        id: 'sql-q-9',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Sebuah kolom menyimpan harga dengan dua angka di belakang koma dan nilai yang cukup besar. Tipe data yang paling tepat adalah ...",
        options: [
          "FLOAT(3)",
          "DECIMAL(12,2)",
          "DATE",
          "VARCHAR(12)"
        ],
        correctIndex: 1,
        explanation: "DECIMAL menyimpan angka desimal dengan presisi tetap, sehingga sesuai untuk nilai keuangan seperti harga.",
      },
      {
        id: 'sql-q-10',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Apa dampak penting operasi DDL seperti CREATE TABLE atau ALTER TABLE terhadap transaksi aktif pada MySQL sebagaimana dijelaskan dalam materi?",
        options: [
          "Selalu disimpan sebagai SAVEPOINT",
          "Otomatis melakukan commit terhadap transaksi yang sedang berjalan",
          "Selalu dapat dibatalkan dengan ROLLBACK",
          "Hanya mengubah data pada session tanpa memperbarui metadata"
        ],
        correctIndex: 1,
        explanation: "Materi menjelaskan bahwa operasi DDL secara otomatis melakukan commit dan memperbarui data dictionary MySQL.",
      },
      {
        id: 'sql-q-11',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Tabel tb_books memiliki kolom title, category, price, dan stock_quantity. Admin hanya membutuhkan judul dan harga buku, bukan seluruh kolom. Praktik query yang paling tepat adalah ...",
        options: [
          "SELECT * FROM tb_books;",
          "SELECT title, price FROM tb_books;",
          "SELECT title, price, category, stock_quantity FROM tb_books;",
          "SHOW COLUMNS FROM tb_books;"
        ],
        correctIndex: 1,
        explanation: "Column projection mengambil hanya kolom yang diperlukan. Materi menyarankan menghindari SELECT * pada query produksi untuk mengurangi I/O, penggunaan RAM, dan transfer data.",
      },
      {
        id: 'sql-q-12',
        subjectId: 'sql',
        chapterId: 'sql-1',
        question: "Admin ingin menampilkan produk dengan harga antara 50.000 dan 100.000 termasuk kedua batas nilai. Operator yang tepat adalah ...",
        options: [
          "LIKE",
          "BETWEEN",
          "IS NULL",
          "NOT IN"
        ],
        correctIndex: 1,
        explanation: "BETWEEN digunakan untuk memeriksa rentang nilai dan mencakup batas bawah serta batas atas.",
      }
    ],
    essays: [
      {
        id: 'sql-e1',
        subjectId: 'sql',
        chapterId: 'sql-2',
        prompt: 'Tuliskan perintah membuat database yang aman dijalankan berulang oleh script deployment, dan jelaskan mengapa.',
        keyPoints: ['CREATE DATABASE IF NOT EXISTS', 'Mencegah error jika sudah ada'],
        modelAnswer: 'CREATE DATABASE IF NOT EXISTS db_akademik; Klausa IF NOT EXISTS mencegah kegagalan script ketika database dengan nama yang sama sudah tersedia.',
      },
    ],
  },
];

export const flashcards: Flashcard[] = [
  { id: 'fc-idd-1', subjectId: 'idd', front: "Apa itu MySQL?", back: "Relational Database Management System (RDBMS) yang mengelola data dalam tabel dan mendukung relasi melalui primary key dan foreign key." },
  { id: 'fc-idd-2', subjectId: 'idd', front: "Query Optimizer berfungsi untuk…", back: "Mengevaluasi jalur eksekusi dan memilih rencana query (execution plan) terbaik di SQL Layer." },
  { id: 'fc-idd-3', subjectId: 'idd', front: "Character set yang direkomendasikan untuk emoji?", back: "utf8mb4 — mendukung UTF-8 penuh hingga 4 byte." },
  { id: 'fc-idd-4', subjectId: 'idd', front: "LEFT JOIN vs INNER JOIN", back: "LEFT JOIN mempertahankan semua baris tabel kiri (NULL jika tidak match). INNER JOIN hanya baris yang cocok di kedua tabel." },
  { id: 'fc-idd-5', subjectId: 'idd', front: "WHERE vs HAVING", back: "WHERE menyaring baris sebelum agregasi; HAVING menyaring hasil grup setelah GROUP BY." },
  { id: 'fc-idd-6', subjectId: 'idd', front: "Leftmost Prefix Rule", back: "Composite index (A,B,C) hanya efektif untuk prefix A, (A,B), atau (A,B,C) — tidak untuk C saja." },
  { id: 'fc-idd-7', subjectId: 'idd', front: "VIEW vs Stored Procedure", back: "VIEW = named virtual SELECT. Stored Procedure = routine berparameter dengan control flow, dipanggil via CALL." },
  { id: 'fc-idd-8', subjectId: 'idd', front: "PITR (Point-in-Time Recovery)", back: "Restore full backup sebelum insiden, lalu replay binary log sampai titik sebelum kesalahan." },
  { id: 'fc-sql-1', subjectId: 'sql', front: "Port default MySQL?", back: "3306 (TCP). Konflik port bisa membuat Laragon/MySQL gagal start." },
  { id: 'fc-sql-2', subjectId: 'sql', front: "NOT NULL + UNIQUE dipakai untuk…", back: "Memastikan kolom wajib terisi dan tidak boleh duplikat (mis. kode_produk)." },
  { id: 'fc-sql-3', subjectId: 'sql', front: "Tipe data harga uang yang tepat?", back: "DECIMAL(p,s) — presisi tetap, cocok untuk nilai keuangan." },
  { id: 'fc-sql-4', subjectId: 'sql', front: "IS NULL vs = NULL", back: "NULL dicek dengan IS NULL / IS NOT NULL, bukan operator kesetaraan biasa." },
  { id: 'fc-sql-5', subjectId: 'sql', front: "DDL terhadap transaksi aktif", back: "Operasi DDL di MySQL otomatis commit transaksi yang sedang berjalan." },
  { id: 'fc-sql-6', subjectId: 'sql', front: "ON DUPLICATE KEY UPDATE", back: "Pola UPSERT: update jika key konflik, insert jika baru — tanpa menghapus baris seperti REPLACE." },
  { id: 'fc-rdd-1', subjectId: 'rdd', front: "Data vs Informasi", back: "Data = fakta mentah; informasi = hasil pengolahan/analisis data yang bermakna." },
  { id: 'fc-rdd-2', subjectId: 'rdd', front: "Tiga level abstraksi DBMS", back: "Physical (penyimpanan) → Logical (struktur konseptual) → External (view pengguna)." },
  { id: 'fc-rdd-3', subjectId: 'rdd', front: "Urutan DDLC (6 tahap)", back: "Preliminary Planning → Feasibility Study → Requirement Definition → Conceptual Design → Implementation → Evaluation and Maintenance." },
  { id: 'fc-rdd-4', subjectId: 'rdd', front: "DDL vs DML", back: "DDL mendefinisikan skema (CREATE/ALTER); DML memodifikasi data (INSERT/UPDATE/DELETE)." },
  { id: 'fc-rdd-5', subjectId: 'rdd', front: "Cardinality M:N membutuhkan…", back: "Junction/associative table yang menyimpan foreign key dari kedua entity." },
  { id: 'fc-rdd-6', subjectId: 'rdd', front: "1NF", back: "Setiap atribut atomik; tidak ada repeating group / multi-value dalam satu sel." },
  { id: 'fc-rdd-7', subjectId: 'rdd', front: "2NF", back: "Sudah 1NF + tidak ada partial dependency (non-key bergantung penuh pada seluruh PK komposit)." },
  { id: 'fc-rdd-8', subjectId: 'rdd', front: "3NF", back: "Sudah 2NF + tidak ada transitive dependency (non-key tidak bergantung pada non-key lain)." },
  { id: 'fc-rdd-9', subjectId: 'rdd', front: "Insertion / Update / Deletion anomaly", back: "Masalah inkonsistensi akibat redundansi data sebelum normalisasi." },
  { id: 'fc-rdd-10', subjectId: 'rdd', front: "Delapan relational operators", back: "RESTRICT, PROJECT, PRODUCT, UNION, INTERSECT, DIFFERENCE, JOIN, DIVIDE." },
  { id: 'fc-se-1', subjectId: 'se', front: "Apa itu RPL / Software Engineering?", back: "Disiplin yang mencakup seluruh aspek produksi software: kebutuhan, spesifikasi, desain, coding, testing, pemeliharaan, dan manajemen proyek." },
  { id: 'fc-se-2', subjectId: 'se', front: "No Silver Bullet (Fred Brooks, 1987)", back: "Tidak ada satu teknologi/praktik yang menjamin peningkatan produktivitas 10× dalam 10 tahun." },
  { id: 'fc-se-3', subjectId: 'se', front: "Fase Pressman: Definition / Development / Support", back: "WHAT (kebutuhan) → HOW (desain, kode, uji) → CHANGE (correction, adaptation, enhancement, prevention)." },
  { id: 'fc-se-4', subjectId: 'se', front: "Kelemahan utama Waterfall", back: "Pelanggan sulit merinci kebutuhan di awal; hasil baru terlihat di akhir sehingga kesalahan besar terlambat ditemukan." },
  { id: 'fc-se-5', subjectId: 'se', front: "SEI-CMM Level 1–5", back: "Initial → Repeatable → Defined → Managed → Optimizing." },
  { id: 'fc-se-6', subjectId: 'se', front: "HLD vs LLD", back: "HLD = arsitektur/komponen/antarmuka. LLD = detail modul, pseudocode, skema DB, API." },
  { id: 'fc-se-7', subjectId: 'se', front: "Unit vs System vs Regression testing", back: "Unit: modul terisolasi. System: sistem utuh. Regression: pastikan fungsi lama tetap benar setelah perubahan." },
  { id: 'fc-se-8', subjectId: 'se', front: "Prinsip ISO 9000 (modul)", back: "Katakan apa yang anda lakukan, lakukan apa yang anda katakan, dan buktikan." },
];

export const examBank: ExamQuestion[] = [
  {
    id: 'ex-idd-1',
    subjectId: 'idd',
    question: "Sebuah aplikasi membutuhkan penyimpanan data relasional dengan tabel yang saling terhubung melalui primary key dan foreign key. Pernyataan yang paling tepat mengenai MySQL adalah ...",
    options: ["MySQL merupakan sistem operasi yang menyediakan layanan penyimpanan file.", "MySQL merupakan RDBMS yang mengelola data dalam tabel relasional dan mendukung relasi antartabel.", "MySQL hanya dapat digunakan untuk menyimpan data berbentuk dokumen JSON tanpa struktur tabel.", "MySQL merupakan antarmuka grafis untuk menggantikan SQL."],
    correctIndex: 1,
    explanation: "MySQL adalah Relational Database Management System (RDBMS). Data diorganisasikan dalam tabel yang dapat dihubungkan melalui primary key dan foreign key.",
  },
  {
    id: 'ex-idd-2',
    subjectId: 'idd',
    question: "Dalam arsitektur MySQL Server, komponen yang bertugas mengevaluasi jalur eksekusi dan memilih rencana query adalah ...",
    options: ["Connection Layer", "SQL Parser", "Query Optimizer", "Pluggable Storage Engine"],
    correctIndex: 2,
    explanation: "Query Optimizer berada pada SQL Layer dan mengevaluasi alternatif jalur eksekusi untuk menghasilkan execution plan.",
  },
  {
    id: 'ex-idd-3',
    subjectId: 'idd',
    question: "Sebuah komputer menjalankan MySQL dari Laragon, tetapi koneksi gagal karena port 3306 sudah digunakan instalasi MySQL lain. Tindakan awal yang paling tepat adalah ...",
    options: ["Menghapus seluruh database pada Laragon", "Memeriksa proses yang menggunakan port 3306 dan mengatur port/service agar tidak konflik", "Mengganti semua tabel menjadi MyISAM", "Menjalankan SELECT tanpa koneksi ke server"],
    correctIndex: 1,
    explanation: "MySQL secara default menggunakan TCP port 3306. Port conflict dapat menyebabkan server gagal melakukan bind, sehingga proses dan konfigurasi port perlu diperiksa.",
  },
  {
    id: 'ex-idd-4',
    subjectId: 'idd',
    question: "Seorang administrator ingin menjalankan perintah SQL berulang pada server Linux tanpa antarmuka grafis. Antarmuka yang paling sesuai adalah ...",
    options: ["HeidiSQL Data Grid", "MySQL Command Line Interface (CLI)", "Database Tree View", "Laragon Virtual Host"],
    correctIndex: 1,
    explanation: "CLI merupakan antarmuka berbasis teks yang dapat digunakan pada server headless dan mendukung otomasi melalui perintah.",
  },
  {
    id: 'ex-idd-5',
    subjectId: 'idd',
    question: "Tim pengembang ingin menyimpan karakter multibahasa dan emoji pada kolom teks MySQL. Pilihan character set yang direkomendasikan pada materi adalah ...",
    options: ["ascii", "latin1", "utf8mb3", "utf8mb4"],
    correctIndex: 3,
    explanation: "utf8mb4 mendukung rentang UTF-8 penuh hingga empat byte, termasuk karakter internasional dan emoji.",
  },
  {
    id: 'ex-idd-6',
    subjectId: 'idd',
    question: "Sebuah database akademik akan dibuat agar aman dijalankan berulang kali oleh script deployment. Perintah yang paling tepat adalah ...",
    options: ["CREATE DATABASE db_akademik;", "CREATE DATABASE IF NOT EXISTS db_akademik;", "ALTER TABLE db_akademik;", "SHOW DATABASE db_akademik;"],
    correctIndex: 1,
    explanation: "CREATE DATABASE IF NOT EXISTS mencegah error ketika database dengan nama yang sama telah tersedia.",
  },
  {
    id: 'ex-idd-7',
    subjectId: 'idd',
    question: "Kolom kode_produk harus selalu terisi dan tidak boleh memiliki nilai duplikat. Kombinasi constraint yang paling tepat adalah ...",
    options: ["DEFAULT dan CHECK", "NOT NULL dan UNIQUE", "AUTO_INCREMENT dan DEFAULT", "FOREIGN KEY dan NULL"],
    correctIndex: 1,
    explanation: "NOT NULL mencegah nilai kosong/NULL, sedangkan UNIQUE memastikan nilai pada kolom tidak duplikat.",
  },
  {
    id: 'ex-idd-8',
    subjectId: 'idd',
    question: "Tabel detail_pesanan menyimpan pesanan_id yang harus merujuk ke tabel pesanan. Constraint yang menjaga keterkaitan tersebut adalah ...",
    options: ["CHECK", "DEFAULT", "FOREIGN KEY", "AUTO_INCREMENT"],
    correctIndex: 2,
    explanation: "Foreign key menjaga referential integrity dengan memastikan nilai pada kolom anak merujuk pada key yang valid di tabel induk.",
  },
  {
    id: 'ex-idd-9',
    subjectId: 'idd',
    question: "Sebuah kolom menyimpan harga dengan dua angka di belakang koma dan nilai yang cukup besar. Tipe data yang paling tepat adalah ...",
    options: ["FLOAT(3)", "DECIMAL(12,2)", "DATE", "VARCHAR(12)"],
    correctIndex: 1,
    explanation: "DECIMAL menyimpan angka desimal dengan presisi tetap, sehingga sesuai untuk nilai keuangan seperti harga.",
  },
  {
    id: 'ex-idd-10',
    subjectId: 'idd',
    question: "Apa dampak penting operasi DDL seperti CREATE TABLE atau ALTER TABLE terhadap transaksi aktif pada MySQL sebagaimana dijelaskan dalam materi?",
    options: ["Selalu disimpan sebagai SAVEPOINT", "Otomatis melakukan commit terhadap transaksi yang sedang berjalan", "Selalu dapat dibatalkan dengan ROLLBACK", "Hanya mengubah data pada session tanpa memperbarui metadata"],
    correctIndex: 1,
    explanation: "Materi menjelaskan bahwa operasi DDL secara otomatis melakukan commit dan memperbarui data dictionary MySQL.",
  },
  {
    id: 'ex-idd-11',
    subjectId: 'idd',
    question: "Tabel tb_books memiliki kolom title, category, price, dan stock_quantity. Admin hanya membutuhkan judul dan harga buku, bukan seluruh kolom. Praktik query yang paling tepat adalah ...",
    options: ["SELECT * FROM tb_books;", "SELECT title, price FROM tb_books;", "SELECT title, price, category, stock_quantity FROM tb_books;", "SHOW COLUMNS FROM tb_books;"],
    correctIndex: 1,
    explanation: "Column projection mengambil hanya kolom yang diperlukan. Materi menyarankan menghindari SELECT * pada query produksi untuk mengurangi I/O, penggunaan RAM, dan transfer data.",
  },
  {
    id: 'ex-idd-12',
    subjectId: 'idd',
    question: "Admin ingin menampilkan produk dengan harga antara 50.000 dan 100.000 termasuk kedua batas nilai. Operator yang tepat adalah ...",
    options: ["LIKE", "BETWEEN", "IS NULL", "NOT IN"],
    correctIndex: 1,
    explanation: "BETWEEN digunakan untuk memeriksa rentang nilai dan mencakup batas bawah serta batas atas.",
  },
  {
    id: 'ex-rdd-1',
    subjectId: 'rdd',
    question: "Manakah pernyataan yang paling tepat membedakan data dan informasi?",
    options: ["Data adalah hasil analisis, sedangkan informasi adalah fakta mentah.", "Data merupakan fakta mentah, sedangkan informasi adalah hasil pengolahan atau analisis data yang bermakna.", "Data dan informasi selalu memiliki arti yang sama.", "Informasi hanya dapat berbentuk angka, sedangkan data hanya berbentuk teks."],
    correctIndex: 1,
    explanation: "Materi mendefinisikan data sebagai fakta mentah tentang objek atau entitas. Informasi merupakan hasil analisis dan sintesis data sehingga mempunyai makna untuk digunakan, misalnya dalam pengambilan keputusan.",
  },
  {
    id: 'ex-rdd-2',
    subjectId: 'rdd',
    question: "Dua pengguna mengubah data yang sama pada waktu hampir bersamaan. DBMS menyediakan mekanisme untuk mengelola akses bersamaan dan mencegah konflik perubahan. Fitur yang dimaksud adalah ...",
    options: ["Data abstraction", "Concurrency control", "Data modeling", "Data dictionary"],
    correctIndex: 1,
    explanation: "DBMS mengelola concurrent data access dan memonitor pembaruan agar konflik tidak terjadi. Mekanisme ini dikenal sebagai concurrency control. Pengelolaan transaksi juga memastikan perubahan dilakukan lengkap atau dibatalkan ketika transaksi gagal.",
  },
  {
    id: 'ex-rdd-3',
    subjectId: 'rdd',
    question: "Dalam komponen DBMS, informasi tentang struktur tabel, tipe data, aturan, dan relasi disebut ...",
    options: ["Operational data", "Metadata", "Hardware", "End-user data"],
    correctIndex: 1,
    explanation: "Komponen data pada DBMS mencakup data operasional dan metadata. Metadata berarti data tentang data, seperti struktur tabel, aturan, dan relasi.",
  },
  {
    id: 'ex-rdd-4',
    subjectId: 'rdd',
    question: "Perhatikan tiga gambaran berikut: (1) file dan indeks penyimpanan; (2) struktur logis berupa tabel dan relasinya; (3) tampilan data yang digunakan kelompok pengguna tertentu. Urutan level abstraksi yang benar adalah ...",
    options: ["External - Logical - Physical", "Logical - Physical - External", "Physical - Logical - External", "Physical - External - Logical"],
    correctIndex: 2,
    explanation: "Physical layer menjelaskan file dan indeks penyimpanan. Logical layer menjelaskan struktur konseptual/logis database. External layer berisi view atau subschema yang menjadi sudut pandang pengguna dan aplikasi.",
  },
  {
    id: 'ex-rdd-5',
    subjectId: 'rdd',
    question: "Pernyataan yang tepat mengenai DDL dan DML menurut materi adalah ...",
    options: ["DDL digunakan untuk mendefinisikan skema, sedangkan DML digunakan untuk memodifikasi data.", "DDL digunakan untuk menghapus data, sedangkan DML digunakan untuk membuat hardware.", "DDL dan DML hanya digunakan untuk mengatur hak akses pengguna.", "DDL digunakan untuk membuat laporan, sedangkan DML digunakan untuk mengatur jaringan."],
    correctIndex: 0,
    explanation: "Materi menyatakan skema didefinisikan menggunakan Data Definition Language (DDL), sementara data dimodifikasi menggunakan Data Manipulation Language (DML). Contoh umum DDL adalah CREATE/ALTER; DML meliputi INSERT/UPDATE/DELETE.",
  },
  {
    id: 'ex-rdd-6',
    subjectId: 'rdd',
    question: "Urutan enam tahap Database Development Life Cycle (DDLC) yang sesuai materi adalah ...",
    options: ["Feasibility Study - Preliminary Planning - Conceptual Design - Requirement Definition - Implementation - Maintenance", "Preliminary Planning - Feasibility Study - Requirement Definition - Conceptual Design - Implementation - Database Evaluation and Maintenance", "Requirement Definition - Preliminary Planning - Implementation - Feasibility Study - Conceptual Design - Evaluation", "Preliminary Planning - Requirement Definition - Feasibility Study - Implementation - Conceptual Design - Evaluation"],
    correctIndex: 1,
    explanation: "Enam tahap DDLC dalam materi adalah Preliminary Planning, Feasibility Study, Requirement Definition, Conceptual Design, Implementation, serta Database Evaluation and Maintenance. Urutan ini penting karena setiap tahap menghasilkan dasar bagi tahap berikutnya.",
  },
  {
    id: 'ex-rdd-7',
    subjectId: 'rdd',
    question: "Organisasi sedang menghitung estimasi biaya sistem database, manfaat yang diperoleh, dan jangka waktu Return on Investment (ROI). Aspek feasibility yang sedang dianalisis adalah ...",
    options: ["Technological feasibility", "Operational feasibility", "Economic feasibility", "Physical feasibility"],
    correctIndex: 2,
    explanation: "Economic feasibility menganalisis biaya dan manfaat serta estimasi ROI. Technological feasibility menilai ketersediaan hardware/software dan kebutuhan pelatihan teknologi; operational feasibility menilai personel, keahlian, dan kesiapan operasional.",
  },
  {
    id: 'ex-rdd-8',
    subjectId: 'rdd',
    question: "Pada tahap Requirement Definition, informasi kebutuhan pengguna dapat dikumpulkan melalui ...",
    options: ["Hanya pengujian performa server", "Wawancara karyawan, kuesioner, serta analisis laporan dan formulir yang sudah ada", "Pembuatan indeks dan trigger sebelum kebutuhan diketahui", "Penghapusan seluruh file lama tanpa analisis"],
    correctIndex: 1,
    explanation: "Materi menyebutkan wawancara karyawan, kuesioner, dan analisis laporan/formulir sebagai sumber untuk memperoleh kebutuhan informasi. Tahap ini juga menetapkan ruang lingkup, kebutuhan hardware/software, jumlah pengguna, dan volume transaksi.",
  },
  {
    id: 'ex-rdd-9',
    subjectId: 'rdd',
    question: "Dalam tahap implementasi, data dictionary paling tepat dijelaskan sebagai ...",
    options: ["Kumpulan data transaksi harian yang tidak memiliki struktur", "Repositori terpusat yang menyimpan definisi struktur data serta informasi standar, keamanan, dan hak akses", "Diagram yang hanya menggambarkan hubungan antarpengguna", "Aplikasi untuk menggantikan seluruh DBMS"],
    correctIndex: 1,
    explanation: "Data dictionary merupakan repositori terpusat definisi struktur database. Materi juga menyebut informasi keamanan, otorisasi akses, dan standar data sehingga berfungsi sebagai pusat kendali definisi database.",
  },
  {
    id: 'ex-rdd-10',
    subjectId: 'rdd',
    question: "Sebuah proyek database gagal digunakan karena calon pengguna utama tidak dilibatkan, data yang dikumpulkan tidak sesuai kebutuhan, dan operator tidak mendapat pelatihan. Kesimpulan yang paling sesuai materi adalah ...",
    options: ["Masalah tersebut merupakan dampak dari perencanaan dan desain database yang buruk.", "Masalah tersebut menunjukkan database telah mencapai BCNF.", "Masalah tersebut hanya disebabkan oleh operasi JOIN.", "Masalah tersebut membuktikan bahwa semua database harus menggunakan model hierarkis."],
    correctIndex: 0,
    explanation: "Materi menyoroti beberapa penyebab kegagalan: pengguna utama tidak dilibatkan, jumlah informasi terlalu banyak/sedikit, sistem sulit beradaptasi, pengujian tidak memadai, kurang pelatihan, hilangnya kesinambungan perencanaan, dan kurang komitmen sumber daya.",
  },
  {
    id: 'ex-rdd-11',
    subjectId: 'rdd',
    question: "Pernyataan yang benar mengenai tokoh dan tahun perkembangan model database dalam materi adalah ...",
    options: ["Edgar F. Codd memperkenalkan model relasional pada 1970; Peter Chen memperkenalkan ER Model pada 1976; model Network/DBTG distandardisasi pada 1971.", "Peter Chen memperkenalkan model relasional pada 1970; Codd memperkenalkan ER Model pada 1976.", "Model Hierarchical diperkenalkan oleh Peter Chen pada 1976.", "Model Network/DBTG distandardisasi pada 1980 oleh Edgar F. Codd."],
    correctIndex: 0,
    explanation: "Materi menyebut Codd menerbitkan model relasional pada 1970, model Network/DBTG distandardisasi pada 1971, dan Peter Chen memperkenalkan ER Model pada 1976.",
  },
  {
    id: 'ex-rdd-12',
    subjectId: 'rdd',
    question: "Perbedaan utama antara Hierarchical Data Model dan Network Data Model adalah ...",
    options: ["Pada hierarchical, satu child dapat memiliki banyak parent; pada network, child hanya satu parent.", "Pada hierarchical, setiap child hanya memiliki satu parent; pada network, satu child dapat memiliki lebih dari satu parent.", "Hierarchical menggunakan tabel, sedangkan network hanya menggunakan file gambar.", "Keduanya tidak mengenal hubungan parent-child."],
    correctIndex: 1,
    explanation: "Hierarchical berbentuk pohon dan setiap child hanya memiliki satu parent. Network (DBTG/CODASYL) memungkinkan sebuah child memiliki lebih dari satu parent, sehingga mampu merepresentasikan relasi yang lebih fleksibel termasuk N:M.",
  },
  {
    id: 'ex-se-1',
    subjectId: 'se',
    question: "Menurut modul, Rekayasa Perangkat Lunak (RPL) paling tepat dipahami sebagai ...",
    options: ["kegiatan menulis kode program saja", "disiplin yang mencakup seluruh aspek produksi software dari kebutuhan hingga pemeliharaan", "kegiatan memasang perangkat keras komputer", "proses menguji software setelah seluruh proyek selesai"],
    correctIndex: 1,
    explanation: "Modul menjelaskan bahwa RPL mencakup analisis kebutuhan, spesifikasi, desain, coding, testing, pemeliharaan, serta aspek produksi seperti manajemen proyek, biaya, jadwal, personel, dan kualitas. (Bab 1, hlm. 6–7)",
  },
  {
    id: 'ex-se-2',
    subjectId: 'se',
    question: "Tujuan utama perangkat lunak menurut Bab 1 adalah ...",
    options: ["mengubah perangkat keras menjadi lebih cepat", "mentransformasi informasi: menghasilkan, mengatur, memperoleh, mengubah, menampilkan, dan mentransmisikannya", "menggantikan seluruh peran pengguna", "membatasi pertukaran data antar sistem"],
    correctIndex: 1,
    explanation: "Modul menyebut software sebagai alat untuk mentransformasi informasi dan melakukan berbagai operasi terhadap informasi. (Bab 1, hlm. 2)",
  },
  {
    id: 'ex-se-3',
    subjectId: 'se',
    question: "Salah satu akar krisis perangkat lunak pada 1960-an hingga 1980-an menurut modul adalah ...",
    options: ["hardware tidak pernah mengalami perkembangan", "ketiadaan standar dan proses pengembangan yang memadai sementara software makin kompleks", "semua software dikembangkan menggunakan prototyping", "pengguna tidak membutuhkan software berkualitas"],
    correctIndex: 1,
    explanation: "Modul mengaitkan krisis dengan tidak adanya standar, pertumbuhan kompleksitas dan kebutuhan, desain yang kurang, serta keterbatasan sumber daya. (Bab 1, hlm. 3–4)",
  },
  {
    id: 'ex-se-4',
    subjectId: 'se',
    question: "Apa gagasan utama artikel *No Silver Bullet* yang ditulis Fred Brooks pada 1987?",
    options: ["satu bahasa pemrograman dapat menyelesaikan semua masalah software", "tidak ada satu teknologi atau praktik yang menjamin peningkatan produktivitas pengembangan 10 kali dalam 10 tahun", "pengujian tidak lagi diperlukan pada software modern", "software hanya dapat dibangun secara formal"],
    correctIndex: 1,
    explanation: "Modul menyatakan bahwa Brooks berpendapat tidak ada satu teknologi atau praktik yang sanggup meningkatkan produktivitas 10 kali lipat dalam 10 tahun. (Bab 1, hlm. 5)",
  },
  {
    id: 'ex-se-5',
    subjectId: 'se',
    question: "Ciri yang sesuai dengan Era Stabil dalam sejarah software pada modul adalah ...",
    options: ["software dan hardware selalu berupa satu kesatuan kabel", "muncul multitasking, multiuser, real-time, serta pemisahan program dan data", "software hanya dibuat untuk komputer pribadi", "software tertanam di hampir semua alat rumah tangga dan selalu dibuat seorang diri"],
    correctIndex: 1,
    explanation: "Era Stabil ditandai penggunaan oleh industri/perusahaan, multitasking, multiuser, real-time, serta mulai dikenalnya pemisahan program dengan data. (Bab 1, hlm. 4)",
  },
  {
    id: 'ex-se-6',
    subjectId: 'se',
    question: "Pembedaan yang disebutkan dalam Era Mikro adalah ...",
    options: ["software jaringan dan antivirus", "software bebas dan software komersial", "software sistem untuk menangani sisi internal dan software aplikasi untuk kebutuhan pengguna", "software yang diuji dan software yang tidak diuji"],
    correctIndex: 2,
    explanation: "Modul membedakan software sistem yang menangani sisi internal dan software aplikasi yang digunakan langsung untuk kebutuhan tertentu. (Bab 1, hlm. 4)",
  },
  {
    id: 'ex-se-7',
    subjectId: 'se',
    question: "Apa karakteristik utama Era Modern yang ditekankan modul?",
    options: ["software hanya ditemukan di mainframe", "pembuatan software menjadi pekerjaan tim lintas disiplin dan software hadir di banyak perangkat", "database belum dikenal", "setiap aplikasi harus dibuat tanpa proses atau dokumentasi"],
    correctIndex: 1,
    explanation: "Modul menyebut software tersebar dari superkomputer hingga perangkat genggam dan alat elektronik, serta dikembangkan oleh banyak orang melalui beberapa tahap. (Bab 1, hlm. 4)",
  },
  {
    id: 'ex-se-8',
    subjectId: 'se',
    question: "Menurut modul, salah satu ciri Ledakan Informasi pada 1990–1999 adalah ...",
    options: ["berkurangnya kebutuhan e-mail dan WWW", "pertumbuhan internet dan permintaan layanan e-mail serta World Wide Web", "hilangnya kebutuhan pengelolaan gambar", "software kembali dikembangkan hanya sebagai sambungan kabel"],
    correctIndex: 1,
    explanation: "Modul menghubungkan periode 1990–1999 dengan pertumbuhan internet, e-mail, WWW, serta kebutuhan mengelola peta, foto, gambar, animasi, dan data. (Bab 1, hlm. 5)",
  },
  {
    id: 'ex-sql-1',
    subjectId: 'sql',
    question: "Sebuah query perlu mencari pelanggan yang nomor teleponnya belum diisi. Kondisi yang benar adalah ...",
    options: ["phone = NULL", "phone <> NULL", "phone IS NULL", "phone LIKE NULL"],
    correctIndex: 2,
    explanation: "NULL harus diperiksa menggunakan IS NULL atau IS NOT NULL, bukan operator kesetaraan biasa.",
  },
  {
    id: 'ex-sql-2',
    subjectId: 'sql',
    question: "Tabel transaksi menyimpan banyak baris. Admin ingin menghitung jumlah transaksi yang memiliki nilai customer_id terisi. Fungsi agregat yang tepat adalah ...",
    options: ["COUNT(customer_id)", "SUM(customer_id)", "AVG(customer_id)", "MAX(customer_id)"],
    correctIndex: 0,
    explanation: "COUNT(column) menghitung baris ketika nilai kolom tersebut bukan NULL. Berbeda dengan COUNT(*) yang menghitung seluruh baris.",
  },
  {
    id: 'ex-sql-3',
    subjectId: 'sql',
    question: "Sebuah laporan hanya menampilkan kategori yang total penjualannya lebih dari Rp25.000.000 setelah proses pengelompokan. Klausa yang digunakan untuk menyaring hasil agregasi adalah ...",
    options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
    correctIndex: 2,
    explanation: "HAVING melakukan filtering terhadap kelompok setelah GROUP BY dan agregasi dijalankan.",
  },
  {
    id: 'ex-sql-4',
    subjectId: 'sql',
    question: "Tabel customers berisi seluruh pelanggan dan tabel orders berisi pesanan. Laporan harus menampilkan semua pelanggan termasuk pelanggan yang belum pernah memesan. Jenis join yang paling tepat adalah ...",
    options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
    correctIndex: 1,
    explanation: "LEFT JOIN mempertahankan seluruh baris dari tabel kiri. Kolom tabel kanan akan bernilai NULL jika tidak ada pasangan.",
  },
  {
    id: 'ex-sql-5',
    subjectId: 'sql',
    question: "Dua tabel masing-masing memiliki 4 dan 6 baris. Jika dilakukan CROSS JOIN tanpa kondisi tambahan, berapa baris hasil Cartesian Product?",
    options: ["10", "12", "24", "46"],
    correctIndex: 2,
    explanation: "Cartesian Product menghasilkan m × n kombinasi. Dengan 4 dan 6 baris, hasilnya 24 baris.",
  },
  {
    id: 'ex-sql-6',
    subjectId: 'sql',
    question: "Tabel employees memiliki kolom manager_id yang merujuk kembali ke employee_id pada tabel yang sama. Teknik join yang sesuai untuk menampilkan nama pegawai dan nama manajernya adalah ...",
    options: ["CROSS JOIN", "SELF JOIN", "UNION", "RIGHT JOIN tanpa kondisi"],
    correctIndex: 1,
    explanation: "Self join menggabungkan sebuah tabel dengan dirinya sendiri menggunakan alias berbeda, cocok untuk struktur hierarki seperti pegawai dan manajer.",
  },
];

export const recentActivity: RecentActivity[] = [
  { id: 'a1', type: 'lesson', label: 'Materi siap dipelajari', subjectId: 'idd', detail: 'Integrated Database Development — dari Drive UAS', when: 'Baru saja' },
  { id: 'a2', type: 'lesson', label: 'Materi siap dipelajari', subjectId: 'rdd', detail: 'Relational Database Design — simulasi 40 soal', when: 'Baru saja' },
  { id: 'a3', type: 'lesson', label: 'Materi siap dipelajari', subjectId: 'se', detail: 'Rekayasa Perangkat Lunak — cheat sheet dan kuis', when: 'Baru saja' },
  { id: 'a4', type: 'lesson', label: 'Materi siap dipelajari', subjectId: 'sql', detail: 'MySQL Laragon dan Bab 1–2', when: 'Baru saja' },
];

export const weeklyStudyMinutes = [
  { day: 'Mon', minutes: 0 },
  { day: 'Tue', minutes: 0 },
  { day: 'Wed', minutes: 0 },
  { day: 'Thu', minutes: 0 },
  { day: 'Fri', minutes: 0 },
  { day: 'Sat', minutes: 0 },
  { day: 'Sun', minutes: 0 },
];

export const scoresByWeek = [
  { week: 'W1', score: 0 },
  { week: 'W2', score: 0 },
  { week: 'W3', score: 0 },
  { week: 'W4', score: 0 },
  { week: 'W5', score: 0 },
  { week: 'W6', score: 0 },
];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getChaptersForSubject(id: string) {
  return chapters.filter((c) => c.subjectId === id);
}

export function getChapter(id: string) {
  return chapters.find((c) => c.id === id);
}
