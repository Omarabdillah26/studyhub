import fs from 'fs';
import path from 'path';

const { idd, rdd, se } = JSON.parse(
  fs.readFileSync('drive_mats/parsed.json', 'utf8')
);

function readText(name) {
  try {
    return fs.readFileSync(path.join('drive_mats/text', name), 'utf8').trim();
  } catch {
    return '';
  }
}

const materials = {
  idd_sim: readText('IDD__IDD_Simulasi_40_Soal_Pembahasan_dan_Kunci.txt').slice(0, 12000),
  idd_345: readText('IDD__Pembahasan_Kuis_Mahasiswa_IDD_Bab_3_4_5.txt'),
  idd_678: readText('IDD__Kuis_IDD_Bab_6_7_8_Mahasiswa.txt'),
  idd_essay: readText('IDD__Kuis_IDD_Bab_6_7_8_Mahasiswa_Essay.txt'),
  mysql_bab1: readText('IRDD__Bab_1_MySQL_Laragon_Revisi.txt').slice(0, 14000),
  mysql_bab2: readText(
    'IRDD__Bab_2_MySQL_Creating_Managing_Databases_Tables_Revisi.txt'
  ).slice(0, 14000),
  mysql_kuis: readText('IRDD__Pembahasan_Kuis_MySQL_Bab1_Bab2_Mahasiswa.txt'),
  rdbms: readText('IRDD__Ringkasan_Materi_RDBMS_Mahasiswa.txt'),
  rdbms_konsep: readText('IRDD__Pembahasan_Konsep_Mahasiswa_RDBMS.txt'),
  rdd_sim: readText(
    'IRDD__Pembahasan_Kunci_Simulasi_Ujian_RDD_Materi_1-3.txt'
  ).slice(0, 12000),
  se_12: readText('SE__Cheatsheet_Rangkuman_Materi_1_dan_2_RPL.txt'),
  se_34: readText('SE__Cheat_Sheet_Rangkuman_Materi_3_dan_4_RPL.txt'),
  se_5: readText('SE__Materi_5_Rangkuman_Inti.txt'),
  se_67: readText('SE__Rangkuman_Detail_Materi_Mahasiswa_Bab_6_7.txt'),
  se_89: readText('SE__Rangkuman_Detail_Materi_Mahasiswa_Bab_8_9.txt'),
  se_kuis12: readText('SE__Kunci_Jawaban_dan_Pembahasan_Kuis_RPL.txt').slice(
    0,
    8000
  ),
  se_kuis34: readText(
    'SE__Pembahasan_Kuis_RPL_Materi_3_dan_4_untuk_Mahasiswa.txt'
  ).slice(0, 8000),
  se_kuis67: readText('SE__Pembahasan_Kuis_Mahasiswa_Bab_6_7.txt').slice(
    0,
    8000
  ),
  se_kuis89: readText('SE__Pembahasan_Kuis_Mahasiswa_Bab_8_9.txt').slice(
    0,
    8000
  ),
  se_m5soal: readText('SE__Materi_5_Pembahasan_Soal_Mahasiswa.txt'),
};

function mcqBlock(qs, subjectId, chapterId, prefix) {
  return qs
    .map((q, i) => {
      const opts = q.options.map((o) => JSON.stringify(o)).join(',\n          ');
      return `      {
        id: '${prefix}-${i + 1}',
        subjectId: '${subjectId}',
        chapterId: '${chapterId}',
        question: ${JSON.stringify(q.question)},
        options: [
          ${opts}
        ],
        correctIndex: ${q.correctIndex},
        explanation: ${JSON.stringify(q.explanation)},
      }`;
    })
    .join(',\n');
}

function emitMaterial(m) {
  return `      {
        id: '${m.id}',
        title: ${JSON.stringify(m.title)},
        kind: '${m.kind}',
        duration: ${JSON.stringify(m.duration)},
        content: ${JSON.stringify(m.content)},
      }`;
}

function mat(id, title, kind, duration, contentKey) {
  return {
    id,
    title,
    kind,
    duration,
    content: materials[contentKey] || '',
  };
}

const iddQuizA = idd.slice(0, 15);
const iddQuizB = idd.slice(15, 30);
const rddQuiz = rdd.slice(0, 20);
const seM1 = se.filter((q) => q.materi === 1);
const seM2 = se.filter((q) => q.materi === 2);

const flashcards = [
  {
    id: 'fc-idd-1',
    subjectId: 'idd',
    front: 'Apa itu MySQL?',
    back: 'Relational Database Management System (RDBMS) yang mengelola data dalam tabel dan mendukung relasi melalui primary key dan foreign key.',
  },
  {
    id: 'fc-idd-2',
    subjectId: 'idd',
    front: 'Query Optimizer berfungsi untuk…',
    back: 'Mengevaluasi jalur eksekusi dan memilih rencana query (execution plan) terbaik di SQL Layer.',
  },
  {
    id: 'fc-idd-3',
    subjectId: 'idd',
    front: 'Character set yang direkomendasikan untuk emoji?',
    back: 'utf8mb4 — mendukung UTF-8 penuh hingga 4 byte.',
  },
  {
    id: 'fc-idd-4',
    subjectId: 'idd',
    front: 'LEFT JOIN vs INNER JOIN',
    back: 'LEFT JOIN mempertahankan semua baris tabel kiri (NULL jika tidak match). INNER JOIN hanya baris yang cocok di kedua tabel.',
  },
  {
    id: 'fc-idd-5',
    subjectId: 'idd',
    front: 'WHERE vs HAVING',
    back: 'WHERE menyaring baris sebelum agregasi; HAVING menyaring hasil grup setelah GROUP BY.',
  },
  {
    id: 'fc-idd-6',
    subjectId: 'idd',
    front: 'Leftmost Prefix Rule',
    back: 'Composite index (A,B,C) hanya efektif untuk prefix A, (A,B), atau (A,B,C) — tidak untuk C saja.',
  },
  {
    id: 'fc-idd-7',
    subjectId: 'idd',
    front: 'VIEW vs Stored Procedure',
    back: 'VIEW = named virtual SELECT. Stored Procedure = routine berparameter dengan control flow, dipanggil via CALL.',
  },
  {
    id: 'fc-idd-8',
    subjectId: 'idd',
    front: 'PITR (Point-in-Time Recovery)',
    back: 'Restore full backup sebelum insiden, lalu replay binary log sampai titik sebelum kesalahan.',
  },
  {
    id: 'fc-sql-1',
    subjectId: 'sql',
    front: 'Port default MySQL?',
    back: '3306 (TCP). Konflik port bisa membuat Laragon/MySQL gagal start.',
  },
  {
    id: 'fc-sql-2',
    subjectId: 'sql',
    front: 'NOT NULL + UNIQUE dipakai untuk…',
    back: 'Memastikan kolom wajib terisi dan tidak boleh duplikat (mis. kode_produk).',
  },
  {
    id: 'fc-sql-3',
    subjectId: 'sql',
    front: 'Tipe data harga uang yang tepat?',
    back: 'DECIMAL(p,s) — presisi tetap, cocok untuk nilai keuangan.',
  },
  {
    id: 'fc-sql-4',
    subjectId: 'sql',
    front: 'IS NULL vs = NULL',
    back: 'NULL dicek dengan IS NULL / IS NOT NULL, bukan operator kesetaraan biasa.',
  },
  {
    id: 'fc-sql-5',
    subjectId: 'sql',
    front: 'DDL terhadap transaksi aktif',
    back: 'Operasi DDL di MySQL otomatis commit transaksi yang sedang berjalan.',
  },
  {
    id: 'fc-sql-6',
    subjectId: 'sql',
    front: 'ON DUPLICATE KEY UPDATE',
    back: 'Pola UPSERT: update jika key konflik, insert jika baru — tanpa menghapus baris seperti REPLACE.',
  },
  {
    id: 'fc-rdd-1',
    subjectId: 'rdd',
    front: 'Data vs Informasi',
    back: 'Data = fakta mentah; informasi = hasil pengolahan/analisis data yang bermakna.',
  },
  {
    id: 'fc-rdd-2',
    subjectId: 'rdd',
    front: 'Tiga level abstraksi DBMS',
    back: 'Physical (penyimpanan) → Logical (struktur konseptual) → External (view pengguna).',
  },
  {
    id: 'fc-rdd-3',
    subjectId: 'rdd',
    front: 'Urutan DDLC (6 tahap)',
    back: 'Preliminary Planning → Feasibility Study → Requirement Definition → Conceptual Design → Implementation → Evaluation and Maintenance.',
  },
  {
    id: 'fc-rdd-4',
    subjectId: 'rdd',
    front: 'DDL vs DML',
    back: 'DDL mendefinisikan skema (CREATE/ALTER); DML memodifikasi data (INSERT/UPDATE/DELETE).',
  },
  {
    id: 'fc-rdd-5',
    subjectId: 'rdd',
    front: 'Cardinality M:N membutuhkan…',
    back: 'Junction/associative table yang menyimpan foreign key dari kedua entity.',
  },
  {
    id: 'fc-rdd-6',
    subjectId: 'rdd',
    front: '1NF',
    back: 'Setiap atribut atomik; tidak ada repeating group / multi-value dalam satu sel.',
  },
  {
    id: 'fc-rdd-7',
    subjectId: 'rdd',
    front: '2NF',
    back: 'Sudah 1NF + tidak ada partial dependency (non-key bergantung penuh pada seluruh PK komposit).',
  },
  {
    id: 'fc-rdd-8',
    subjectId: 'rdd',
    front: '3NF',
    back: 'Sudah 2NF + tidak ada transitive dependency (non-key tidak bergantung pada non-key lain).',
  },
  {
    id: 'fc-rdd-9',
    subjectId: 'rdd',
    front: 'Insertion / Update / Deletion anomaly',
    back: 'Masalah inkonsistensi akibat redundansi data sebelum normalisasi.',
  },
  {
    id: 'fc-rdd-10',
    subjectId: 'rdd',
    front: 'Delapan relational operators',
    back: 'RESTRICT, PROJECT, PRODUCT, UNION, INTERSECT, DIFFERENCE, JOIN, DIVIDE.',
  },
  {
    id: 'fc-se-1',
    subjectId: 'se',
    front: 'Apa itu RPL / Software Engineering?',
    back: 'Disiplin yang mencakup seluruh aspek produksi software: kebutuhan, spesifikasi, desain, coding, testing, pemeliharaan, dan manajemen proyek.',
  },
  {
    id: 'fc-se-2',
    subjectId: 'se',
    front: 'No Silver Bullet (Fred Brooks, 1987)',
    back: 'Tidak ada satu teknologi/praktik yang menjamin peningkatan produktivitas 10× dalam 10 tahun.',
  },
  {
    id: 'fc-se-3',
    subjectId: 'se',
    front: 'Fase Pressman: Definition / Development / Support',
    back: 'WHAT (kebutuhan) → HOW (desain, kode, uji) → CHANGE (correction, adaptation, enhancement, prevention).',
  },
  {
    id: 'fc-se-4',
    subjectId: 'se',
    front: 'Kelemahan utama Waterfall',
    back: 'Pelanggan sulit merinci kebutuhan di awal; hasil baru terlihat di akhir sehingga kesalahan besar terlambat ditemukan.',
  },
  {
    id: 'fc-se-5',
    subjectId: 'se',
    front: 'SEI-CMM Level 1–5',
    back: 'Initial → Repeatable → Defined → Managed → Optimizing.',
  },
  {
    id: 'fc-se-6',
    subjectId: 'se',
    front: 'HLD vs LLD',
    back: 'HLD = arsitektur/komponen/antarmuka. LLD = detail modul, pseudocode, skema DB, API.',
  },
  {
    id: 'fc-se-7',
    subjectId: 'se',
    front: 'Unit vs System vs Regression testing',
    back: 'Unit: modul terisolasi. System: sistem utuh. Regression: pastikan fungsi lama tetap benar setelah perubahan.',
  },
  {
    id: 'fc-se-8',
    subjectId: 'se',
    front: 'Prinsip ISO 9000 (modul)',
    back: 'Katakan apa yang anda lakukan, lakukan apa yang anda katakan, dan buktikan.',
  },
];

const chapters = [
  {
    id: 'idd-1',
    subjectId: 'idd',
    number: 1,
    title: 'Query, Agregasi dan Filter Lanjut',
    summary:
      'WHERE, GROUP BY, HAVING, LIKE, LIMIT/OFFSET, COUNT, dan pola query pelaporan.',
    materials: [
      mat(
        'idd-1-m1',
        'Pembahasan kuis Bab 3–5 (konsep)',
        'notes',
        '25 min read',
        'idd_345'
      ),
    ],
  },
  {
    id: 'idd-2',
    subjectId: 'idd',
    number: 2,
    title: 'Join, Subquery dan Manipulasi Data',
    summary:
      'JOIN, UNION, EXISTS, UPSERT, transaksi ACID, dan isolation REPEATABLE READ.',
    materials: [
      mat(
        'idd-2-m1',
        'Simulasi 40 soal IDD — bagian join dan DML',
        'exercise',
        '40 soal',
        'idd_sim'
      ),
    ],
  },
  {
    id: 'idd-3',
    subjectId: 'idd',
    number: 3,
    title: 'Indexing, Privilege dan EXPLAIN',
    summary:
      'Composite index, Leftmost Prefix Rule, EXPLAIN ANALYZE, ANALYZE/OPTIMIZE, RBAC.',
    materials: [
      mat(
        'idd-3-m1',
        'Kuis Bab 6–8 — fokus pemahaman',
        'notes',
        '20 min read',
        'idd_678'
      ),
    ],
  },
  {
    id: 'idd-4',
    subjectId: 'idd',
    number: 4,
    title: 'Views, Procedures, Triggers dan Backup',
    summary:
      'VIEW, stored procedure, UDF, trigger OLD/NEW, logical/physical backup, PITR, GTID.',
    materials: [
      mat(
        'idd-4-m1',
        'Esai Bab 6–8 (arah pembahasan)',
        'exercise',
        '5 esai',
        'idd_essay'
      ),
    ],
  },
  {
    id: 'rdd-1',
    subjectId: 'rdd',
    number: 1,
    title: 'Introduction to DBMS',
    summary:
      'Data vs informasi, fungsi DBMS, abstraksi, DDL/DML, DDLC, feasibility, data dictionary.',
    materials: [
      mat(
        'rdd-1-m1',
        'Ringkasan RDBMS (Bab 1–3 companion)',
        'notes',
        '30 min read',
        'rdbms'
      ),
      mat(
        'rdd-1-m2',
        'Pembahasan konsep RDBMS',
        'notes',
        '15 min read',
        'rdbms_konsep'
      ),
    ],
  },
  {
    id: 'rdd-2',
    subjectId: 'rdd',
    number: 2,
    title: 'Data Model dan ERD',
    summary:
      'Entity, relationship, cardinality, weak entity, mapping 1:M / M:N, relational algebra.',
    materials: [
      mat(
        'rdd-2-m1',
        'Simulasi ujian RDD Materi 1–3 (pembahasan)',
        'exercise',
        '40 soal',
        'rdd_sim'
      ),
    ],
  },
  {
    id: 'rdd-3',
    subjectId: 'rdd',
    number: 3,
    title: 'Normalization',
    summary:
      'Anomaly, functional dependency, 1NF–3NF, BCNF, dan langkah normalisasi.',
    materials: [
      mat(
        'rdd-3-m1',
        'Prioritas belajar normalisasi (dari simulasi)',
        'notes',
        '20 min read',
        'rdd_sim'
      ),
    ],
  },
  {
    id: 'se-1',
    subjectId: 'se',
    number: 1,
    title: 'Pengantar RPL (Materi 1–2)',
    summary:
      'Konsep RPL, sejarah, Pressman, model proses, CMM, Cleanroom, ISO 9000.',
    materials: [
      mat(
        'se-1-m1',
        'Cheat sheet Materi 1 dan 2',
        'notes',
        '25 min read',
        'se_12'
      ),
      mat(
        'se-1-m2',
        'Pembahasan kuis Materi 1–2',
        'exercise',
        '40 PG',
        'se_kuis12'
      ),
    ],
  },
  {
    id: 'se-2',
    subjectId: 'se',
    number: 2,
    title: 'Materi 3–4',
    summary: 'Ringkasan lanjut proses, kualitas, dan praktik RPL Materi 3–4.',
    materials: [
      mat(
        'se-2-m1',
        'Cheat sheet Materi 3 dan 4',
        'notes',
        '25 min read',
        'se_34'
      ),
      mat(
        'se-2-m2',
        'Pembahasan kuis Materi 3–4',
        'exercise',
        'kuis',
        'se_kuis34'
      ),
    ],
  },
  {
    id: 'se-3',
    subjectId: 'se',
    number: 3,
    title: 'Materi 5',
    summary: 'Rangkuman inti Materi 5 dan pembahasan soal mahasiswa.',
    materials: [
      mat(
        'se-3-m1',
        'Rangkuman inti Materi 5',
        'notes',
        '20 min read',
        'se_5'
      ),
      mat(
        'se-3-m2',
        'Pembahasan soal Materi 5',
        'exercise',
        'soal',
        'se_m5soal'
      ),
    ],
  },
  {
    id: 'se-4',
    subjectId: 'se',
    number: 4,
    title: 'Bab 6–9',
    summary:
      'Rangkuman detail dan pembahasan kuis Bab 6–7 serta Bab 8–9.',
    materials: [
      mat(
        'se-4-m1',
        'Rangkuman Bab 6–7',
        'notes',
        '30 min read',
        'se_67'
      ),
      mat(
        'se-4-m2',
        'Rangkuman Bab 8–9',
        'notes',
        '25 min read',
        'se_89'
      ),
      mat(
        'se-4-m3',
        'Pembahasan kuis Bab 6–7',
        'exercise',
        'kuis',
        'se_kuis67'
      ),
      mat(
        'se-4-m4',
        'Pembahasan kuis Bab 8–9',
        'exercise',
        'kuis',
        'se_kuis89'
      ),
    ],
  },
  {
    id: 'sql-1',
    subjectId: 'sql',
    number: 1,
    title: 'MySQL dan Laragon',
    summary:
      'Instalasi lingkungan Laragon, service MySQL, port 3306, dan antarmuka CLI/GUI.',
    materials: [
      mat(
        'sql-1-m1',
        'Bab 1 — MySQL Laragon (revisi)',
        'notes',
        '35 min read',
        'mysql_bab1'
      ),
    ],
  },
  {
    id: 'sql-2',
    subjectId: 'sql',
    number: 2,
    title: 'Creating dan Managing Databases/Tables',
    summary:
      'CREATE DATABASE/TABLE, tipe data, constraint, dan praktik DDL aman.',
    materials: [
      mat(
        'sql-2-m1',
        'Bab 2 — Creating dan Managing DB/Tables',
        'notes',
        '40 min read',
        'mysql_bab2'
      ),
      mat(
        'sql-2-m2',
        'Pembahasan kuis MySQL Bab 1–2',
        'exercise',
        'kuis',
        'mysql_kuis'
      ),
    ],
  },
];

const out = [];
out.push(`import type {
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
`);

out.push('export const chapters: Chapter[] = [');
for (const ch of chapters) {
  out.push('  {');
  out.push(`    id: '${ch.id}',`);
  out.push(`    subjectId: '${ch.subjectId}',`);
  out.push(`    number: ${ch.number},`);
  out.push(`    title: ${JSON.stringify(ch.title)},`);
  out.push(`    summary: ${JSON.stringify(ch.summary)},`);
  out.push('    progress: 0,');
  out.push('    materials: [');
  for (const m of ch.materials) out.push(emitMaterial(m) + ',');
  out.push('    ],');
  out.push('  },');
}
out.push('];');
out.push('');

out.push(`export const quizSets: QuizSet[] = [
  {
    id: 'quiz-idd-core',
    subjectId: 'idd',
    chapterId: 'idd-1',
    title: 'IDD Simulasi — Bagian 1 (Soal 1–15)',
    mcqs: [
${mcqBlock(iddQuizA, 'idd', 'idd-1', 'idd-a')}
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
${mcqBlock(iddQuizB, 'idd', 'idd-3', 'idd-b')}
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
${mcqBlock(rddQuiz, 'rdd', 'rdd-1', 'rdd-q')}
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
${mcqBlock(seM1.slice(0, 15), 'se', 'se-1', 'se-m1')}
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
${mcqBlock(seM2.slice(0, 15), 'se', 'se-1', 'se-m2')}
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
${mcqBlock(idd.slice(0, 12), 'sql', 'sql-1', 'sql-q')}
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
`);

out.push('export const flashcards: Flashcard[] = [');
for (const f of flashcards) {
  out.push(
    `  { id: '${f.id}', subjectId: '${f.subjectId}', front: ${JSON.stringify(f.front)}, back: ${JSON.stringify(f.back)} },`
  );
}
out.push('];');
out.push('');

const examQs = [
  ...idd.slice(0, 12).map((q, i) => ({ ...q, subjectId: 'idd', id: `ex-idd-${i + 1}` })),
  ...rdd.slice(0, 12).map((q, i) => ({ ...q, subjectId: 'rdd', id: `ex-rdd-${i + 1}` })),
  ...seM1.slice(0, 8).map((q, i) => ({ ...q, subjectId: 'se', id: `ex-se-${i + 1}` })),
  ...idd.slice(12, 18).map((q, i) => ({ ...q, subjectId: 'sql', id: `ex-sql-${i + 1}` })),
];

out.push('export const examBank: ExamQuestion[] = [');
for (const q of examQs) {
  const opts = q.options.map((o) => JSON.stringify(o)).join(', ');
  out.push(`  {
    id: '${q.id}',
    subjectId: '${q.subjectId}',
    question: ${JSON.stringify(q.question)},
    options: [${opts}],
    correctIndex: ${q.correctIndex},
    explanation: ${JSON.stringify(q.explanation)},
  },`);
}
out.push('];');
out.push('');

out.push(`export const recentActivity: RecentActivity[] = [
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
`);

fs.writeFileSync('lib/data.ts', out.join('\n'));
console.log('Wrote lib/data.ts bytes', fs.statSync('lib/data.ts').size);
