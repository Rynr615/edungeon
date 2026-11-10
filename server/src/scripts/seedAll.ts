// server/src/scripts/seedAll.ts
import { db } from "../config/firebase.js";
import { seedBadges } from "./seedBadges.js";
import { seedBattle } from "./seedBattle.js";
import { modul1Data } from "../data/modul/modul1_eksponen_logaritma.js";
import { modul2Data } from "../data/modul/modul2_barisan_deret.js";

const modul3Data = {
  id_modul: "modul_3",
  nama_modul: "Vektor",
  mata_pelajaran: "Matematika",
  urutan: 3,
  id_modul_prasyarat: "modul_2",
  ringkasan_rumus: ["\\vec{a} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}", "|\\vec{a}| = \\sqrt{x^2 + y^2}"],
  sub_bab: [
    {
      id_sub_bab: "sub_3_1",
      judul: "Pengertian Skalar dan Vektor",
      tujuan_pembelajaran: "Memahami besaran vektor dan skalar dalam geometri.",
      teks_penjelasan: "Vektor adalah besaran yang memiliki besar dan arah...",
      contoh_soal: [],
      video_id: "TODO_VIDEO_ID_VEKTOR_1",
      latihan_formatif: []
    }
  ]
};

const modul4Data = {
  id_modul: "modul_4",
  nama_modul: "Trigonometri",
  mata_pelajaran: "Matematika",
  urutan: 4,
  id_modul_prasyarat: "modul_3",
  ringkasan_rumus: ["\\sin \\alpha = \\frac{\\text{depan}}{\\text{miring}}"],
  sub_bab: [
    {
      id_sub_bab: "sub_4_1",
      judul: "Perbandingan Trigonometri Segitiga Siku-Siku",
      tujuan_pembelajaran: "Memahami rasio sin, cos, tan.",
      teks_penjelasan: "Trigonometri mempelajari hubungan sudut dan sisi segitiga...",
      contoh_soal: [],
      video_id: "TODO_VIDEO_ID_TRIGONOMETRI_1",
      latihan_formatif: []
    }
  ]
};

const modul5Data = {
  id_modul: "modul_5",
  nama_modul: "Sistem Persamaan dan Pertidaksamaan Linear",
  mata_pelajaran: "Matematika",
  urutan: 5,
  id_modul_prasyarat: "modul_4",
  ringkasan_rumus: ["a_1x + b_1y = c_1"],
  sub_bab: [
    {
      id_sub_bab: "sub_5_1",
      judul: "Pemodelan Matematika & SPLDV",
      tujuan_pembelajaran: "Menyelesaikan sistem persamaan linear dua variabel.",
      teks_penjelasan: "SPLDV dapat diselesaikan dengan metode eliminasi dan substitusi...",
      contoh_soal: [],
      video_id: "TODO_VIDEO_ID_SPLDV_1",
      latihan_formatif: []
    }
  ]
};

async function cleanAndSeed() {
  console.log("==================================================");
  console.log("   EDUNGEON MASTER SEED & CLEANUP (FASE 4)");
  console.log("   Target Firebase Project: edungeon-1e51c");
  console.log("==================================================\n");

  // 1. PEMBERSIHAN DATA USANG & DUPLIKAT
  console.log("[1/5] Membersihkan dokumen usang di tb_soal dan tb_badge...");

  // Hapus soal dengan ID acak (bukan berawalan 'battle_')
  const soalSnap = await db.collection("tb_soal").get();
  let deletedSoal = 0;
  const soalBatch = db.batch();
  for (const doc of soalSnap.docs) {
    if (!doc.id.startsWith("battle_")) {
      soalBatch.delete(doc.ref);
      deletedSoal++;
    }
  }
  if (deletedSoal > 0) {
    await soalBatch.commit();
    console.log(`      ✓ Menghapus ${deletedSoal} dokumen soal usang ber-ID acak dari seed lama.`);
  } else {
    console.log("      ✓ Tidak ada soal usang ber-ID acak.");
  }

  // Hapus badge lama dengan ID kode B01-B15 (menjaga slug resmi seperti 'the_journey_begins')
  const badgeSnap = await db.collection("tb_badge").get();
  let deletedBadges = 0;
  const badgeBatch = db.batch();
  for (const doc of badgeSnap.docs) {
    if (/^B\d{2}$/.test(doc.id)) {
      badgeBatch.delete(doc.ref);
      deletedBadges++;
    }
  }
  if (deletedBadges > 0) {
    await badgeBatch.commit();
    console.log(`      ✓ Menghapus ${deletedBadges} dokumen badge usang berkode B01-B15.`);
  } else {
    console.log("      ✓ Tidak ada badge berkode B01-B15.");
  }

  // 2. SEED 5 MODUL MATEMATIKA (tb_modul)
  console.log("\n[2/5] Menyusun 5 Modul Pembelajaran Matematika Kelas X (tb_modul)...");
  const modules = [modul1Data, modul2Data, modul3Data, modul4Data, modul5Data];
  for (const m of modules) {
    await db.collection("tb_modul").doc(m.id_modul).set(m, { merge: true });
    console.log(`      ✓ Modul ${m.id_modul}: ${m.nama_modul} tersimpan.`);
  }

  // 3. SEED 15 BADGE PENCAPAIAN (tb_badge)
  console.log("\n[3/5] Mendaftarkan 15 Master Badge Pencapaian (tb_badge)...");
  await seedBadges();

  // 4. SEED KARAKTER, KARTU BUFF, DAN SOAL BATTLE (tb_karakter, tb_kartu_buff, tb_soal)
  console.log("\n[4/5] Menginisialisasi Roguelike: 3 Class, 12 Kartu, dan 65 Soal...");
  await seedBattle();

  // 5. VERIFIKASI BACA KEMBALI
  console.log("\n[5/5] Memverifikasi data tersimpan di Firestore...");
  const collections = [
    { name: "tb_modul", expected: 5 },
    { name: "tb_karakter", expected: 3 },
    { name: "tb_kartu_buff", expected: 12 },
    { name: "tb_badge", expected: 15 },
    { name: "tb_soal", expected: 65 },
  ];

  let allMatches = true;
  for (const c of collections) {
    const snap = await db.collection(c.name).get();
    const match = snap.size === c.expected ? "✓ SESUAI" : `⚠ BEDA (ditemukan ${snap.size})`;
    if (snap.size !== c.expected) allMatches = false;
    console.log(`      Koleksi: ${c.name.padEnd(16)} | Target: ${String(c.expected).padStart(2)} | Real: ${String(snap.size).padStart(2)} Dokumen [${match}]`);
  }

  const userSnap = await db.collection("tb_user").get();
  console.log(`      Koleksi: tb_user          | Akun Siswa Tersimpan: ${userSnap.size} Dokumen (Utuh, tidak diubah)`);

  if (allMatches) {
    console.log("\n🎉 SELURUH DATA FIRESTORE TELAH 100% KONSISTEN & SIAP UNTUK PRESENTASI!");
  } else {
    console.warn("\n⚠ Periksa kembali jumlah dokumen yang belum sesuai.");
  }
}

cleanAndSeed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("FATAL ERROR seedAll:", err);
    process.exit(1);
  });
