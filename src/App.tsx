import React, { useState, useEffect, useMemo, useRef } from "react";
import { initializeApp } from "firebase/app";
import {
  getAnalytics,
  isSupported as isAnalyticsSupported,
} from "firebase/analytics";
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  collection,
} from "firebase/firestore";
import {
  School,
  Users,
  BookOpen,
  Award,
  FileSpreadsheet,
  Printer,
  Search,
  Settings,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Upload,
  Download,
  Plus,
  Trash2,
  Save,
  UserCheck,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Eye,
  X,
  Layers,
  Target,
  Calendar,
  FileText,
  RefreshCw,
  Info,
  Award as MedalIcon,
  Sliders,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  ChevronRight,
  Monitor,
  LogIn,
  LogOut,
  Lock,
  KeyRound,
  ArrowRight,
  Home,
  EyeOff,
  Building2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

// ============================================================================
// 1. INISIALISASI FIREBASE (PROJECT: manajemen-sekolah-c8a2a)
// ============================================================================
const firebaseConfig = {
  apiKey: "AIzaSyDZFd7bQovKmyHiuOP2GlzV7f6xqtUmNS4",
  authDomain: "manajemen-sekolah-c8a2a.firebaseapp.com",
  projectId: "manajemen-sekolah-c8a2a",
  storageBucket: "manajemen-sekolah-c8a2a.firebasestorage.app",
  messagingSenderId: "514308007115",
  appId: "1:514308007115:web:2fc3971f1818be0149674e",
  measurementId: "G-HMV56FK14S",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId =
  typeof __app_id !== "undefined" ? __app_id : "sim-ahbm-manajemen-sekolah";

let firebaseAnalytics = null;
if (typeof window !== "undefined") {
  isAnalyticsSupported()
    .then((supported) => {
      if (supported) {
        firebaseAnalytics = getAnalytics(app);
      }
    })
    .catch(() => {});
}

// ============================================================================
// 2. DATA DEFAULT & SEED REALISTIS (12 MAPEL, IDENTITAS SEKOLAH, LEGGER)
// ============================================================================
const DEFAULT_SCHOOL_PROFILE = {
  namaPemda: "PEMERINTAH KABUPATEN NUSANTARA",
  namaDinas: "DINAS PENDIDIKAN, PEMUDA DAN OLAHRAGA",
  namaSekolah: "SMP NEGERI 1 NUSANTARA",
  npsn: "20401288",
  nss: "201040201001",
  noTelp: "(0274) 551-890",
  email: "info@smpn1nusantara.sch.id",
  alamat: "Jl. Merdeka Pendidikan No. 45, Kec. Cendekia",
  urlLogoPemda: "",
  urlLogoSekolah: "",
  kepalaSekolahNama: "Dr. H. Ahmad Fauzi, M.Pd.",
  kepalaSekolahNip: "19720415 199802 1 003",
  tempatCetak: "Nusantara",
  tanggalCetak: "19 Desember 2026",
  targetSekolah: 82,
};

const DEFAULT_PERIODS = [
  {
    id: "2026_2027_Ganjil",
    tahunAjaran: "2026/2027",
    semester: "Ganjil",
    aktif: true,
  },
  {
    id: "2026_2027_Genap",
    tahunAjaran: "2026/2027",
    semester: "Genap",
    aktif: false,
  },
];

const DEFAULT_SUBJECTS = [
  {
    kodeMapel: "PAI",
    namaMapel: "Pendidikan Agama & Budi Pekerti",
    guruNama: "Ust. Hendra Wijaya, S.Ag.",
    guruNip: "19850110 201001 1 004",
    aktif: true,
  },
  {
    kodeMapel: "PPKN",
    namaMapel: "Pendidikan Pancasila",
    guruNama: "Dra. Siti Aminah, M.Pd.",
    guruNip: "19790322 200604 2 011",
    aktif: true,
  },
  {
    kodeMapel: "BIND",
    namaMapel: "Bahasa Indonesia",
    guruNama: "Rina Kusumawati, S.Pd.",
    guruNip: "19880714 201402 2 005",
    aktif: true,
  },
  {
    kodeMapel: "MTK",
    namaMapel: "Matematika",
    guruNama: "Budi Santoso, S.Pd., M.Si.",
    guruNip: "19831105 200902 1 007",
    aktif: true,
  },
  {
    kodeMapel: "IPA",
    namaMapel: "Ilmu Pengetahuan Alam (IPA)",
    guruNama: "Dr. Ratna Sari, M.Pd.",
    guruNip: "19810918 200801 2 009",
    aktif: true,
  },
  {
    kodeMapel: "IPS",
    namaMapel: "Ilmu Pengetahuan Sosial (IPS)",
    guruNama: "Dedi Kurniawan, S.Pd.",
    guruNip: "19860530 201101 1 006",
    aktif: true,
  },
  {
    kodeMapel: "BING",
    namaMapel: "Bahasa Inggris",
    guruNama: "Nadia Permata, S.Pd., M.Hum.",
    guruNip: "19900212 201503 2 008",
    aktif: true,
  },
  {
    kodeMapel: "SBK",
    namaMapel: "Seni Budaya & Prakarya",
    guruNama: "Galih Pratama, S.Sn.",
    guruNip: "19910825 201903 1 003",
    aktif: true,
  },
  {
    kodeMapel: "PJOK",
    namaMapel: "Pendidikan Jasmani & Kesehatan",
    guruNama: "Agus Setiawan, S.Or.",
    guruNip: "19871203 201402 1 002",
    aktif: true,
  },
  {
    kodeMapel: "INF",
    namaMapel: "Informatika",
    guruNama: "Rizky Ramadhan, S.Kom.",
    guruNip: "19930419 202012 1 005",
    aktif: true,
  },
  {
    kodeMapel: "BDAE",
    namaMapel: "Bahasa Daerah (Slot Cadangan 11)",
    guruNama: "Sri Wahyuni, S.Pd.",
    guruNip: "19840611 201001 2 014",
    aktif: true,
  },
  {
    kodeMapel: "BKAR",
    namaMapel: "Koding & AI (Slot Cadangan 12)",
    guruNama: "Fajar Nugroho, M.Kom.",
    guruNip: "19921008 201903 1 009",
    aktif: true,
  },
];

const DEFAULT_CLASSES = [
  {
    id: "7A",
    tingkat: "7",
    namaKelas: "7A",
    waliKelasNama: "Rina Kusumawati, S.Pd.",
    waliKelasNip: "19880714 201402 2 005",
  },
  {
    id: "7B",
    tingkat: "7",
    namaKelas: "7B",
    waliKelasNama: "Budi Santoso, S.Pd., M.Si.",
    waliKelasNip: "19831105 200902 1 007",
  },
  {
    id: "8A",
    tingkat: "8",
    namaKelas: "8A",
    waliKelasNama: "Dr. Ratna Sari, M.Pd.",
    waliKelasNip: "19810918 200801 2 009",
  },
  {
    id: "9A",
    tingkat: "9",
    namaKelas: "9A",
    waliKelasNama: "Nadia Permata, S.Pd., M.Hum.",
    waliKelasNip: "19900212 201503 2 008",
  },
];

const DEFAULT_ACCOUNTS = [
  {
    id: "acc-1",
    nama: "Admin Utama Sekolah",
    nip: "19800101 200501 1 001",
    role: "administrator",
    pin: "123456",
  },
  {
    id: "acc-2",
    nama: "Dr. H. Ahmad Fauzi, M.Pd.",
    nip: "19720415 199802 1 003",
    role: "Kepala Sekolah",
    pin: "123456",
  },
  {
    id: "acc-3",
    nama: "Rina Kusumawati, S.Pd.",
    nip: "19880714 201402 2 005",
    role: "Wali Kelas",
    pin: "123456",
  },
  {
    id: "acc-4",
    nama: "Budi Santoso, S.Pd., M.Si.",
    nip: "19831105 200902 1 007",
    role: "Guru",
    pin: "123456",
  },
  {
    id: "acc-5",
    nama: "Aisyah Putri Maharani",
    nip: "0091234501",
    role: "Siswa",
    pin: "123456",
  },
  {
    id: "acc-6",
    nama: "H. Bambang Sutrisno (Wali Aisyah)",
    nip: "0091234501",
    role: "Orangtua",
    pin: "123456",
  },
];

function buildDefaultKKTP() {
  const map = {};
  ["7", "8", "9"].forEach((tingkat) => {
    DEFAULT_SUBJECTS.forEach((s) => {
      const base = tingkat === "7" ? 75 : tingkat === "8" ? 76 : 78;
      const offset =
        s.kodeMapel === "MTK" || s.kodeMapel === "IPA"
          ? -2
          : s.kodeMapel === "PAI" || s.kodeMapel === "PJOK"
          ? 3
          : 0;
      map[`${tingkat}_${s.kodeMapel}`] = {
        id: `${tingkat}_${s.kodeMapel}`,
        tingkat,
        kodeMapel: s.kodeMapel,
        kktp: base + offset,
      };
    });
  });
  return map;
}

const SAMPLE_STUDENTS_SEED = [
  // Kelas 7A
  {
    nisn: "0091234501",
    nama: "Aisyah Putri Maharani",
    jk: "P",
    kelas: "7A",
    nilai: {
      PAI: 92,
      PPKN: 88,
      BIND: 90,
      MTK: 86,
      IPA: 89,
      IPS: 87,
      BING: 91,
      SBK: 88,
      PJOK: 85,
      INF: 93,
      BDAE: 86,
      BKAR: 90,
    },
  },
  {
    nisn: "0091234502",
    nama: "Muhammad Rafa Alfarizi",
    jk: "L",
    kelas: "7A",
    nilai: {
      PAI: 86,
      PPKN: 82,
      BIND: 80,
      MTK: 91,
      IPA: 88,
      IPS: 81,
      BING: 84,
      SBK: 79,
      PJOK: 90,
      INF: 92,
      BDAE: 78,
      BKAR: 89,
    },
  },
  {
    nisn: "0091234503",
    nama: "Nabila Khairunnisa",
    jk: "P",
    kelas: "7A",
    nilai: {
      PAI: 90,
      PPKN: 87,
      BIND: 89,
      MTK: 79,
      IPA: 83,
      IPS: 86,
      BING: 88,
      SBK: 91,
      PJOK: 84,
      INF: 85,
      BDAE: 88,
      BKAR: 84,
    },
  },
  {
    nisn: "0091234504",
    nama: "Dimas Prakoso",
    jk: "L",
    kelas: "7A",
    nilai: {
      PAI: 78,
      PPKN: 76,
      BIND: 75,
      MTK: 68,
      IPA: 71,
      IPS: 77,
      BING: 74,
      SBK: 80,
      PJOK: 88,
      INF: 81,
      BDAE: 75,
      BKAR: 79,
    },
  },
  {
    nisn: "0091234505",
    nama: "Zahra Amelia",
    jk: "P",
    kelas: "7A",
    nilai: {
      PAI: 88,
      PPKN: 85,
      BIND: 87,
      MTK: 82,
      IPA: 84,
      IPS: 85,
      BING: 86,
      SBK: 89,
      PJOK: 83,
      INF: 87,
      BDAE: 84,
      BKAR: 85,
    },
  },
  {
    nisn: "0091234506",
    nama: "Reza Aditya Pratama",
    jk: "L",
    kelas: "7A",
    nilai: {
      PAI: 81,
      PPKN: 79,
      BIND: 77,
      MTK: 72,
      IPA: 74,
      IPS: 80,
      BING: 76,
      SBK: 82,
      PJOK: 89,
      INF: 84,
      BDAE: 76,
      BKAR: 80,
    },
  },
  // Kelas 7B
  {
    nisn: "0091234507",
    nama: "Keisha Azzahra",
    jk: "P",
    kelas: "7B",
    nilai: {
      PAI: 94,
      PPKN: 90,
      BIND: 92,
      MTK: 89,
      IPA: 91,
      IPS: 89,
      BING: 93,
      SBK: 90,
      PJOK: 87,
      INF: 94,
      BDAE: 88,
      BKAR: 92,
    },
  },
  {
    nisn: "0091234508",
    nama: "Farhan Hakim",
    jk: "L",
    kelas: "7B",
    nilai: {
      PAI: 84,
      PPKN: 81,
      BIND: 79,
      MTK: 85,
      IPA: 82,
      IPS: 80,
      BING: 81,
      SBK: 78,
      PJOK: 91,
      INF: 88,
      BDAE: 77,
      BKAR: 86,
    },
  },
  {
    nisn: "0091234509",
    nama: "Salsa Bila Rahma",
    jk: "P",
    kelas: "7B",
    nilai: {
      PAI: 87,
      PPKN: 84,
      BIND: 86,
      MTK: 76,
      IPA: 80,
      IPS: 84,
      BING: 85,
      SBK: 88,
      PJOK: 82,
      INF: 83,
      BDAE: 85,
      BKAR: 81,
    },
  },
  {
    nisn: "0091234510",
    nama: "Bagas Saputra",
    jk: "L",
    kelas: "7B",
    nilai: {
      PAI: 76,
      PPKN: 74,
      BIND: 73,
      MTK: 65,
      IPA: 69,
      IPS: 74,
      BING: 70,
      SBK: 78,
      PJOK: 86,
      INF: 77,
      BDAE: 74,
      BKAR: 75,
    },
  },
  // Kelas 8A
  {
    nisn: "0081234501",
    nama: "Clarissa Putri Wijaya",
    jk: "P",
    kelas: "8A",
    nilai: {
      PAI: 91,
      PPKN: 89,
      BIND: 91,
      MTK: 88,
      IPA: 90,
      IPS: 88,
      BING: 92,
      SBK: 87,
      PJOK: 85,
      INF: 91,
      BDAE: 86,
      BKAR: 89,
    },
  },
  {
    nisn: "0081234502",
    nama: "Raka Mahendra",
    jk: "L",
    kelas: "8A",
    nilai: {
      PAI: 83,
      PPKN: 80,
      BIND: 79,
      MTK: 84,
      IPA: 83,
      IPS: 81,
      BING: 82,
      SBK: 80,
      PJOK: 89,
      INF: 87,
      BDAE: 79,
      BKAR: 85,
    },
  },
  {
    nisn: "0081234503",
    nama: "Intan Permatasari",
    jk: "P",
    kelas: "8A",
    nilai: {
      PAI: 86,
      PPKN: 85,
      BIND: 88,
      MTK: 74,
      IPA: 78,
      IPS: 84,
      BING: 86,
      SBK: 90,
      PJOK: 83,
      INF: 84,
      BDAE: 87,
      BKAR: 82,
    },
  },
  {
    nisn: "0081234504",
    nama: "Ilham Ramadhan",
    jk: "L",
    kelas: "8A",
    nilai: {
      PAI: 79,
      PPKN: 77,
      BIND: 76,
      MTK: 70,
      IPA: 73,
      IPS: 76,
      BING: 75,
      SBK: 81,
      PJOK: 87,
      INF: 80,
      BDAE: 76,
      BKAR: 78,
    },
  },
  // Kelas 9A
  {
    nisn: "0071234501",
    nama: "Naufal Zaki Pratama",
    jk: "L",
    kelas: "9A",
    nilai: {
      PAI: 93,
      PPKN: 90,
      BIND: 89,
      MTK: 94,
      IPA: 92,
      IPS: 89,
      BING: 91,
      SBK: 86,
      PJOK: 89,
      INF: 95,
      BDAE: 85,
      BKAR: 93,
    },
  },
  {
    nisn: "0071234502",
    nama: "Aulia Rahmadani",
    jk: "P",
    kelas: "9A",
    nilai: {
      PAI: 91,
      PPKN: 88,
      BIND: 92,
      MTK: 85,
      IPA: 88,
      IPS: 90,
      BING: 90,
      SBK: 91,
      PJOK: 86,
      INF: 89,
      BDAE: 89,
      BKAR: 88,
    },
  },
  {
    nisn: "0071234503",
    nama: "Yoga Pratama",
    jk: "L",
    kelas: "9A",
    nilai: {
      PAI: 82,
      PPKN: 79,
      BIND: 78,
      MTK: 75,
      IPA: 76,
      IPS: 80,
      BING: 77,
      SBK: 83,
      PJOK: 90,
      INF: 84,
      BDAE: 78,
      BKAR: 81,
    },
  },
];

// ============================================================================
// 3. MESIN ANALISIS STATISTIK, KETUNTASAN KKTP & PEMERINGKATAN (FLOWCHART CORE)
// ============================================================================
function hitungStatistikMapel(daftarNilai, kktp = 75) {
  const valid = daftarNilai.filter(
    (n) => typeof n === "number" && !Number.isNaN(n)
  );
  const n = valid.length;

  if (n === 0) {
    return {
      jumlahSiswa: 0,
      rataRata: 0,
      tertinggi: 0,
      terendah: 0,
      simpanganBaku: 0,
      jumlahTuntas: 0,
      jumlahBelumTuntas: 0,
      persenKetuntasan: 0,
    };
  }

  const total = valid.reduce((acc, val) => acc + val, 0);
  const rataRata = total / n;
  const tertinggi = Math.max(...valid);
  const terendah = Math.min(...valid);

  // Simpangan Baku Populasi
  const varians =
    valid.reduce((acc, val) => acc + Math.pow(val - rataRata, 2), 0) / n;
  const simpanganBaku = Math.sqrt(varians);

  const jumlahTuntas = valid.filter((val) => val >= kktp).length;
  const jumlahBelumTuntas = n - jumlahTuntas;
  const persenKetuntasan = (jumlahTuntas / n) * 100;

  return {
    jumlahSiswa: n,
    rataRata: Number(rataRata.toFixed(2)),
    tertinggi,
    terendah,
    simpanganBaku: Number(simpanganBaku.toFixed(2)),
    jumlahTuntas,
    jumlahBelumTuntas,
    persenKetuntasan: Number(persenKetuntasan.toFixed(1)),
  };
}

function beriPeringkat(items, getScore) {
  const sorted = [...items].sort((a, b) => getScore(b) - getScore(a));
  const rankMap = new Map();

  sorted.forEach((item, index) => {
    const score = getScore(item);
    if (index > 0 && score === getScore(sorted[index - 1])) {
      rankMap.set(item.nisn, rankMap.get(sorted[index - 1].nisn));
    } else {
      rankMap.set(item.nisn, index + 1);
    }
  });

  return rankMap;
}

function prosesSeluruhAnalitik(
  students,
  classes,
  subjects,
  kktpRecords,
  targetSekolah = 82
) {
  const classToTingkat = {};
  classes.forEach((c) => {
    classToTingkat[c.namaKelas] = c.tingkat;
  });

  // Lengkapi data tingkat & rata-rata tiap siswa
  const enrichedStudents = students.map((s) => {
    const tingkat =
      classToTingkat[s.kelas] || s.kelas?.replace(/[^0-9]/g, "") || "7";
    let totalNilai = 0;
    let countMapel = 0;
    let jumlahTuntas = 0;

    subjects.forEach((subj) => {
      const val = Number(s.nilai?.[subj.kodeMapel]);
      if (
        !Number.isNaN(val) &&
        s.nilai?.[subj.kodeMapel] !== undefined &&
        s.nilai?.[subj.kodeMapel] !== ""
      ) {
        totalNilai += val;
        countMapel += 1;
        const kktpVal = kktpRecords[`${tingkat}_${subj.kodeMapel}`]?.kktp ?? 75;
        if (val >= kktpVal) jumlahTuntas += 1;
      }
    });

    const rataRata =
      countMapel > 0 ? Number((totalNilai / countMapel).toFixed(2)) : 0;

    return {
      ...s,
      tingkat,
      totalNilai,
      rataRata,
      jumlahTuntas,
      totalMapel: subjects.length,
      peringkatMapelKelas: {},
      peringkatMapelTingkatan: {},
      peringkatRataKelas: 0,
      totalSiswaKelas: 0,
      peringkatRataTingkatan: 0,
      totalSiswaTingkatan: 0,
    };
  });

  // Kelompokkan per Kelas dan per Tingkatan Kelas
  const byKelas = {};
  const byTingkatan = {};

  enrichedStudents.forEach((s) => {
    byKelas[s.kelas] = byKelas[s.kelas] || [];
    byKelas[s.kelas].push(s);

    byTingkatan[s.tingkat] = byTingkatan[s.tingkat] || [];
    byTingkatan[s.tingkat].push(s);
  });

  // Hitung Peringkat Rata-rata Umum (Kelas & Tingkatan)
  Object.entries(byKelas).forEach(([kelasName, list]) => {
    const rMap = beriPeringkat(list, (x) => x.rataRata);
    list.forEach((s) => {
      s.peringkatRataKelas = rMap.get(s.nisn) || 1;
      s.totalSiswaKelas = list.length;
    });
  });

  Object.entries(byTingkatan).forEach(([tingkatName, list]) => {
    const rMap = beriPeringkat(list, (x) => x.rataRata);
    list.forEach((s) => {
      s.peringkatRataTingkatan = rMap.get(s.nisn) || 1;
      s.totalSiswaTingkatan = list.length;
    });
  });

  // Hitung Peringkat Per Mata Pelajaran (Kelas & Tingkatan)
  subjects.forEach((subj) => {
    const kode = subj.kodeMapel;

    Object.values(byKelas).forEach((list) => {
      const rMap = beriPeringkat(list, (x) => Number(x.nilai?.[kode] ?? -1));
      list.forEach((s) => {
        s.peringkatMapelKelas[kode] = rMap.get(s.nisn) || 1;
      });
    });

    Object.values(byTingkatan).forEach((list) => {
      const rMap = beriPeringkat(list, (x) => Number(x.nilai?.[kode] ?? -1));
      list.forEach((s) => {
        s.peringkatMapelTingkatan[kode] = rMap.get(s.nisn) || 1;
      });
    });
  });

  // Analisis Kualitas Pembelajaran Per Mata Pelajaran (Klasikal 1 Sekolah)
  const mutuPerMapel = subjects.map((subj) => {
    const kode = subj.kodeMapel;
    const nilaiList = enrichedStudents.map((s) => Number(s.nilai?.[kode]));
    // Hitung rata-rata KKTP lintas tingkatan untuk mapel ini
    const kktpValues = ["7", "8", "9"]
      .map((t) => kktpRecords[`${t}_${kode}`]?.kktp)
      .filter((v) => typeof v === "number");
    const avgKktp =
      kktpValues.length > 0
        ? Math.round(kktpValues.reduce((a, b) => a + b, 0) / kktpValues.length)
        : 75;

    // Evaluasi ketuntasan tiap siswa terhadap KKTP tingkatannya masing-masing
    const validStudents = enrichedStudents.filter(
      (s) =>
        typeof s.nilai?.[kode] === "number" && !Number.isNaN(s.nilai?.[kode])
    );
    const stats = hitungStatistikMapel(nilaiList, avgKktp);

    const tuntasSesuaiTingkat = validStudents.filter((s) => {
      const kktpTingkat = kktpRecords[`${s.tingkat}_${kode}`]?.kktp ?? avgKktp;
      return s.nilai[kode] >= kktpTingkat;
    }).length;

    const persenKetuntasanAktual =
      validStudents.length > 0
        ? Number(
            ((tuntasSesuaiTingkat / validStudents.length) * 100).toFixed(1)
          )
        : 0;

    let statusMutu = "Perlu Intervensi";
    if (stats.rataRata >= targetSekolah && persenKetuntasanAktual >= 85) {
      statusMutu = "Sangat Baik (Melampaui Target)";
    } else if (stats.rataRata >= avgKktp) {
      statusMutu = "Baik (Memenuhi KKTP)";
    }

    return {
      kodeMapel: kode,
      namaMapel: subj.namaMapel,
      guruNama: subj.guruNama || "-",
      guruNip: subj.guruNip || "-",
      kktp: avgKktp,
      ...stats,
      jumlahTuntas: tuntasSesuaiTingkat,
      jumlahBelumTuntas: validStudents.length - tuntasSesuaiTingkat,
      persenKetuntasan: persenKetuntasanAktual,
      statusMutu,
    };
  });

  // Statistik Klasikal 1 Sekolah
  const rataKlasikalSekolah =
    mutuPerMapel.length > 0
      ? Number(
          (
            mutuPerMapel.reduce((acc, m) => acc + m.rataRata, 0) /
            mutuPerMapel.length
          ).toFixed(2)
        )
      : 0;

  const rataKetuntasanSekolah =
    mutuPerMapel.length > 0
      ? Number(
          (
            mutuPerMapel.reduce((acc, m) => acc + m.persenKetuntasan, 0) /
            mutuPerMapel.length
          ).toFixed(1)
        )
      : 0;

  return {
    students: enrichedStudents,
    byKelas,
    byTingkatan,
    mutuPerMapel,
    rataKlasikalSekolah,
    rataKetuntasanSekolah,
  };
}

// ============================================================================
// 4. KOMPONEN PENDUKUNG UI (LOGO SEKOLAH SVG, BADGE, TOAST)
// ============================================================================
function DefaultEmblem({ type = "pemda", url }) {
  const [imgError, setImgError] = useState(false);

  if (url && !imgError) {
    return (
      <img
        src={url}
        alt={`Logo ${type}`}
        onError={() => setImgError(true)}
        className="w-16 h-16 object-contain"
      />
    );
  }

  return (
    <div className="w-16 h-16 rounded-xl bg-indigo-50 border-2 border-indigo-200 flex flex-col items-center justify-center text-indigo-700 shrink-0">
      {type === "pemda" ? (
        <ShieldCheck className="w-8 h-8" />
      ) : (
        <School className="w-8 h-8" />
      )}
      <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">
        {type === "pemda" ? "PEMDA" : "SEKOLAH"}
      </span>
    </div>
  );
}

// ============================================================================
// 5. KOMPONEN UTAMA APLIKASI (SIM-AHBM)
// ============================================================================
export default function App() {
  // Auth & Database State
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [toast, setToast] = useState(null);

  // Navigasi Role & Sub-tab sesuai Flowchart
  // Role: 'portal_utama' | 'login' | 'public_nis' | 'administrator' | 'wali_kelas' | 'guru' | 'kepala_sekolah'
  const [activeRole, setActiveRole] = useState("portal_utama");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [initialPublicNis, setInitialPublicNis] = useState("0091234501");
  const [adminSubTab, setAdminSubTab] = useState("identitas");
  const [waliMode, setWaliMode] = useState("legger");
  const [kepsekTab, setKepsekTab] = useState("klasikal_sekolah");
  const [activePeriodId, setActivePeriodId] = useState("2026_2027_Ganjil");

  // State Multi-Platform (Collapsible Sidebar, Mobile Drawer, Mode PID Layar Besar)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isPidMode, setIsPidMode] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState("administrator");

  // Aktifkan skala antarmuka besar untuk PID (Panel Interaktif Digital)
  useEffect(() => {
    document.documentElement.classList.toggle("pid-mode", isPidMode);
    return () => {
      document.documentElement.classList.remove("pid-mode");
    };
  }, [isPidMode]);

  // Master Data State (Sinkron dengan Firestore / Fallback In-Memory)
  const [schoolProfile, setSchoolProfile] = useState(DEFAULT_SCHOOL_PROFILE);
  const [periods, setPeriods] = useState(DEFAULT_PERIODS);
  const [classes, setClasses] = useState(DEFAULT_CLASSES);
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS);
  const [kktpMap, setKktpMap] = useState(() => buildDefaultKKTP());
  const [accounts, setAccounts] = useState(DEFAULT_ACCOUNTS);
  const [students, setStudents] = useState(SAMPLE_STUDENTS_SEED);

  const hasCheckedSeedRef = useRef(false);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3600);
  };

  // --------------------------------------------------------------------------
  // A. FIREBASE AUTHENTICATION (RULE 3: AUTH FIRST)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (
          typeof __initial_auth_token !== "undefined" &&
          __initial_auth_token
        ) {
          try {
            await signInWithCustomToken(auth, __initial_auth_token);
          } catch {
            await signInAnonymously(auth);
          }
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        setAuthError(err?.message || "Autentikasi Firebase belum aktif");
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) setAuthError(null);
    });
    return () => unsubscribe();
  }, []);

  // --------------------------------------------------------------------------
  // B. REALTIME FIRESTORE LISTENERS (RULE 1 & RULE 2)
  // --------------------------------------------------------------------------
  useEffect(() => {
    if (!user || !db) return;

    const baseCol = (colName) =>
      collection(db, "artifacts", appId, "public", "data", colName);

    // 1. Profil Sekolah
    const unsubProfile = onSnapshot(
      doc(
        db,
        "artifacts",
        appId,
        "public",
        "data",
        "sim_ahbm_meta",
        "school_profile"
      ),
      (snap) => {
        if (snap.exists()) {
          setSchoolProfile((prev) => ({ ...prev, ...snap.data() }));
        } else if (!hasCheckedSeedRef.current) {
          hasCheckedSeedRef.current = true;
          seedInitialDataToFirestore();
        }
      },
      () => {}
    );

    // 2. Periode Akademik (Root Data)
    const unsubPeriods = onSnapshot(
      baseCol("sim_ahbm_periods"),
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setPeriods(list);
        }
      },
      () => {}
    );

    // 3. Data Kelas & Mapping Wali Kelas
    const unsubClasses = onSnapshot(
      baseCol("sim_ahbm_classes"),
      (snap) => {
        if (!snap.empty) {
          setClasses(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      },
      () => {}
    );

    // 4. Data 12 Mata Pelajaran
    const unsubSubjects = onSnapshot(
      baseCol("sim_ahbm_subjects"),
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          list.sort((a, b) => (a.urutan ?? 99) - (b.urutan ?? 99));
          setSubjects(list);
        }
      },
      () => {}
    );

    // 5. Data KKTP
    const unsubKktp = onSnapshot(
      baseCol("sim_ahbm_kktp"),
      (snap) => {
        if (!snap.empty) {
          const nextMap = {};
          snap.docs.forEach((d) => {
            nextMap[d.id] = { id: d.id, ...d.data() };
          });
          setKktpMap((prev) => ({ ...prev, ...nextMap }));
        }
      },
      () => {}
    );

    // 6. Data Akun
    const unsubAccounts = onSnapshot(
      baseCol("sim_ahbm_accounts"),
      (snap) => {
        if (!snap.empty) {
          setAccounts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      },
      () => {}
    );

    return () => {
      unsubProfile();
      unsubPeriods();
      unsubClasses();
      unsubSubjects();
      unsubKktp();
      unsubAccounts();
    };
  }, [user]);

  // Listener Data Legger Siswa (Scoped berdasarkan Parent/Root Period ID)
  useEffect(() => {
    if (!user || !db || !activePeriodId) return;

    const leggersCol = collection(
      db,
      "artifacts",
      appId,
      "public",
      "data",
      `sim_ahbm_leggers_${activePeriodId}`
    );

    const unsubLeggers = onSnapshot(
      leggersCol,
      (snap) => {
        if (!snap.empty) {
          setStudents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        } else if (activePeriodId === "2026_2027_Ganjil") {
          setStudents(SAMPLE_STUDENTS_SEED);
        } else {
          setStudents([]);
        }
      },
      () => {}
    );

    return () => unsubLeggers();
  }, [user, activePeriodId]);

  // Seed Data Awal ke Firestore agar langsung siap dipakai
  const seedInitialDataToFirestore = async () => {
    if (!user || !db) {
      setSchoolProfile(DEFAULT_SCHOOL_PROFILE);
      setPeriods(DEFAULT_PERIODS);
      setClasses(DEFAULT_CLASSES);
      setSubjects(DEFAULT_SUBJECTS);
      setKktpMap(buildDefaultKKTP());
      setAccounts(DEFAULT_ACCOUNTS);
      setStudents(SAMPLE_STUDENTS_SEED);
      showToast("Data sampel SIM-AHBM dimuat ke memori.");
      return;
    }

    setIsSyncing(true);
    try {
      await setDoc(
        doc(
          db,
          "artifacts",
          appId,
          "public",
          "data",
          "sim_ahbm_meta",
          "school_profile"
        ),
        DEFAULT_SCHOOL_PROFILE
      );
      for (const p of DEFAULT_PERIODS) {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_periods",
            p.id
          ),
          p
        );
      }
      for (const c of DEFAULT_CLASSES) {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_classes",
            c.id
          ),
          c
        );
      }
      for (let i = 0; i < DEFAULT_SUBJECTS.length; i++) {
        const s = DEFAULT_SUBJECTS[i];
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_subjects",
            s.kodeMapel
          ),
          { ...s, urutan: i + 1 }
        );
      }
      const defKktp = buildDefaultKKTP();
      for (const [kId, kVal] of Object.entries(defKktp)) {
        await setDoc(
          doc(db, "artifacts", appId, "public", "data", "sim_ahbm_kktp", kId),
          kVal
        );
      }
      for (const acc of DEFAULT_ACCOUNTS) {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_accounts",
            acc.id
          ),
          acc
        );
      }
      for (const st of SAMPLE_STUDENTS_SEED) {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_leggers_2026_2027_Ganjil",
            st.nisn
          ),
          st
        );
      }
      showToast("Database SIM-AHBM berhasil disinkronkan dengan data awal!");
    } catch (e) {
      showToast(
        "Menggunakan mode lokal (sinkronisasi cloud tertunda).",
        "info"
      );
    } finally {
      setIsSyncing(false);
    }
  };

  // --------------------------------------------------------------------------
  // C. KALKULASI OTOMATIS SELURUH ANALITIK (FLOWCHART: PROSES SISTEM)
  // --------------------------------------------------------------------------
  // Hanya memproses mata pelajaran yang berstatus Aktif (dari maksimal 12 slot)
  const activeSubjects = useMemo(
    () => subjects.filter((s) => s.aktif !== false),
    [subjects]
  );

  const analytics = useMemo(() => {
    return prosesSeluruhAnalitik(
      students,
      classes,
      activeSubjects,
      kktpMap,
      Number(schoolProfile.targetSekolah) || 82
    );
  }, [students, classes, activeSubjects, kktpMap, schoolProfile.targetSekolah]);

  const activePeriodObj = useMemo(() => {
    return (
      periods.find((p) => p.id === activePeriodId) || {
        id: activePeriodId,
        tahunAjaran: "2026/2027",
        semester: "Ganjil",
      }
    );
  }, [periods, activePeriodId]);

  // --------------------------------------------------------------------------
  // D. HANDLER MUTASI DATA (ADMIN & WALI KELAS)
  // --------------------------------------------------------------------------
  const handleSaveSchoolProfile = async (updatedProfile) => {
    setSchoolProfile(updatedProfile);
    if (user && db) {
      try {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_meta",
            "school_profile"
          ),
          updatedProfile
        );
      } catch (err) {}
    }
    showToast(
      "Identitas Sekolah, Kepala Sekolah & Data Cetak berhasil disimpan."
    );
  };

  const handleAddPeriod = async (tahunAjaran, semester) => {
    const id = `${tahunAjaran.replace(/\//g, "_")}_${semester}`;
    const newPeriod = { id, tahunAjaran, semester, aktif: false };
    setPeriods((prev) => {
      const exists = prev.some((p) => p.id === id);
      return exists ? prev : [...prev, newPeriod];
    });
    setActivePeriodId(id);
    if (user && db) {
      try {
        await setDoc(
          doc(db, "artifacts", appId, "public", "data", "sim_ahbm_periods", id),
          newPeriod
        );
      } catch (err) {}
    }
    showToast(
      `Periode Akademik ${tahunAjaran} (${semester}) ditambahkan & diaktifkan.`
    );
  };

  const handleSaveClass = async (classObj) => {
    setClasses((prev) => {
      const idx = prev.findIndex((c) => c.id === classObj.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = classObj;
        return copy;
      }
      return [...prev, classObj];
    });
    if (user && db) {
      try {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_classes",
            classObj.id
          ),
          classObj
        );
      } catch (err) {}
    }
    showToast(
      `Data Kelas ${classObj.namaKelas} & Mapping Wali Kelas disimpan.`
    );
  };

  const handleDeleteClass = async (classId) => {
    setClasses((prev) => prev.filter((c) => c.id !== classId));
    if (user && db) {
      try {
        await deleteDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_classes",
            classId
          )
        );
      } catch (err) {}
    }
    showToast(`Kelas ${classId} dihapus.`);
  };

  const handleSaveSubject = async (subjObj) => {
    setSubjects((prev) => {
      const idx = prev.findIndex((s) => s.kodeMapel === subjObj.kodeMapel);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = subjObj;
        return copy;
      }
      if (prev.length >= 12) return prev;
      return [
        ...prev,
        { ...subjObj, urutan: prev.length + 1, aktif: subjObj.aktif ?? true },
      ];
    });
    if (user && db) {
      try {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_subjects",
            subjObj.kodeMapel
          ),
          subjObj
        );
      } catch (err) {}
    }
    showToast(
      `Slot Mapel ${subjObj.namaMapel} (${
        subjObj.aktif === false ? "Cadangan/Nonaktif" : "Aktif"
      }) disimpan.`
    );
  };

  const handleBulkToggleSubjects = async (activeCount) => {
    const updated = subjects.map((s, idx) => ({
      ...s,
      aktif: idx < activeCount,
    }));
    setSubjects(updated);
    if (user && db) {
      try {
        for (const item of updated) {
          await setDoc(
            doc(
              db,
              "artifacts",
              appId,
              "public",
              "data",
              "sim_ahbm_subjects",
              item.kodeMapel
            ),
            item
          );
        }
      } catch (err) {}
    }
    showToast(
      `Konfigurasi diperbarui: ${Math.min(
        activeCount,
        updated.length
      )} mapel aktif, sisanya cadangan.`
    );
  };

  const handleSaveKktp = async (tingkat, kodeMapel, kktpVal) => {
    const id = `${tingkat}_${kodeMapel}`;
    const record = { id, tingkat, kodeMapel, kktp: Number(kktpVal) };
    setKktpMap((prev) => ({ ...prev, [id]: record }));
    if (user && db) {
      try {
        await setDoc(
          doc(db, "artifacts", appId, "public", "data", "sim_ahbm_kktp", id),
          record
        );
      } catch (err) {}
    }
    showToast(`KKTP ${kodeMapel} (Tingkat ${tingkat}) disimpan: ${kktpVal}`);
  };

  const handleSaveAccount = async (accObj) => {
    setAccounts((prev) => {
      const idx = prev.findIndex((a) => a.id === accObj.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = accObj;
        return copy;
      }
      return [...prev, accObj];
    });
    if (user && db) {
      try {
        await setDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_accounts",
            accObj.id
          ),
          accObj
        );
      } catch (err) {}
    }
    showToast(`Akun ${accObj.nama} (${accObj.role}) berhasil disimpan.`);
  };

  const handleDeleteAccount = async (accId) => {
    setAccounts((prev) => prev.filter((a) => a.id !== accId));
    if (user && db) {
      try {
        await deleteDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "sim_ahbm_accounts",
            accId
          )
        );
      } catch (err) {}
    }
    showToast("Akun dihapus.");
  };

  const handleUpsertStudents = async (newStudentList) => {
    setStudents((prev) => {
      const map = new Map(prev.map((s) => [s.nisn, s]));
      newStudentList.forEach((ns) => {
        map.set(ns.nisn, ns);
      });
      return Array.from(map.values());
    });

    if (user && db) {
      setIsSyncing(true);
      try {
        for (const st of newStudentList) {
          await setDoc(
            doc(
              db,
              "artifacts",
              appId,
              "public",
              "data",
              `sim_ahbm_leggers_${activePeriodId}`,
              st.nisn
            ),
            st
          );
        }
      } catch (err) {}
      setIsSyncing(false);
    }
    showToast(
      `${newStudentList.length} data legger murid berhasil disimpan ke database.`
    );
  };

  const handleDeleteStudent = async (nisn) => {
    setStudents((prev) => prev.filter((s) => s.nisn !== nisn));
    if (user && db) {
      try {
        await deleteDoc(
          doc(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            `sim_ahbm_leggers_${activePeriodId}`,
            nisn
          )
        );
      } catch (err) {}
    }
    showToast(`Data murid NISN ${nisn} dihapus dari legger.`);
  };

  // Struktur Navigasi Sidebar sesuai Alur Flowchart SIM-AHBM
  const navGroups = [
    {
      groupTitle: "Beranda & Layanan Publik",
      items: [
        {
          id: "portal_utama",
          label: "Portal Utama Sekolah",
          shortLabel: "Beranda",
          icon: Home,
        },
        {
          id: "public_nis",
          label: "Cek Capaian (Input NIS)",
          shortLabel: "Cek NIS",
          icon: Search,
          badge: "Publik",
        },
      ],
    },
    {
      groupTitle: "Input Data Flowchart",
      items: [
        {
          id: "administrator",
          label: "Administrator Sekolah",
          shortLabel: "Admin",
          icon: Settings,
          requiredRole: "administrator",
          children: [
            { id: "identitas", label: "Identitas, Kepsek & Target" },
            { id: "akademik", label: "Data Akademik (Root)" },
            { id: "kelas", label: "Kelas & Mapping Wali" },
            { id: "mapel", label: "Data 12 Mata Pelajaran" },
            { id: "kktp", label: "Data KKTP Per Tingkat" },
            { id: "akun", label: "Data Akun (6 Role)" },
          ],
        },
        {
          id: "wali_kelas",
          label: "Wali Kelas",
          shortLabel: "Wali Kelas",
          icon: FileSpreadsheet,
          requiredRole: "wali_kelas",
          children: [
            { id: "legger", label: "Import & Kelola Legger" },
            { id: "cetak_rapor", label: "Cetak Rapor Capaian" },
          ],
        },
      ],
    },
    {
      groupTitle: "Output & Evaluasi Mutu",
      items: [
        {
          id: "guru",
          label: "Guru Mata Pelajaran",
          shortLabel: "Guru Mapel",
          icon: BookOpen,
          requiredRole: "guru",
        },
        {
          id: "kepala_sekolah",
          label: "Kepala Sekolah",
          shortLabel: "Kepsek",
          icon: BarChart3,
          requiredRole: "kepala_sekolah",
          children: [
            { id: "klasikal_sekolah", label: "Mutu Mapel & Klasikal" },
            { id: "detail_rekap_nilai", label: "Detail Rekap Nilai" },
          ],
        },
      ],
    },
  ];

  const handleSelectNav = (roleId, subId = null) => {
    const protectedRoles = [
      "administrator",
      "wali_kelas",
      "guru",
      "kepala_sekolah",
    ];
    if (protectedRoles.includes(roleId) && !loggedInUser) {
      setActiveRole("login");
      setIsMobileDrawerOpen(false);
      showToast(
        "Silakan login terlebih dahulu sesuai peran PTK / Administrator.",
        "info"
      );
      return;
    }

    setActiveRole(roleId);
    if (subId) {
      if (roleId === "administrator") setAdminSubTab(subId);
      if (roleId === "wali_kelas") setWaliMode(subId);
      if (roleId === "kepala_sekolah") setKepsekTab(subId);
    }
    setIsMobileDrawerOpen(false);
  };

  const handleLoginSuccess = (userSession) => {
    setLoggedInUser(userSession);
    setActiveRole(userSession.role);
    setExpandedMenu(userSession.role);
    showToast(
      `Selamat datang, ${userSession.nama} (${userSession.roleLabel})!`
    );
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setActiveRole("portal_utama");
    setIsMobileDrawerOpen(false);
    showToast("Anda telah keluar dari sesi PTK / Administrator.", "info");
  };

  const activeRoleLabel = useMemo(() => {
    if (activeRole === "login") return "Login PTK & Administrator";
    for (const g of navGroups) {
      const found = g.items.find((i) => i.id === activeRole);
      if (found) return found.label;
    }
    return "SIM-AHBM";
  }, [activeRole]);

  const isPublicShell = activeRole === "portal_utama" || activeRole === "login";

  // ==========================================================================
  // RENDER UTAMA (HYBRID COLLAPSIBLE SIDEBAR + MULTI-PLATFORM SHELL)
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* CSS Khusus Cetak Rapor & Mode PID (Panel Interaktif Digital) */}
      <style>{`
        html.pid-mode {
          font-size: 18px;
        }
        @media (min-width: 1280px) {
          html.pid-mode {
            font-size: 19px;
          }
        }
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white !important; }
          .print-sheet {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
          }
        }
      `}</style>

      {/* Notifikasi Toast */}
      {toast && (
        <div className="no-print fixed bottom-20 md:bottom-5 right-4 sm:right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm">
          {toast.type === "error" ? (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Backdrop Mobile Drawer */}
      {!isPublicShell && isMobileDrawerOpen && (
        <div
          onClick={() => setIsMobileDrawerOpen(false)}
          className="no-print fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Mobile Slide-Over Sidebar Drawer (< 768px) */}
      {!isPublicShell && (
        <aside
          className={`no-print fixed inset-y-0 left-0 z-50 w-72 bg-indigo-950 text-white flex flex-col shadow-2xl transform transition-transform duration-200 ease-out md:hidden ${
            isMobileDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/15 rounded-xl">
                <GraduationCap className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="font-extrabold text-base leading-tight">
                  SIM-AHBM
                </div>
                <div className="text-[11px] text-indigo-300 truncate max-w-[155px]">
                  {schoolProfile.namaSekolah}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(false)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              aria-label="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Selector Root Akademik di Mobile */}
          <div className="p-3 border-b border-white/10 bg-indigo-900/50">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-indigo-300 mb-1">
              Root Tahun Ajaran & Semester
            </label>
            <select
              value={activePeriodId}
              onChange={(e) => setActivePeriodId(e.target.value)}
              className="w-full bg-indigo-950 border border-indigo-500/40 rounded-xl px-3 py-2.5 text-xs font-bold text-white"
            >
              {periods.map((p) => (
                <option key={p.id} value={p.id}>
                  TA {p.tahunAjaran} ({p.semester})
                </option>
              ))}
            </select>
          </div>

          {/* Daftar Menu Flowchart di Mobile */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-4">
            {navGroups.map((group) => (
              <div key={group.groupTitle}>
                <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300/80">
                  {group.groupTitle}
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const IconComp = item.icon;
                    const isActive = activeRole === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            handleSelectNav(item.id);
                            if (item.children) setExpandedMenu(item.id);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-xs font-bold transition-all ${
                            isActive
                              ? "bg-white text-indigo-950 shadow-sm"
                              : "text-indigo-100 hover:bg-white/10"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <IconComp className="w-4 h-4 shrink-0" />
                            <span>{item.label}</span>
                          </span>
                          {item.children && (
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isActive || expandedMenu === item.id
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          )}
                        </button>

                        {item.children &&
                          (isActive || expandedMenu === item.id) && (
                            <div className="mt-1 ml-4 pl-3 border-l border-indigo-500/40 space-y-1">
                              {item.children.map((sub) => {
                                const isSubActive =
                                  (item.id === "administrator" &&
                                    adminSubTab === sub.id &&
                                    isActive) ||
                                  (item.id === "wali_kelas" &&
                                    waliMode === sub.id &&
                                    isActive) ||
                                  (item.id === "kepala_sekolah" &&
                                    kepsekTab === sub.id &&
                                    isActive);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() =>
                                      handleSelectNav(item.id, sub.id)
                                    }
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                                      isSubActive
                                        ? "bg-indigo-600 text-white font-bold"
                                        : "text-indigo-200 hover:bg-white/10"
                                    }`}
                                  >
                                    {sub.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Toggle Mode PID di Footer Drawer */}
          <div className="p-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsPidMode((v) => !v)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                isPidMode
                  ? "bg-amber-400 text-slate-950 border-amber-300"
                  : "bg-white/10 text-indigo-100 border-white/15 hover:bg-white/15"
              }`}
            >
              <span className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                <span>Mode PID / Layar Besar</span>
              </span>
              <span>{isPidMode ? "ON" : "OFF"}</span>
            </button>
            {loggedInUser && (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar (Logout)</span>
              </button>
            )}
          </div>
        </aside>
      )}

      {/* TAMPILAN PORTAL UTAMA & HALAMAN LOGIN (FULL-WIDTH CLEAN SHELL) */}
      {isPublicShell ? (
        <div className="flex-1 flex flex-col">
          {/* Header Portal Utama */}
          <header className="no-print bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActiveRole("portal_utama")}
                className="flex items-center gap-3 text-left"
              >
                <div className="p-2 bg-indigo-900 text-amber-300 rounded-xl shadow-xs">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-base sm:text-lg tracking-tight text-slate-900">
                      SIM-AHBM
                    </span>
                    <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      NPSN: {schoolProfile.npsn}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium truncate max-w-[220px] sm:max-w-md">
                    {schoolProfile.namaSekolah}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="hidden md:flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                  <select
                    value={activePeriodId}
                    onChange={(e) => setActivePeriodId(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                  >
                    {periods.map((p) => (
                      <option key={p.id} value={p.id}>
                        TA {p.tahunAjaran} ({p.semester})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPidMode((v) => !v)}
                  title="Mode PID / Layar Besar"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                    isPidMode
                      ? "bg-amber-400 text-slate-950 border-amber-400"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">PID</span>
                </button>

                {activeRole === "login" ? (
                  <button
                    type="button"
                    onClick={() => setActiveRole("portal_utama")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>Portal Utama</span>
                  </button>
                ) : loggedInUser ? (
                  <button
                    type="button"
                    onClick={() => setActiveRole(loggedInUser.role)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                  >
                    <span>Ke Dashboard ({loggedInUser.roleLabel})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveRole("login")}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Login PTK / Admin</span>
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Konten Portal Utama atau Halaman Login */}
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
            {activeRole === "portal_utama" ? (
              <PortalUtamaView
                schoolProfile={schoolProfile}
                activePeriod={activePeriodObj}
                analytics={analytics}
                classes={classes}
                activeSubjects={activeSubjects}
                loggedInUser={loggedInUser}
                onOpenPublicNis={(nisQuery) => {
                  if (nisQuery) setInitialPublicNis(nisQuery);
                  setActiveRole("public_nis");
                }}
                onOpenLogin={() => setActiveRole("login")}
                onEnterDashboard={(targetRole) => setActiveRole(targetRole)}
              />
            ) : (
              <LoginPortalView
                schoolProfile={schoolProfile}
                accounts={accounts}
                classes={classes}
                subjects={activeSubjects}
                onLoginSuccess={handleLoginSuccess}
                onBackToPortal={() => setActiveRole("portal_utama")}
              />
            )}
          </main>

          {/* Footer Portal */}
          <footer className="no-print border-t border-slate-200 bg-white py-4 px-4 sm:px-6 text-center text-xs text-slate-500">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
              <span>
                © {new Date().getFullYear()}{" "}
                <strong>{schoolProfile.namaSekolah}</strong> — SIM-AHBM
              </span>
              <span>
                {schoolProfile.namaDinas} • {schoolProfile.namaPemda}
              </span>
            </div>
          </footer>
        </div>
      ) : (
        /* Struktur Utama Dashboard Internal & Cek NIS: Sidebar Kiri + Area Konten Kanan */
        <div className="flex-1 flex min-h-screen">
          {/* Desktop & Tablet Collapsible Sidebar */}
          <aside
            className={`no-print hidden md:flex flex-col shrink-0 bg-gradient-to-b from-indigo-950 via-indigo-900 to-slate-900 text-white border-r border-indigo-800/60 sticky top-0 h-screen transition-all duration-200 z-30 ${
              isSidebarCollapsed ? "w-20" : "w-72"
            }`}
          >
            {/* Brand & Tombol Collapse Sidebar */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between gap-2">
              {!isSidebarCollapsed && (
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 bg-white/15 rounded-xl border border-white/15 shrink-0">
                    <GraduationCap className="w-5 h-5 text-amber-300" />
                  </div>
                  <div className="truncate">
                    <div className="font-extrabold text-base tracking-tight leading-tight">
                      SIM-AHBM
                    </div>
                    <div className="text-[11px] text-indigo-200 truncate">
                      Analisis Hasil Belajar
                    </div>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsSidebarCollapsed((c) => !c)}
                title={
                  isSidebarCollapsed
                    ? "Perluas Sidebar"
                    : "Ciutkan Sidebar (Mode Tabel Luas)"
                }
                className={`p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-indigo-100 transition-colors ${
                  isSidebarCollapsed ? "mx-auto" : ""
                }`}
              >
                {isSidebarCollapsed ? (
                  <PanelLeftOpen className="w-5 h-5" />
                ) : (
                  <PanelLeftClose className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Menu Navigasi Flowchart */}
            <nav className="flex-1 overflow-y-auto p-3 space-y-5">
              {navGroups.map((group) => (
                <div key={group.groupTitle}>
                  {!isSidebarCollapsed && (
                    <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-300/80">
                      {group.groupTitle}
                    </div>
                  )}
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const IconComp = item.icon;
                      const isActive = activeRole === item.id;
                      const isOpen = isActive || expandedMenu === item.id;

                      return (
                        <div key={item.id}>
                          <button
                            type="button"
                            title={item.label}
                            onClick={() => {
                              handleSelectNav(item.id);
                              if (item.children) {
                                setExpandedMenu((prev) =>
                                  prev === item.id ? "" : item.id
                                );
                              }
                            }}
                            className={`w-full flex items-center ${
                              isSidebarCollapsed
                                ? "justify-center px-2 py-3"
                                : "justify-between px-3 py-2.5"
                            } rounded-xl text-xs font-bold transition-all ${
                              isActive
                                ? "bg-white text-indigo-950 shadow-md"
                                : "text-indigo-100 hover:bg-white/10"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <IconComp
                                className={`w-4 h-4 shrink-0 ${
                                  isActive
                                    ? "text-indigo-700"
                                    : "text-indigo-200"
                                }`}
                              />
                              {!isSidebarCollapsed && (
                                <span className="truncate">{item.label}</span>
                              )}
                            </span>

                            {!isSidebarCollapsed && item.children && (
                              <ChevronDown
                                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            )}
                          </button>

                          {/* Sub-Menu Bertingkat saat Sidebar Diperluas */}
                          {!isSidebarCollapsed && item.children && isOpen && (
                            <div className="mt-1 ml-4 pl-3 border-l border-indigo-400/30 space-y-1">
                              {item.children.map((sub) => {
                                const isSubActive =
                                  (item.id === "administrator" &&
                                    adminSubTab === sub.id &&
                                    isActive) ||
                                  (item.id === "wali_kelas" &&
                                    waliMode === sub.id &&
                                    isActive) ||
                                  (item.id === "kepala_sekolah" &&
                                    kepsekTab === sub.id &&
                                    isActive);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() =>
                                      handleSelectNav(item.id, sub.id)
                                    }
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-1.5 ${
                                      isSubActive
                                        ? "bg-indigo-600/90 text-white font-bold shadow-xs"
                                        : "text-indigo-200 hover:bg-white/10 hover:text-white"
                                    }`}
                                  >
                                    <ChevronRight className="w-3 h-3 opacity-70 shrink-0" />
                                    <span className="truncate">
                                      {sub.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            {/* Footer Sidebar: Mode PID & Status Sync */}
            <div className="p-3 border-t border-white/10 space-y-2">
              <button
                type="button"
                onClick={() => setIsPidMode((v) => !v)}
                title="Mode PID / Interactive Flat Panel (Perbesar Teks & Tombol Sentuh)"
                className={`w-full flex items-center ${
                  isSidebarCollapsed
                    ? "justify-center px-2 py-2.5"
                    : "justify-between px-3 py-2.5"
                } rounded-xl text-xs font-bold border transition-all ${
                  isPidMode
                    ? "bg-amber-400 text-slate-950 border-amber-300 shadow-sm"
                    : "bg-white/10 text-indigo-100 border-white/15 hover:bg-white/15"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 shrink-0" />
                  {!isSidebarCollapsed && <span>Mode PID / Layar Besar</span>}
                </span>
                {!isSidebarCollapsed && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/15">
                    {isPidMode ? "AKTIF" : "OFF"}
                  </span>
                )}
              </button>

              {!isSidebarCollapsed && (
                <div className="px-3 py-2 rounded-xl bg-black/20 space-y-1 text-[11px] text-indigo-200">
                  <div className="flex items-center justify-between">
                    <span>Firebase Project</span>
                    <span className="font-bold text-emerald-300">
                      {user ? "Live Sync" : "Mode Lokal"}
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-indigo-300/90 truncate">
                    {firebaseConfig.projectId}
                  </div>
                  {authError && (
                    <div className="text-[10px] text-amber-300 leading-snug pt-0.5">
                      Aktifkan Anonymous Auth & Firestore di Firebase Console
                      untuk sinkronisasi cloud.
                    </div>
                  )}
                </div>
              )}

              {loggedInUser && (
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Keluar dari Sesi Login"
                  className={`w-full flex items-center ${
                    isSidebarCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "justify-center gap-2 px-3 py-2.5"
                  } rounded-xl text-xs font-bold bg-rose-600/90 hover:bg-rose-600 text-white transition-colors`}
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  {!isSidebarCollapsed && <span>Keluar (Logout)</span>}
                </button>
              )}
            </div>
          </aside>

          {/* Kolom Kanan: Compact Top Bar + Main Content */}
          <div className="flex-1 flex flex-col min-w-0">
            <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-20 px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                {/* Tombol Hamburger di HP */}
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(true)}
                  className="md:hidden p-2.5 rounded-xl bg-indigo-50 text-indigo-900 hover:bg-indigo-100 shrink-0"
                  aria-label="Buka Menu Navigasi"
                >
                  <Menu className="w-5 h-5" />
                </button>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="md:hidden font-black text-indigo-900 text-sm">
                      SIM-AHBM
                    </span>
                    <span className="hidden md:inline font-extrabold text-slate-900 text-sm lg:text-base truncate">
                      {activeRoleLabel}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 truncate">
                      {schoolProfile.namaSekolah}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate md:hidden">
                    {activeRoleLabel}
                  </p>
                </div>
              </div>

              {/* Kanan Top Bar: Root Akademik Selector + Quick Mode PID */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-2.5 sm:px-3 py-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span className="text-[11px] text-slate-500 hidden lg:inline">
                    Root Akademik:
                  </span>
                  <select
                    value={activePeriodId}
                    onChange={(e) => setActivePeriodId(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                  >
                    {periods.map((p) => (
                      <option key={p.id} value={p.id}>
                        TA {p.tahunAjaran} ({p.semester})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPidMode((v) => !v)}
                  title="Toggle Mode PID (Panel Interaktif Digital)"
                  className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    isPidMode
                      ? "bg-amber-400 text-slate-950 border-amber-400"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">PID</span>
                </button>

                {loggedInUser ? (
                  <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                    <div className="hidden sm:block text-right">
                      <div className="text-xs font-bold text-slate-800 truncate max-w-[140px]">
                        {loggedInUser.nama}
                      </div>
                      <div className="text-[10px] font-semibold text-indigo-600">
                        {loggedInUser.roleLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      title="Keluar (Logout)"
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveRole("login")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Login PTK</span>
                  </button>
                )}
              </div>
            </header>

            {/* Main Content Container */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-5 pb-24 md:pb-8">
              {activeRole === "public_nis" && (
                <PortalMuridView
                  analytics={analytics}
                  subjects={activeSubjects}
                  kktpMap={kktpMap}
                  schoolProfile={schoolProfile}
                  activePeriod={activePeriodObj}
                  initialNis={initialPublicNis}
                />
              )}

              {activeRole === "administrator" && (
                <AdministratorView
                  subTab={adminSubTab}
                  setSubTab={setAdminSubTab}
                  schoolProfile={schoolProfile}
                  onSaveProfile={handleSaveSchoolProfile}
                  periods={periods}
                  activePeriodId={activePeriodId}
                  onSelectPeriod={setActivePeriodId}
                  onAddPeriod={handleAddPeriod}
                  classes={classes}
                  onSaveClass={handleSaveClass}
                  onDeleteClass={handleDeleteClass}
                  subjects={subjects}
                  activeSubjects={activeSubjects}
                  onSaveSubject={handleSaveSubject}
                  onBulkToggleSubjects={handleBulkToggleSubjects}
                  kktpMap={kktpMap}
                  onSaveKktp={handleSaveKktp}
                  accounts={accounts}
                  onSaveAccount={handleSaveAccount}
                  onDeleteAccount={handleDeleteAccount}
                  onResetSeed={seedInitialDataToFirestore}
                  isSyncing={isSyncing}
                />
              )}

              {activeRole === "wali_kelas" && (
                <WaliKelasView
                  mode={waliMode}
                  setMode={setWaliMode}
                  classes={classes}
                  subjects={activeSubjects}
                  allSubjects={subjects}
                  kktpMap={kktpMap}
                  analytics={analytics}
                  schoolProfile={schoolProfile}
                  activePeriod={activePeriodObj}
                  loggedInUser={loggedInUser}
                  onUpsertStudents={handleUpsertStudents}
                  onDeleteStudent={handleDeleteStudent}
                  showToast={showToast}
                />
              )}

              {activeRole === "guru" && (
                <GuruMapelView
                  subjects={activeSubjects}
                  classes={classes}
                  kktpMap={kktpMap}
                  analytics={analytics}
                  schoolProfile={schoolProfile}
                  activePeriod={activePeriodObj}
                  loggedInUser={loggedInUser}
                />
              )}

              {activeRole === "kepala_sekolah" && (
                <KepalaSekolahView
                  tab={kepsekTab}
                  setTab={setKepsekTab}
                  analytics={analytics}
                  subjects={activeSubjects}
                  classes={classes}
                  kktpMap={kktpMap}
                  schoolProfile={schoolProfile}
                  activePeriod={activePeriodObj}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Bottom Quick-Navigation Bar khusus HP (< 768px) untuk kenyamanan 1 tangan */}
      {!isPublicShell && (
        <nav className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 grid grid-cols-5 gap-1 shadow-lg">
          {[
            { id: "portal_utama", label: "Beranda", icon: Home },
            { id: "public_nis", label: "Cek NIS", icon: Search },
            { id: "administrator", label: "Admin", icon: Settings },
            { id: "wali_kelas", label: "Wali Kls", icon: FileSpreadsheet },
            { id: "guru", label: "Guru", icon: BookOpen },
          ].map((item) => {
            const IconComp = item.icon;
            const isActive = activeRole === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <IconComp className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-1">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 0A: PORTAL UTAMA SEKOLAH (LANDING & ENTRY GATEWAY SIM-AHBM)
// ============================================================================
function PortalUtamaView({
  schoolProfile,
  activePeriod,
  analytics,
  classes,
  activeSubjects,
  loggedInUser,
  onOpenPublicNis,
  onOpenLogin,
  onEnterDashboard,
}) {
  const [quickNis, setQuickNis] = useState("0091234501");

  const roleCards = [
    {
      roleId: "guru",
      title: "Login Guru Mata Pelajaran",
      desc: "Analisis capaian nilai mapel, simpangan baku, ketuntasan KKTP & daftar murid remedial.",
      icon: BookOpen,
      accent: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      roleId: "wali_kelas",
      title: "Login Wali Kelas",
      desc: "Unduh template & impor legger nilai kelas serta cetak laporan capaian hasil belajar murid.",
      icon: FileSpreadsheet,
      accent: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      roleId: "kepala_sekolah",
      title: "Login Kepala Sekolah",
      desc: "Supervisi capaian mutu pembelajaran per mapel, klasikal 1 sekolah & detail rekap nilai.",
      icon: BarChart3,
      accent: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      roleId: "administrator",
      title: "Login Administrator",
      desc: "Pengaturan identitas sekolah, root tahun ajaran/semester, kelas, 12 mapel, KKTP & akun.",
      icon: Settings,
      accent: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Banner Identitas Sekolah & Sistem */}
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <DefaultEmblem type="pemda" url={schoolProfile.urlLogoPemda} />
              <DefaultEmblem
                type="sekolah"
                url={schoolProfile.urlLogoSekolah}
              />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                  {schoolProfile.namaPemda}
                </div>
                <div className="text-xs font-semibold text-amber-300">
                  {schoolProfile.namaDinas}
                </div>
                <div className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                  {schoolProfile.namaSekolah}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold border border-white/15">
                <Calendar className="w-3.5 h-3.5" />
                Tahun Ajaran {activePeriod.tahunAjaran} — Semester{" "}
                {activePeriod.semester}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight mt-3 leading-tight">
                Sistem Informasi Manajemen Analisis Hasil Belajar Murid
              </h1>
              <p className="text-sm text-indigo-100/90 mt-2 max-w-2xl leading-relaxed">
                Platform terpadu pengolahan legger nilai, pemeringkatan kelas &
                tingkatan paralel, evaluasi ketuntasan berbasis KKTP, serta
                pemantauan mutu pembelajaran sekolah.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {loggedInUser ? (
                <button
                  type="button"
                  onClick={() => onEnterDashboard(loggedInUser.role)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-md transition-all"
                >
                  <span>
                    Lanjutkan ke Ruang Kerja ({loggedInUser.roleLabel})
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-md transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Portal PTK & Administrator</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenPublicNis(quickNis)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-bold text-sm transition-all"
              >
                <Search className="w-4 h-4" />
                <span>Cek Rapor Capaian Murid</span>
              </button>
            </div>
          </div>

          {/* Kartu Pencarian Cepat NIS/NISN untuk Murid & Orang Tua */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-2xl border border-indigo-100 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    Akses Murid & Orang Tua
                  </span>
                  <h2 className="font-extrabold text-base text-slate-900">
                    Cek Capaian Belajar via NIS / NISN
                  </h2>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Masukkan NIS atau NISN peserta didik untuk melihat rincian
                nilai, status ketuntasan KKTP, grafik capaian, serta peringkat
                kelas dan tingkatan.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onOpenPublicNis(quickNis);
                }}
                className="space-y-3"
              >
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quickNis}
                    onChange={(e) => setQuickNis(e.target.value)}
                    placeholder="Ketik NIS / NISN (contoh: 0091234501)..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>Lihat Capaian Belajar Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Ringkasan Statistik Sekolah */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Peserta Didik</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            {analytics.students.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Murid terdata pada periode aktif
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Rombongan Belajar</span>
            <Building2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            {classes.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">Kelas aktif terdaftar</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Mata Pelajaran</span>
            <BookOpen className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            {activeSubjects.length}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Mapel aktif dalam analisis
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
            <span>Target Mutu Sekolah</span>
            <Target className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-indigo-700 mt-2">
            {schoolProfile.targetSekolah}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Standar capaian klasikal sekolah
          </p>
        </div>
      </section>

      {/* Pintu Masuk Peran PTK & Manajemen */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Akses Internal PTK & Manajemen
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">
              Portal Login Guru, Wali Kelas, Kepala Sekolah & Administrator
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenLogin}
            className="text-xs font-bold text-indigo-700 hover:underline inline-flex items-center gap-1"
          >
            <span>Buka Halaman Login</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roleCards.map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.roleId}
                onClick={onOpenLogin}
                className="cursor-pointer group bg-white rounded-2xl border border-slate-200 hover:border-indigo-400 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${card.accent}`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                  <span>Masuk sebagai {card.title.replace("Login ", "")}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// MODULE 0B: HALAMAN LOGIN PTK & ADMINISTRATOR (4 PERAN)
// ============================================================================
function LoginPortalView({
  schoolProfile,
  accounts,
  classes,
  subjects,
  onLoginSuccess,
  onBackToPortal,
}) {
  const roleOptions = [
    {
      id: "guru",
      accountRoleMatch: "Guru",
      label: "Guru Mata Pelajaran",
      short: "Guru Mapel",
      icon: BookOpen,
      desc: "Evaluasi capaian mutu pembelajaran & ketuntasan KKTP per mata pelajaran.",
      sampleNip: "19831105 200902 1 007",
    },
    {
      id: "wali_kelas",
      accountRoleMatch: "Wali Kelas",
      label: "Wali Kelas",
      short: "Wali Kelas",
      icon: FileSpreadsheet,
      desc: "Import legger nilai kelas & cetak laporan hasil belajar murid.",
      sampleNip: "19880714 201402 2 005",
    },
    {
      id: "kepala_sekolah",
      accountRoleMatch: "Kepala Sekolah",
      label: "Kepala Sekolah",
      short: "Kepala Sekolah",
      icon: BarChart3,
      desc: "Lihat detail rekap nilai & capaian mutu klasikal 1 sekolah.",
      sampleNip: "19720415 199802 1 003",
    },
    {
      id: "administrator",
      accountRoleMatch: "administrator",
      label: "Administrator",
      short: "Administrator",
      icon: Settings,
      desc: "Kelola master data sekolah, tahun ajaran/semester, 12 mapel, KKTP & akun.",
      sampleNip: "19800101 200501 1 001",
    },
  ];

  const [selectedRoleId, setSelectedRoleId] = useState("guru");
  const [identifier, setIdentifier] = useState("19831105 200902 1 007");
  const [pin, setPin] = useState("123456");
  const [showPin, setShowPin] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeRoleOption = useMemo(
    () => roleOptions.find((r) => r.id === selectedRoleId) || roleOptions[0],
    [selectedRoleId]
  );

  const handleSelectRoleTab = (opt) => {
    setSelectedRoleId(opt.id);
    setErrorMsg("");
    const matchedAcc = accounts.find(
      (a) => a.role.toLowerCase() === opt.accountRoleMatch.toLowerCase()
    );
    setIdentifier(matchedAcc?.nip || opt.sampleNip);
    setPin(matchedAcc?.pin || "123456");
  };

  const resolveUserContext = (accObj, roleOpt) => {
    const matchedClass = classes.find(
      (c) =>
        (accObj?.nip && c.waliKelasNip === accObj.nip) ||
        (accObj?.nama && c.waliKelasNama === accObj.nama)
    );
    const matchedSubject = subjects.find(
      (s) =>
        (accObj?.nip && s.guruNip === accObj.nip) ||
        (accObj?.nama && s.guruNama === accObj.nama)
    );

    return {
      id: accObj?.id || `session-${roleOpt.id}`,
      nama: accObj?.nama || roleOpt.label,
      nip: accObj?.nip || roleOpt.sampleNip,
      role: roleOpt.id,
      roleLabel: roleOpt.label,
      assignedKelas: matchedClass?.namaKelas || classes[0]?.namaKelas || "7A",
      assignedMapel:
        matchedSubject?.kodeMapel || subjects[0]?.kodeMapel || "MTK",
    };
  };

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanId = identifier.trim().toLowerCase();
    const cleanPin = pin.trim();

    if (!cleanId || !cleanPin) {
      setErrorMsg("Harap isi NIP / Nama Pengguna dan PIN / Kata Sandi.");
      return;
    }

    const roleAccounts = accounts.filter(
      (a) =>
        a.role.toLowerCase() === activeRoleOption.accountRoleMatch.toLowerCase()
    );

    const matchedAccount = roleAccounts.find(
      (a) =>
        a.nip.toLowerCase() === cleanId ||
        a.nama.toLowerCase() === cleanId ||
        a.nip.replace(/\s+/g, "").toLowerCase() === cleanId.replace(/\s+/g, "")
    );

    if (!matchedAccount) {
      setErrorMsg(
        `Akun dengan NIP/Nama tersebut tidak terdaftar pada peran ${activeRoleOption.label}. Periksa pilihan peran atau data akun di Administrator.`
      );
      return;
    }

    const expectedPin = matchedAccount.pin || "123456";
    if (cleanPin !== expectedPin) {
      setErrorMsg("PIN / Kata Sandi tidak sesuai. (Default akun awal: 123456)");
      return;
    }

    onLoginSuccess(resolveUserContext(matchedAccount, activeRoleOption));
  };

  const handleQuickDemoLogin = (opt) => {
    const matchedAccount = accounts.find(
      (a) => a.role.toLowerCase() === opt.accountRoleMatch.toLowerCase()
    );
    onLoginSuccess(resolveUserContext(matchedAccount, opt));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Panel Kiri: Info Sekolah & Pilihan Peran */}
        <div className="lg:col-span-5 bg-gradient-to-b from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/15 rounded-xl border border-white/15">
                <ShieldCheck className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <div className="font-black text-lg tracking-tight">
                  SIM-AHBM
                </div>
                <div className="text-xs text-indigo-200">
                  {schoolProfile.namaSekolah}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-extrabold leading-snug">
                Autentikasi Terpadu PTK & Administrator
              </h2>
              <p className="text-xs text-indigo-200 mt-1.5 leading-relaxed">
                Pilih peran Anda untuk masuk ke ruang kerja analisis hasil
                belajar murid.
              </p>
            </div>

            {/* Daftar Tombol Pilih Peran */}
            <div className="space-y-2 pt-1">
              {roleOptions.map((opt) => {
                const IconComp = opt.icon;
                const isSelected = selectedRoleId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectRoleTab(opt)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                      isSelected
                        ? "bg-white text-indigo-950 border-white shadow-md"
                        : "bg-white/5 text-indigo-100 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <IconComp
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isSelected ? "text-indigo-700" : "text-amber-300"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold">{opt.label}</div>
                      <div
                        className={`text-[11px] mt-0.5 line-clamp-2 ${
                          isSelected ? "text-slate-600" : "text-indigo-200/80"
                        }`}
                      >
                        {opt.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToPortal}
            className="mt-6 text-xs font-bold text-indigo-200 hover:text-white flex items-center gap-1.5"
          >
            <span>← Kembali ke Portal Utama</span>
          </button>
        </div>

        {/* Panel Kanan: Form Login & Akses Cepat Simulasi */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Login {activeRoleOption.label}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-2">
              Masuk ke Dashboard {activeRoleOption.short}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Gunakan NIP atau Nama Lengkap yang terdaftar pada Data Akun
              beserta PIN akses.
            </p>

            {errorMsg && (
              <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmitLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  NIP / Nama Pengguna ({activeRoleOption.short})
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Masukkan NIP atau Nama..."
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  PIN / Kata Sandi Akses
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPin ? "text" : "password"}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Masukkan PIN akses..."
                    className="w-full pl-10 pr-11 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Tampilkan PIN"
                  >
                    {showPin ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk sebagai {activeRoleOption.label}</span>
              </button>
            </form>
          </div>

          {/* Tombol Masuk Cepat 1-Klik untuk Demo / Presentasi PID */}
          <div className="mt-8 pt-5 border-t border-slate-200">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Akses Cepat 1-Klik (Akun Demo Bawaan • PIN: 123456)
            </div>
            <div className="grid grid-cols-2 gap-2">
              {roleOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleQuickDemoLogin(opt)}
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-left transition-colors"
                >
                  <div className="text-[11px] font-extrabold text-slate-800">
                    {opt.short}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono truncate">
                    {opt.sampleNip}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 1: PORTAL MURID / ORANG TUA ("Lihat Capaian Belajar dengan Input NIS")
// ============================================================================
function PortalMuridView({
  analytics,
  subjects,
  kktpMap,
  schoolProfile,
  activePeriod,
  initialNis,
}) {
  const [nisInput, setNisInput] = useState(initialNis || "0091234501");
  const [searchedNis, setSearchedNis] = useState(initialNis || "0091234501");

  useEffect(() => {
    if (initialNis) {
      setNisInput(initialNis);
      setSearchedNis(initialNis);
    }
  }, [initialNis]);

  const foundStudent = useMemo(() => {
    const q = searchedNis.trim().toLowerCase();
    if (!q) return null;
    return analytics.students.find(
      (s) => s.nisn.toLowerCase() === q || s.nama.toLowerCase().includes(q)
    );
  }, [analytics.students, searchedNis]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedNis(nisInput);
  };

  // Data untuk Grafik Perbandingan Nilai Murid vs KKTP vs Rata-Rata Kelas
  const chartData = useMemo(() => {
    if (!foundStudent) return [];
    const temanSekelas = analytics.byKelas[foundStudent.kelas] || [];
    return subjects.map((subj) => {
      const kode = subj.kodeMapel;
      const nilaiSiswa = Number(foundStudent.nilai?.[kode] ?? 0);
      const kktp = kktpMap[`${foundStudent.tingkat}_${kode}`]?.kktp ?? 75;
      const validKelas = temanSekelas
        .map((t) => Number(t.nilai?.[kode]))
        .filter((v) => !Number.isNaN(v));
      const rataKelas =
        validKelas.length > 0
          ? Number(
              (
                validKelas.reduce((a, b) => a + b, 0) / validKelas.length
              ).toFixed(1)
            )
          : 0;

      return {
        mapel: kode,
        namaMapel: subj.namaMapel,
        NilaiMurid: nilaiSiswa,
        KKTP: kktp,
        RataKelas: rataKelas,
      };
    });
  }, [foundStudent, analytics.byKelas, subjects, kktpMap]);

  return (
    <div className="space-y-6">
      {/* Banner Pencarian NIS / NISN */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-2">
            <GraduationCap className="w-3.5 h-3.5" /> Portal Layanan Murid &
            Orang Tua
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Lihat Capaian Belajar dengan Input NIS / NISN
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Periode Aktif:{" "}
            <strong>
              TA {activePeriod.tahunAjaran} — Semester {activePeriod.semester}
            </strong>
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-5 flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={nisInput}
                onChange={(e) => setNisInput(e.target.value)}
                placeholder="Masukkan NIS / NISN atau Nama Murid (contoh: 0091234501)..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Cek Capaian</span>
            </button>
          </form>

          {/* Contoh NISN Cepat untuk Simulasi */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500">
            <span>Coba NISN contoh:</span>
            {analytics.students.slice(0, 5).map((st) => (
              <button
                key={st.nisn}
                type="button"
                onClick={() => {
                  setNisInput(st.nisn);
                  setSearchedNis(st.nisn);
                }}
                className={`px-2.5 py-1 rounded-lg border transition-colors ${
                  searchedNis === st.nisn
                    ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                    : "bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200"
                }`}
              >
                {st.nisn} ({st.nama.split(" ")[0]} - {st.kelas})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hasil Pencarian Capaian Belajar */}
      {!foundStudent ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
          <h3 className="font-bold text-slate-800">
            Data Murid Tidak Ditemukan
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Pastikan NIS/NISN yang dimasukkan sesuai dengan data legger pada TA{" "}
            {activePeriod.tahunAjaran} Semester {activePeriod.semester}.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Kartu Profil & Peringkat Utama */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-indigo-700 to-blue-800 text-white rounded-2xl p-6 shadow-md lg:col-span-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-lg font-semibold">
                    Kelas {foundStudent.kelas} • Tingkat {foundStudent.tingkat}
                  </span>
                  <span className="text-xs text-indigo-200">
                    {foundStudent.jk === "L" ? "Laki-laki" : "Perempuan"}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold mt-3">
                  {foundStudent.nama}
                </h3>
                <p className="text-sm text-indigo-200 font-mono mt-0.5">
                  NISN: {foundStudent.nisn}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs">
                <span>Status Ketuntasan KKTP:</span>
                <span className="font-bold bg-emerald-500/25 text-emerald-200 px-2.5 py-1 rounded-lg border border-emerald-400/30">
                  {foundStudent.jumlahTuntas} / {foundStudent.totalMapel} Mapel
                  Tuntas
                </span>
              </div>
            </div>

            {/* 3 Kartu Statistik Peringkat & Rata-rata */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Rata-Rata Nilai
                  </span>
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="my-3">
                  <div className="text-3xl font-black text-slate-900">
                    {foundStudent.rataRata}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Total Skor: <strong>{foundStudent.totalNilai}</strong> (
                    {subjects.length} Mapel Aktif)
                  </p>
                </div>
                <div className="text-xs font-medium text-indigo-700 bg-indigo-50 px-2.5 py-1.5 rounded-lg">
                  Target Sekolah: {schoolProfile.targetSekolah}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Peringkat Kelas
                  </span>
                  <Award className="w-5 h-5 text-amber-500" />
                </div>
                <div className="my-3">
                  <div className="text-3xl font-black text-amber-600">
                    #{foundStudent.peringkatRataKelas}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Dari <strong>{foundStudent.totalSiswaKelas}</strong> murid
                    di Kelas {foundStudent.kelas}
                  </p>
                </div>
                <div className="text-xs font-medium text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-lg">
                  Peringkat Rata-rata Semua Mapel
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    Peringkat Tingkatan
                  </span>
                  <Layers className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="my-3">
                  <div className="text-3xl font-black text-emerald-600">
                    #{foundStudent.peringkatRataTingkatan}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Dari <strong>{foundStudent.totalSiswaTingkatan}</strong>{" "}
                    murid Tingkat {foundStudent.tingkat}
                  </p>
                </div>
                <div className="text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1.5 rounded-lg">
                  Komparasi Paralel 1 Angkatan
                </div>
              </div>
            </div>
          </div>

          {/* Grafik Visual Capaian 12 Mapel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h4 className="text-base font-bold text-slate-800 mb-1">
              Grafik Capaian Nilai vs KKTP & Rata-Rata Kelas
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Perbandingan langsung capaian nilai murid pada 12 mata pelajaran
              terhadap standar KKTP dan rata-rata kelas.
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 10, right: 16, left: -10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="mapel"
                    tick={{ fontSize: 11, fontWeight: 600 }}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="NilaiMurid"
                    name="Nilai Murid"
                    fill="#4f46e5"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="RataKelas"
                    name="Rata-Rata Kelas"
                    fill="#94a3b8"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="KKTP"
                    name="KKTP"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tabel Rincian Nilai, Ketuntasan & Peringkat Per Mapel */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-slate-800">
                  Rincian Analisis 12 Mata Pelajaran
                </h4>
                <p className="text-xs text-slate-500">
                  Mencakup status ketuntasan KKTP serta peringkat mata pelajaran
                  pada kelas dan tingkatan.
                </p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">No</th>
                    <th className="px-4 py-3">Kode</th>
                    <th className="px-4 py-3">Mata Pelajaran</th>
                    <th className="px-4 py-3 text-center">KKTP</th>
                    <th className="px-4 py-3 text-center">Nilai</th>
                    <th className="px-4 py-3 text-center">Status Ketuntasan</th>
                    <th className="px-4 py-3 text-center">Rank Mapel Kelas</th>
                    <th className="px-4 py-3 text-center">
                      Rank Mapel Tingkatan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjects.map((subj, idx) => {
                    const kode = subj.kodeMapel;
                    const nilai = Number(foundStudent.nilai?.[kode] ?? 0);
                    const kktp =
                      kktpMap[`${foundStudent.tingkat}_${kode}`]?.kktp ?? 75;
                    const tuntas = nilai >= kktp;
                    return (
                      <tr key={kode} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3 text-slate-500">{idx + 1}</td>
                        <td className="px-4 py-3 font-mono text-xs font-bold text-indigo-700">
                          {kode}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {subj.namaMapel}
                        </td>
                        <td className="px-4 py-3 text-center text-slate-600">
                          {kktp}
                        </td>
                        <td className="px-4 py-3 text-center font-extrabold text-slate-900">
                          {nilai}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              tuntas
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-rose-50 text-rose-700 border border-rose-200"
                            }`}
                          >
                            {tuntas ? "Tuntas" : "Belum Tuntas"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-slate-700">
                          #{foundStudent.peringkatMapelKelas[kode]} /{" "}
                          {foundStudent.totalSiswaKelas}
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-indigo-700">
                          #{foundStudent.peringkatMapelTingkatan[kode]} /{" "}
                          {foundStudent.totalSiswaTingkatan}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 2: ADMINISTRATOR ("Data Sekolah" -> Semua Master Data Sesuai Flowchart)
// ============================================================================
function AdministratorView({
  subTab: controlledSubTab,
  setSubTab: setControlledSubTab,
  schoolProfile,
  onSaveProfile,
  periods,
  activePeriodId,
  onSelectPeriod,
  onAddPeriod,
  classes,
  onSaveClass,
  onDeleteClass,
  subjects,
  activeSubjects,
  onSaveSubject,
  onBulkToggleSubjects,
  kktpMap,
  onSaveKktp,
  accounts,
  onSaveAccount,
  onDeleteAccount,
  onResetSeed,
  isSyncing,
}) {
  const [internalSubTab, setInternalSubTab] = useState("identitas");
  const subTab = controlledSubTab ?? internalSubTab;
  const setSubTab = setControlledSubTab ?? setInternalSubTab;
  const [profileForm, setProfileForm] = useState(schoolProfile);

  useEffect(() => {
    setProfileForm(schoolProfile);
  }, [schoolProfile]);

  // Form Periode Akademik Baru
  const [newTahun, setNewTahun] = useState("2027/2028");
  const [newSem, setNewSem] = useState("Ganjil");

  // Form Kelas & Mapping Wali Kelas
  const [kelasForm, setKelasForm] = useState({
    id: "",
    tingkat: "7",
    namaKelas: "",
    waliKelasNama: "",
    waliKelasNip: "",
  });

  // Form Akun
  const [accForm, setAccForm] = useState({
    id: "",
    nama: "",
    nip: "",
    role: "Guru",
    pin: "123456",
  });

  // Filter Tingkat untuk KKTP
  const [kktpTingkat, setKktpTingkat] = useState("7");

  return (
    <div className="space-y-6">
      {/* Header Panel Administrator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Modul Input Administrator
          </span>
          <h2 className="text-xl font-extrabold text-slate-900">
            Pengelolaan Master Data Sekolah & Root Akademik
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Seluruh komponen master data sesuai flowchart: Identitas Sekolah,
            Tahun Ajaran/Semester, Kelas, Kepala Sekolah, Cetak Laporan, Akun,
            12 Mapel, KKTP, Target Sekolah & Mapping Wali Kelas.
          </p>
        </div>

        <button
          onClick={onResetSeed}
          disabled={isSyncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`}
          />
          <span>Muat Ulang Data Default</span>
        </button>
      </div>

      {/* Navigasi Sub-Tab Master Data */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "identitas", label: "1. Identitas, Kepsek, Cetak & Target" },
          { id: "akademik", label: "2. Data Akademik (Parent/Root)" },
          { id: "kelas", label: "3. Data Kelas & Mapping Wali Kelas" },
          { id: "mapel", label: "4. Data 12 Mata Pelajaran" },
          { id: "kktp", label: "5. Data KKTP Per Tingkat" },
          { id: "akun", label: "6. Data Akun (6 Role)" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              subTab === t.id
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: IDENTITAS SEKOLAH, KEPALA SEKOLAH, CETAK LAPORAN, TARGET SEKOLAH */}
      {subTab === "identitas" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSaveProfile(profileForm);
          }}
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6"
        >
          <div>
            <h3 className="font-bold text-base text-slate-800 border-b pb-2 mb-4">
              Identitas Sekolah & Instansi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama Pemda
                </label>
                <input
                  type="text"
                  value={profileForm.namaPemda}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      namaPemda: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama Dinas
                </label>
                <input
                  type="text"
                  value={profileForm.namaDinas}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      namaDinas: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.namaSekolah}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      namaSekolah: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  NPSN
                </label>
                <input
                  type="text"
                  value={profileForm.npsn}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, npsn: e.target.value })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  NSS
                </label>
                <input
                  type="text"
                  value={profileForm.nss}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, nss: e.target.value })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  No. Telp
                </label>
                <input
                  type="text"
                  value={profileForm.noTelp}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, noTelp: e.target.value })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Email Sekolah
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  URL Logo Pemda
                </label>
                <input
                  type="text"
                  placeholder="https://... (opsional)"
                  value={profileForm.urlLogoPemda}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      urlLogoPemda: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  URL Logo Sekolah
                </label>
                <input
                  type="text"
                  placeholder="https://... (opsional)"
                  value={profileForm.urlLogoSekolah}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      urlLogoSekolah: e.target.value,
                    })
                  }
                  className="w-full border rounded-xl px-3 py-2"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {/* Data Kepala Sekolah */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-700">
                Data Kepala Sekolah
              </h4>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nama Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.kepalaSekolahNama}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      kepalaSekolahNama: e.target.value,
                    })
                  }
                  className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  NIP Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.kepalaSekolahNip}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      kepalaSekolahNip: e.target.value,
                    })
                  }
                  className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Data Cetak Laporan */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-700">
                Data Cetak Laporan
              </h4>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Tempat Cetak
                </label>
                <input
                  type="text"
                  value={profileForm.tempatCetak}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      tempatCetak: e.target.value,
                    })
                  }
                  className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Tanggal Cetak Rapor
                </label>
                <input
                  type="text"
                  value={profileForm.tanggalCetak}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      tanggalCetak: e.target.value,
                    })
                  }
                  className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Rata-rata Nilai Target Sekolah */}
            <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-200 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-800">
                Rata-Rata Nilai Target Sekolah
              </h4>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Mutu Klasikal (0 - 100)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={profileForm.targetSekolah}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      targetSekolah: Number(e.target.value),
                    })
                  }
                  className="w-full border border-indigo-300 bg-white rounded-lg px-3 py-2 text-lg font-extrabold text-indigo-900"
                />
              </div>
              <p className="text-[11px] text-indigo-700">
                Digunakan sebagai tolok ukur capaian mutu pembelajaran guru dan
                evaluasi klasikal kepala sekolah.
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Semua Pengaturan Sekolah</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: DATA AKADEMIK (PARENT / ROOT DATA) */}
      {subTab === "akademik" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-base text-slate-800">
              Data Akademik: Tahun Ajaran & Semester (Parent / Root Data)
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Setiap data legger nilai terikat pada Root Tahun Ajaran & Semester
              yang dipilih.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3 bg-slate-50 p-4 rounded-xl border">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Tahun Ajaran
              </label>
              <input
                type="text"
                placeholder="2027/2028"
                value={newTahun}
                onChange={(e) => setNewTahun(e.target.value)}
                className="border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Semester
              </label>
              <select
                value={newSem}
                onChange={(e) => setNewSem(e.target.value)}
                className="border bg-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
            <button
              type="button"
              onClick={() =>
                newTahun.trim() && onAddPeriod(newTahun.trim(), newSem)
              }
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Root Periode</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {periods.map((p) => {
              const isCurrent = p.id === activePeriodId;
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectPeriod(p.id)}
                  className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                    isCurrent
                      ? "border-indigo-600 bg-indigo-50/60"
                      : "border-slate-200 bg-white hover:border-indigo-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500">
                      {p.id}
                    </span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-600 text-white rounded-full">
                        AKTIF
                      </span>
                    )}
                  </div>
                  <div className="text-base font-extrabold text-slate-900 mt-1">
                    TA {p.tahunAjaran}
                  </div>
                  <div className="text-xs text-slate-600">
                    Semester {p.semester}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: DATA KELAS & MAPPING WALI KELAS */}
      {subTab === "kelas" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-base text-slate-800">
              Data Kelas (Tingkat & Nama Kelas) serta Mapping Wali Kelas
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Menghubungkan rombongan belajar dengan Wali Kelas yang bertanggung
              jawab mengimpor legger dan mencetak rapor.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!kelasForm.namaKelas.trim()) return;
              const cleanNama = kelasForm.namaKelas.trim().toUpperCase();
              onSaveClass({
                id: cleanNama,
                tingkat: kelasForm.tingkat,
                namaKelas: cleanNama,
                waliKelasNama: kelasForm.waliKelasNama || "-",
                waliKelasNip: kelasForm.waliKelasNip || "-",
              });
              setKelasForm({
                id: "",
                tingkat: "7",
                namaKelas: "",
                waliKelasNama: "",
                waliKelasNip: "",
              });
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 p-4 rounded-xl border items-end"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Tingkat Kelas
              </label>
              <select
                value={kelasForm.tingkat}
                onChange={(e) =>
                  setKelasForm({ ...kelasForm, tingkat: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="7">Tingkat 7</option>
                <option value="8">Tingkat 8</option>
                <option value="9">Tingkat 9</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Nama Kelas
              </label>
              <input
                type="text"
                placeholder="Contoh: 7C"
                value={kelasForm.namaKelas}
                onChange={(e) =>
                  setKelasForm({ ...kelasForm, namaKelas: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Nama Wali Kelas
              </label>
              <input
                type="text"
                placeholder="Nama lengkap & gelar"
                value={kelasForm.waliKelasNama}
                onChange={(e) =>
                  setKelasForm({ ...kelasForm, waliKelasNama: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                NIP Wali Kelas
              </label>
              <input
                type="text"
                placeholder="NIP Wali Kelas"
                value={kelasForm.waliKelasNip}
                onChange={(e) =>
                  setKelasForm({ ...kelasForm, waliKelasNip: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Kelas</span>
            </button>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
                <tr>
                  <th className="px-4 py-3">Tingkat</th>
                  <th className="px-4 py-3">Nama Kelas</th>
                  <th className="px-4 py-3">Mapping Wali Kelas</th>
                  <th className="px-4 py-3">NIP Wali Kelas</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {classes.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">
                      Tingkat {c.tingkat}
                    </td>
                    <td className="px-4 py-3 font-bold text-indigo-700">
                      {c.namaKelas}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {c.waliKelasNama}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {c.waliKelasNip}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteClass(c.id)}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: DATA MATA PELAJARAN (KAPASITAS 12 SLOT MAPEL) */}
      {subTab === "mapel" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-800">
                  Data Mata Pelajaran (Kapasitas 12 Slot Mapel)
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {activeSubjects.length} Aktif / {subjects.length} Slot
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Nonaktifkan slot yang belum terpakai menjadi{" "}
                <strong>Cadangan</strong> agar tidak memengaruhi pembagi
                rata-rata nilai, tanpa menghilangkan kapasitas 12 mapel di masa
                depan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onBulkToggleSubjects(10)}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700"
              >
                Set 10 Mapel (2 Cadangan)
              </button>
              <button
                type="button"
                onClick={() => onBulkToggleSubjects(12)}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold"
              >
                Aktifkan Semua 12 Mapel
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
                <tr>
                  <th className="px-3 py-3">Slot</th>
                  <th className="px-3 py-3">Status Slot</th>
                  <th className="px-3 py-3">Kode Mapel</th>
                  <th className="px-3 py-3">Nama Mata Pelajaran</th>
                  <th className="px-3 py-3">Guru Pengampu</th>
                  <th className="px-3 py-3 text-right">Simpan</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {subjects.map((s, index) => (
                  <SubjectEditableRow
                    key={s.kodeMapel}
                    index={index}
                    subject={s}
                    onSave={onSaveSubject}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: DATA KKTP PER TINGKATAN KELAS & MAPEL */}
      {subTab === "kktp" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-slate-800">
                Data KKTP ({activeSubjects.length} Mata Pelajaran Aktif)
              </h3>
              <p className="text-xs text-slate-500">
                Menampilkan mata pelajaran berstatus Aktif. Slot cadangan (
                {subjects.length - activeSubjects.length} slot) otomatis
                disembunyikan hingga diaktifkan.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {["7", "8", "9"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setKktpTingkat(t)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold ${
                    kktpTingkat === t
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Tingkat {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeSubjects.map((s) => {
              const currentVal =
                kktpMap[`${kktpTingkat}_${s.kodeMapel}`]?.kktp ?? 75;
              return (
                <div
                  key={s.kodeMapel}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-mono font-bold text-indigo-700">
                      {s.kodeMapel} • Tingkat {kktpTingkat}
                    </span>
                    <div className="text-xs font-bold text-slate-800">
                      {s.namaMapel}
                    </div>
                  </div>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={currentVal}
                    onChange={(e) =>
                      onSaveKktp(kktpTingkat, s.kodeMapel, e.target.value)
                    }
                    className="w-20 border border-slate-300 bg-white rounded-lg px-2.5 py-1.5 text-center font-extrabold text-slate-900 text-sm"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 6: DATA AKUN (6 ROLE SESUAI FLOWCHART) */}
      {subTab === "akun" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-base text-slate-800">
              Data Akun Pengguna (Administrator, Kepala Sekolah, Guru, Orangtua,
              Siswa, Wali Kelas)
            </h3>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!accForm.nama.trim()) return;
              onSaveAccount({
                id: accForm.id || `acc-${Date.now()}`,
                nama: accForm.nama.trim(),
                nip: accForm.nip.trim() || "-",
                role: accForm.role,
                pin: accForm.pin.trim() || "123456",
              });
              setAccForm({
                id: "",
                nama: "",
                nip: "",
                role: "Guru",
                pin: "123456",
              });
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-slate-50 p-4 rounded-xl border items-end"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                placeholder="Nama pengguna"
                value={accForm.nama}
                onChange={(e) =>
                  setAccForm({ ...accForm, nama: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                NIP / NISN
              </label>
              <input
                type="text"
                placeholder="NIP atau NISN"
                value={accForm.nip}
                onChange={(e) =>
                  setAccForm({ ...accForm, nip: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Role Akses
              </label>
              <select
                value={accForm.role}
                onChange={(e) =>
                  setAccForm({ ...accForm, role: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm"
              >
                <option value="administrator">administrator</option>
                <option value="Kepala Sekolah">Kepala Sekolah</option>
                <option value="Guru">Guru</option>
                <option value="Wali Kelas">Wali Kelas</option>
                <option value="Orangtua">Orangtua</option>
                <option value="Siswa">Siswa</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                PIN Login
              </label>
              <input
                type="text"
                placeholder="123456"
                value={accForm.pin}
                onChange={(e) =>
                  setAccForm({ ...accForm, pin: e.target.value })
                }
                className="w-full border bg-white rounded-lg px-3 py-2 text-sm font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan Akun</span>
            </button>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b">
                <tr>
                  <th className="px-4 py-3">Nama Pengguna</th>
                  <th className="px-4 py-3">NIP / NISN</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">PIN Login</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {accounts.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-800">
                      {a.nama}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {a.nip}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {a.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {a.pin || "123456"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteAccount(a.id)}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function SubjectEditableRow({ index, subject, onSave }) {
  const [namaMapel, setNamaMapel] = useState(subject.namaMapel);
  const [guruNama, setGuruNama] = useState(subject.guruNama || "");
  const isAktif = subject.aktif !== false;

  useEffect(() => {
    setNamaMapel(subject.namaMapel);
    setGuruNama(subject.guruNama || "");
  }, [subject]);

  return (
    <tr className={isAktif ? "hover:bg-slate-50" : "bg-slate-50/80 opacity-75"}>
      <td className="px-3 py-2.5 text-slate-500 font-semibold">#{index + 1}</td>
      <td className="px-3 py-2.5">
        <button
          type="button"
          onClick={() =>
            onSave({ ...subject, namaMapel, guruNama, aktif: !isAktif })
          }
          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
            isAktif
              ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          {isAktif ? "Aktif" : "Cadangan"}
        </button>
      </td>
      <td className="px-3 py-2.5 font-mono text-xs font-bold text-indigo-700">
        {subject.kodeMapel}
      </td>
      <td className="px-3 py-2.5">
        <input
          type="text"
          value={namaMapel}
          onChange={(e) => setNamaMapel(e.target.value)}
          className="w-full border bg-white rounded-lg px-2.5 py-1.5 text-xs font-medium"
        />
      </td>
      <td className="px-3 py-2.5">
        <input
          type="text"
          value={guruNama}
          onChange={(e) => setGuruNama(e.target.value)}
          className="w-full border bg-white rounded-lg px-2.5 py-1.5 text-xs"
        />
      </td>
      <td className="px-3 py-2.5 text-right">
        <button
          type="button"
          onClick={() =>
            onSave({ ...subject, namaMapel, guruNama, aktif: isAktif })
          }
          className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs"
        >
          Simpan
        </button>
      </td>
    </tr>
  );
}

// ============================================================================
// MODULE 3: WALI KELAS ("Import Data Legger" & "Cetak Laporan Hasil Belajar Murid")
// ============================================================================
function WaliKelasView({
  mode: controlledMode,
  setMode: setControlledMode,
  classes,
  subjects,
  allSubjects,
  kktpMap,
  analytics,
  schoolProfile,
  activePeriod,
  loggedInUser,
  onUpsertStudents,
  onDeleteStudent,
  showToast,
}) {
  const [selectedKelas, setSelectedKelas] = useState(
    loggedInUser?.assignedKelas || classes[0]?.namaKelas || "7A"
  );
  const [internalMode, setInternalMode] = useState("legger"); // 'legger' | 'cetak_rapor'
  const mode = controlledMode ?? internalMode;
  const setMode = setControlledMode ?? setInternalMode;
  const [selectedRaporNisn, setSelectedRaporNisn] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const activeClassObj = useMemo(
    () => classes.find((c) => c.namaKelas === selectedKelas) || classes[0],
    [classes, selectedKelas]
  );

  const classStudents = useMemo(
    () => analytics.byKelas[selectedKelas] || [],
    [analytics.byKelas, selectedKelas]
  );

  const importableSubjects = allSubjects || subjects;
  // Download Template CSV Legger (NISN, Nama, L/P, Kelas, Nilai 12 Mapel)
  const handleDownloadTemplate = () => {
    const headers = [
      "NISN",
      "Nama",
      "LP",
      "Kelas",
      ...subjects.map((s) => s.kodeMapel),
    ];
    const sampleRow = [
      "0099887701",
      "Contoh Nama Murid",
      "P",
      selectedKelas,
      ...subjects.map(() => "85"),
    ];
    const csvContent = [headers.join(","), sampleRow.join(",")].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `Template_Legger_${selectedKelas}_${activePeriod.id}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Template CSV Legger Kelas ${selectedKelas} berhasil diunduh.`);
  };

  // Import CSV / TSV File Legger
  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = String(event.target?.result || "");
        const lines = text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);

        if (lines.length < 2) {
          showToast("File CSV kosong atau format tidak sesuai.", "error");
          return;
        }

        const delimiter = lines[0].includes(";") ? ";" : ",";
        const headers = lines[0]
          .split(delimiter)
          .map((h) => h.trim().toUpperCase());

        const parsedStudents = [];
        for (let i = 1; i < lines.length; i++) {
          const cols = lines[i].split(delimiter).map((c) => c.trim());
          const nisn = cols[0];
          const nama = cols[1];
          const jk = (cols[2] || "L").toUpperCase().startsWith("P") ? "P" : "L";
          const kelas = (cols[3] || selectedKelas).toUpperCase();

          if (!nisn || !nama) continue;

          const nilai = {};
          importableSubjects.forEach((subj, sIdx) => {
            const colIndex = headers.indexOf(subj.kodeMapel.toUpperCase());
            const rawVal = colIndex >= 0 ? cols[colIndex] : cols[4 + sIdx];
            const num = Number(rawVal);
            nilai[subj.kodeMapel] = !Number.isNaN(num)
              ? Math.min(100, Math.max(0, num))
              : 0;
          });

          parsedStudents.push({ nisn, nama, jk, kelas, nilai });
        }

        if (parsedStudents.length === 0) {
          showToast("Tidak ada baris siswa valid yang dapat diimpor.", "error");
          return;
        }

        onUpsertStudents(parsedStudents);
      } catch (err) {
        showToast(
          "Gagal memproses file legger. Periksa pemisah kolom CSV.",
          "error"
        );
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Form Tambah / Edit Siswa Manual
  const [manualStudent, setManualStudent] = useState({
    nisn: "",
    nama: "",
    jk: "L",
    nilai: Object.fromEntries(subjects.map((s) => [s.kodeMapel, 80])),
  });

  const raporStudent = useMemo(
    () =>
      classStudents.find((s) => s.nisn === selectedRaporNisn) ||
      classStudents[0],
    [classStudents, selectedRaporNisn]
  );

  return (
    <div className="space-y-6">
      {/* Toolbar Wali Kelas */}
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500">
              Pilih Kelas Ampuan
            </label>
            <select
              value={selectedKelas}
              onChange={(e) => setSelectedKelas(e.target.value)}
              className="mt-0.5 border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-bold text-indigo-900 bg-indigo-50/50"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.namaKelas}>
                  Kelas {c.namaKelas} — Wali: {c.waliKelasNama}
                </option>
              ))}
            </select>
          </div>

          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setMode("legger")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                mode === "legger"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1. Import & Kelola Legger ({subjects.length} Mapel Aktif)
            </button>
            <button
              type="button"
              onClick={() => setMode("cetak_rapor")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                mode === "cetak_rapor"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              2. Cetak Laporan Hasil Belajar Murid
            </button>
          </div>
        </div>

        {mode === "legger" ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-indigo-600" />
              <span>Template CSV</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shadow-sm">
              <Upload className="w-3.5 h-3.5" />
              <span>Import Legger CSV</span>
              <input
                type="file"
                accept=".csv,.txt"
                onChange={handleFileImport}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Input Murid</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <select
              value={selectedRaporNisn}
              onChange={(e) => setSelectedRaporNisn(e.target.value)}
              className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
            >
              {classStudents.map((s) => (
                <option key={s.nisn} value={s.nisn}>
                  {s.nama} ({s.nisn})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        )}
      </div>

      {/* MODE 1: TABEL LEGGER KELAS */}
      {mode === "legger" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-slate-800">
                Legger Nilai Kelas {selectedKelas} ({classStudents.length}{" "}
                Murid)
              </h3>
              <p className="text-xs text-slate-500">
                Menampilkan {subjects.length} mata pelajaran aktif (dari
                kapasitas {importableSubjects.length} slot legger) + Otomatis
                Rata-rata & Peringkat.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase border-b">
                <tr>
                  <th className="px-3 py-3 sticky left-0 bg-slate-100 z-10">
                    NISN
                  </th>
                  <th className="px-3 py-3 sticky left-24 bg-slate-100 z-10 min-w-[160px]">
                    Nama Murid
                  </th>
                  <th className="px-2 py-3 text-center">L/P</th>
                  {subjects.map((s) => (
                    <th
                      key={s.kodeMapel}
                      className="px-2 py-3 text-center font-mono"
                    >
                      {s.kodeMapel}
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center bg-indigo-50 text-indigo-900">
                    Rata2
                  </th>
                  <th className="px-3 py-3 text-center bg-amber-50 text-amber-900">
                    Rank Kls
                  </th>
                  <th className="px-3 py-3 text-center bg-emerald-50 text-emerald-900">
                    Rank Tkt
                  </th>
                  <th className="px-3 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {classStudents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={18}
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      Belum ada data legger pada kelas {selectedKelas} di
                      periode ini. Silakan Import CSV atau klik Input Murid.
                    </td>
                  </tr>
                ) : (
                  classStudents.map((st) => (
                    <tr key={st.nisn} className="hover:bg-slate-50">
                      <td className="px-3 py-2.5 font-mono sticky left-0 bg-white">
                        {st.nisn}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-slate-800 sticky left-24 bg-white">
                        {st.nama}
                      </td>
                      <td className="px-2 py-2.5 text-center">{st.jk}</td>
                      {subjects.map((s) => {
                        const val = Number(st.nilai?.[s.kodeMapel] ?? 0);
                        const kktp =
                          kktpMap[`${st.tingkat}_${s.kodeMapel}`]?.kktp ?? 75;
                        return (
                          <td
                            key={s.kodeMapel}
                            className={`px-2 py-2.5 text-center font-medium ${
                              val < kktp
                                ? "text-rose-600 font-bold bg-rose-50/40"
                                : "text-slate-700"
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                      <td className="px-3 py-2.5 text-center font-extrabold text-indigo-800 bg-indigo-50/40">
                        {st.rataRata}
                      </td>
                      <td className="px-3 py-2.5 text-center font-bold text-amber-700 bg-amber-50/40">
                        #{st.peringkatRataKelas}
                      </td>
                      <td className="px-3 py-2.5 text-center font-bold text-emerald-700 bg-emerald-50/40">
                        #{st.peringkatRataTingkatan}
                      </td>
                      <td className="px-3 py-2.5 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRaporNisn(st.nisn);
                            setMode("cetak_rapor");
                          }}
                          className="text-indigo-600 font-bold hover:underline"
                        >
                          Rapor
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteStudent(st.nisn)}
                          className="text-rose-600 hover:underline"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODE 2: CETAK LAPORAN HASIL BELAJAR MURID (RAPOR ANALISIS SIAP PRINT) */}
      {mode === "cetak_rapor" && raporStudent && (
        <div className="print-sheet bg-white rounded-2xl border border-slate-200 p-8 shadow-md max-w-4xl mx-auto">
          {/* KOP SURAT RESMI SEKOLAH */}
          <div className="flex items-center justify-between gap-4 border-b-4 border-double border-slate-800 pb-4">
            <DefaultEmblem type="pemda" url={schoolProfile.urlLogoPemda} />
            <div className="text-center flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {schoolProfile.namaPemda}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {schoolProfile.namaDinas}
              </div>
              <div className="text-xl font-black uppercase tracking-tight text-slate-900 mt-0.5">
                {schoolProfile.namaSekolah}
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                NPSN: {schoolProfile.npsn} • NSS: {schoolProfile.nss} • Telp:{" "}
                {schoolProfile.noTelp} • Email: {schoolProfile.email}
              </div>
            </div>
            <DefaultEmblem type="sekolah" url={schoolProfile.urlLogoSekolah} />
          </div>

          <div className="text-center my-5">
            <h3 className="text-base font-extrabold uppercase underline tracking-wide text-slate-900">
              LAPORAN ANALISIS CAPAIAN HASIL BELAJAR MURID
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Tahun Ajaran {activePeriod.tahunAjaran} — Semester{" "}
              {activePeriod.semester}
            </p>
          </div>

          {/* Identitas Murid */}
          <div className="grid grid-cols-2 gap-4 text-xs mb-5 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="space-y-1">
              <div className="flex">
                <span className="w-32 text-slate-500">Nama Peserta Didik</span>
                <span className="font-bold text-slate-900">
                  : {raporStudent.nama}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">NIS / NISN</span>
                <span className="font-mono font-semibold">
                  : {raporStudent.nisn}
                </span>
              </div>
              <div className="flex">
                <span className="w-32 text-slate-500">Jenis Kelamin</span>
                <span>
                  : {raporStudent.jk === "L" ? "Laki-laki" : "Perempuan"}
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex">
                <span className="w-36 text-slate-500">Kelas / Tingkat</span>
                <span className="font-bold">
                  : Kelas {raporStudent.kelas} (Tingkat {raporStudent.tingkat})
                </span>
              </div>
              <div className="flex">
                <span className="w-36 text-slate-500">Wali Kelas</span>
                <span>: {activeClassObj?.waliKelasNama || "-"}</span>
              </div>
              <div className="flex">
                <span className="w-36 text-slate-500">Ketuntasan KKTP</span>
                <span className="font-bold text-emerald-700">
                  : {raporStudent.jumlahTuntas} dari {raporStudent.totalMapel}{" "}
                  Mapel Tuntas
                </span>
              </div>
            </div>
          </div>

          {/* Tabel Nilai Rapor Analisis */}
          <table className="w-full text-xs border-collapse border border-slate-400 mb-5">
            <thead>
              <tr className="bg-slate-100 text-slate-800">
                <th className="border border-slate-400 px-2.5 py-2 text-center w-10">
                  No
                </th>
                <th className="border border-slate-400 px-3 py-2 text-left">
                  Mata Pelajaran
                </th>
                <th className="border border-slate-400 px-2.5 py-2 text-center w-16">
                  KKTP
                </th>
                <th className="border border-slate-400 px-2.5 py-2 text-center w-16">
                  Nilai
                </th>
                <th className="border border-slate-400 px-3 py-2 text-center w-28">
                  Keterangan
                </th>
                <th className="border border-slate-400 px-2.5 py-2 text-center w-24">
                  Rank Kelas
                </th>
                <th className="border border-slate-400 px-2.5 py-2 text-center w-24">
                  Rank Tingkat
                </th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subj, idx) => {
                const kode = subj.kodeMapel;
                const nilai = Number(raporStudent.nilai?.[kode] ?? 0);
                const kktp =
                  kktpMap[`${raporStudent.tingkat}_${kode}`]?.kktp ?? 75;
                const tuntas = nilai >= kktp;
                return (
                  <tr key={kode}>
                    <td className="border border-slate-400 px-2.5 py-1.5 text-center">
                      {idx + 1}
                    </td>
                    <td className="border border-slate-400 px-3 py-1.5 font-medium">
                      {subj.namaMapel}
                    </td>
                    <td className="border border-slate-400 px-2.5 py-1.5 text-center">
                      {kktp}
                    </td>
                    <td className="border border-slate-400 px-2.5 py-1.5 text-center font-bold">
                      {nilai}
                    </td>
                    <td
                      className={`border border-slate-400 px-3 py-1.5 text-center font-semibold ${
                        tuntas ? "text-emerald-700" : "text-rose-700"
                      }`}
                    >
                      {tuntas ? "Tuntas" : "Belum Tuntas"}
                    </td>
                    <td className="border border-slate-400 px-2.5 py-1.5 text-center">
                      {raporStudent.peringkatMapelKelas[kode]} /{" "}
                      {raporStudent.totalSiswaKelas}
                    </td>
                    <td className="border border-slate-400 px-2.5 py-1.5 text-center">
                      {raporStudent.peringkatMapelTingkatan[kode]} /{" "}
                      {raporStudent.totalSiswaTingkatan}
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-slate-50 font-bold">
                <td
                  colSpan={3}
                  className="border border-slate-400 px-3 py-2 text-right"
                >
                  Jumlah & Rata-Rata Nilai Keseluruhan
                </td>
                <td className="border border-slate-400 px-2.5 py-2 text-center text-indigo-900">
                  {raporStudent.rataRata}
                </td>
                <td className="border border-slate-400 px-3 py-2 text-center">
                  Total: {raporStudent.totalNilai}
                </td>
                <td className="border border-slate-400 px-2.5 py-2 text-center text-amber-800">
                  Rank #{raporStudent.peringkatRataKelas}
                </td>
                <td className="border border-slate-400 px-2.5 py-2 text-center text-emerald-800">
                  Rank #{raporStudent.peringkatRataTingkatan}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Blok Tanda Tangan Resmi (Kepala Sekolah & Wali Kelas) */}
          <div className="grid grid-cols-2 gap-8 text-xs mt-8 pt-2">
            <div className="text-center">
              <p className="text-slate-600">Mengetahui,</p>
              <p className="font-bold text-slate-800">Kepala Sekolah</p>
              <div className="h-16" />
              <p className="font-bold underline text-slate-900">
                {schoolProfile.kepalaSekolahNama}
              </p>
              <p className="text-slate-600">
                NIP. {schoolProfile.kepalaSekolahNip}
              </p>
            </div>
            <div className="text-center">
              <p className="text-slate-600">
                {schoolProfile.tempatCetak}, {schoolProfile.tanggalCetak}
              </p>
              <p className="font-bold text-slate-800">
                Wali Kelas {raporStudent.kelas}
              </p>
              <div className="h-16" />
              <p className="font-bold underline text-slate-900">
                {activeClassObj?.waliKelasNama || "-"}
              </p>
              <p className="text-slate-600">
                NIP. {activeClassObj?.waliKelasNip || "-"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tambah Murid Manual ke Legger */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="font-bold text-base text-slate-900">
                Input Data Nilai Murid — Kelas {selectedKelas}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!manualStudent.nisn.trim() || !manualStudent.nama.trim())
                  return;
                onUpsertStudents([
                  {
                    nisn: manualStudent.nisn.trim(),
                    nama: manualStudent.nama.trim(),
                    jk: manualStudent.jk,
                    kelas: selectedKelas,
                    nilai: manualStudent.nilai,
                  },
                ]);
                setShowAddModal(false);
              }}
              className="space-y-4 text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    NIS / NISN
                  </label>
                  <input
                    type="text"
                    required
                    value={manualStudent.nisn}
                    onChange={(e) =>
                      setManualStudent({
                        ...manualStudent,
                        nisn: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={manualStudent.nama}
                    onChange={(e) =>
                      setManualStudent({
                        ...manualStudent,
                        nama: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={manualStudent.jk}
                    onChange={(e) =>
                      setManualStudent({ ...manualStudent, jk: e.target.value })
                    }
                    className="w-full border rounded-lg px-3 py-2"
                  >
                    <option value="L">Laki-laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                  Input Nilai 12 Mata Pelajaran (0 - 100)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {subjects.map((s) => (
                    <div
                      key={s.kodeMapel}
                      className="bg-slate-50 p-2 rounded-lg border"
                    >
                      <label className="block text-[11px] font-bold text-indigo-700">
                        {s.kodeMapel}
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={manualStudent.nilai[s.kodeMapel] ?? 80}
                        onChange={(e) =>
                          setManualStudent({
                            ...manualStudent,
                            nilai: {
                              ...manualStudent.nilai,
                              [s.kodeMapel]: Number(e.target.value),
                            },
                          })
                        }
                        className="w-full border bg-white rounded px-2 py-1 mt-1 text-sm font-bold"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
                >
                  Simpan ke Legger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 4: GURU MATA PELAJARAN ("Capaian Kualitas/Mutu Pembelajaran Guru Dengan Dasar KKTP Guru")
// ============================================================================
function GuruMapelView({
  subjects,
  classes,
  kktpMap,
  analytics,
  schoolProfile,
  activePeriod,
  loggedInUser,
}) {
  const [selectedKode, setSelectedKode] = useState(
    loggedInUser?.assignedMapel ||
      subjects[3]?.kodeMapel ||
      subjects[0]?.kodeMapel ||
      "MTK"
  );
  const [filterTingkat, setFilterTingkat] = useState("ALL");

  useEffect(() => {
    if (
      subjects.length > 0 &&
      !subjects.some((s) => s.kodeMapel === selectedKode)
    ) {
      setSelectedKode(subjects[0].kodeMapel);
    }
  }, [subjects, selectedKode]);

  const activeSubject = useMemo(
    () => subjects.find((s) => s.kodeMapel === selectedKode) || subjects[0],
    [subjects, selectedKode]
  );

  // Filter siswa sesuai tingkatan yang dipilih
  const filteredStudents = useMemo(() => {
    if (filterTingkat === "ALL") return analytics.students;
    return analytics.students.filter((s) => s.tingkat === filterTingkat);
  }, [analytics.students, filterTingkat]);

  // Statistik Keseluruhan Guru pada Mapel Terpilih
  const guruOverallStats = useMemo(() => {
    const kktpRef =
      filterTingkat !== "ALL"
        ? kktpMap[`${filterTingkat}_${selectedKode}`]?.kktp ?? 75
        : Math.round(
            ["7", "8", "9"].reduce(
              (acc, t) => acc + (kktpMap[`${t}_${selectedKode}`]?.kktp ?? 75),
              0
            ) / 3
          );

    const scores = filteredStudents.map((s) => Number(s.nilai?.[selectedKode]));
    const stats = hitungStatistikMapel(scores, kktpRef);

    // Hitung ketuntasan akurat berdasarkan KKTP tingkat masing-masing siswa
    const tuntasAktual = filteredStudents.filter((s) => {
      const kktpSiswa =
        kktpMap[`${s.tingkat}_${selectedKode}`]?.kktp ?? kktpRef;
      return Number(s.nilai?.[selectedKode]) >= kktpSiswa;
    }).length;

    const persenTuntas =
      filteredStudents.length > 0
        ? Number(((tuntasAktual / filteredStudents.length) * 100).toFixed(1))
        : 0;

    return {
      ...stats,
      kktpRef,
      jumlahTuntas: tuntasAktual,
      jumlahBelumTuntas: filteredStudents.length - tuntasAktual,
      persenKetuntasan: persenTuntas,
    };
  }, [filteredStudents, selectedKode, filterTingkat, kktpMap]);

  // Rincian Per Kelas untuk Mapel Terpilih
  const perClassBreakdown = useMemo(() => {
    const targetClasses =
      filterTingkat === "ALL"
        ? classes
        : classes.filter((c) => c.tingkat === filterTingkat);

    return targetClasses.map((cls) => {
      const siswaKelas = analytics.byKelas[cls.namaKelas] || [];
      const kktpKelas = kktpMap[`${cls.tingkat}_${selectedKode}`]?.kktp ?? 75;
      const scores = siswaKelas.map((s) => Number(s.nilai?.[selectedKode]));
      const stats = hitungStatistikMapel(scores, kktpKelas);

      return {
        kelas: cls.namaKelas,
        tingkat: cls.tingkat,
        kktp: kktpKelas,
        ...stats,
      };
    });
  }, [classes, filterTingkat, analytics.byKelas, kktpMap, selectedKode]);

  // Daftar Murid yang Belum Tuntas KKTP (Untuk Program Remedial Guru)
  const remedialStudents = useMemo(() => {
    return filteredStudents
      .map((s) => {
        const kktpSiswa = kktpMap[`${s.tingkat}_${selectedKode}`]?.kktp ?? 75;
        const nilai = Number(s.nilai?.[selectedKode] ?? 0);
        return {
          ...s,
          nilaiMapel: nilai,
          kktpSiswa,
          selisih: nilai - kktpSiswa,
        };
      })
      .filter((s) => s.nilaiMapel < s.kktpSiswa)
      .sort((a, b) => a.nilaiMapel - b.nilaiMapel);
  }, [filteredStudents, kktpMap, selectedKode]);

  return (
    <div className="space-y-6">
      {/* Header & Pemilih Mata Pelajaran Guru */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Analisis Mutu Pembelajaran Guru Mata Pelajaran
          </span>
          <h2 className="text-xl font-extrabold text-slate-900">
            {activeSubject?.namaMapel} ({activeSubject?.kodeMapel})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Guru Pengampu: <strong>{activeSubject?.guruNama}</strong> • Periode
            TA {activePeriod.tahunAjaran} ({activePeriod.semester})
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedKode}
            onChange={(e) => setSelectedKode(e.target.value)}
            className="border border-slate-300 rounded-xl px-3.5 py-2 text-xs font-bold text-indigo-900 bg-indigo-50/60"
          >
            {subjects.map((s) => (
              <option key={s.kodeMapel} value={s.kodeMapel}>
                {s.kodeMapel} — {s.namaMapel} ({s.guruNama})
              </option>
            ))}
          </select>

          <select
            value={filterTingkat}
            onChange={(e) => setFilterTingkat(e.target.value)}
            className="border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold"
          >
            <option value="ALL">Semua Tingkatan (7, 8, 9)</option>
            <option value="7">Tingkat 7</option>
            <option value="8">Tingkat 8</option>
            <option value="9">Tingkat 9</option>
          </select>
        </div>
      </div>

      {/* 5 Kartu Ukuran Pemusatan Data & Ketuntasan KKTP */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <span className="text-[11px] font-bold uppercase text-slate-500">
            Rata-Rata Capaian
          </span>
          <div className="text-2xl font-black text-indigo-700 mt-1">
            {guruOverallStats.rataRata}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            KKTP Acuan: <strong>{guruOverallStats.kktpRef}</strong>
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <span className="text-[11px] font-bold uppercase text-slate-500">
            Nilai Tertinggi
          </span>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            {guruOverallStats.tertinggi}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Skor Maksimum Murid</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <span className="text-[11px] font-bold uppercase text-slate-500">
            Nilai Terendah
          </span>
          <div className="text-2xl font-black text-rose-600 mt-1">
            {guruOverallStats.terendah}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">Skor Minimum Murid</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <span className="text-[11px] font-bold uppercase text-slate-500">
            Simpangan Baku
          </span>
          <div className="text-2xl font-black text-slate-800 mt-1">
            {guruOverallStats.simpanganBaku}
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Sebaran / Variasi Nilai
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm col-span-2 sm:col-span-1">
          <span className="text-[11px] font-bold uppercase text-slate-500">
            Ketuntasan KKTP
          </span>
          <div className="text-2xl font-black text-amber-600 mt-1">
            {guruOverallStats.persenKetuntasan}%
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            {guruOverallStats.jumlahTuntas} Tuntas /{" "}
            {guruOverallStats.jumlahBelumTuntas} Belum
          </p>
        </div>
      </div>

      {/* Grafik & Tabel Capaian Per Kelas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-1">
            Grafik Capaian Mutu Antar Kelas ({activeSubject?.kodeMapel})
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Perbandingan Rata-rata Kelas terhadap KKTP Guru dan Target Sekolah (
            {schoolProfile.targetSekolah}).
          </p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={perClassBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="kelas"
                  tick={{ fontSize: 12, fontWeight: 700 }}
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <ReferenceLine
                  y={schoolProfile.targetSekolah}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{
                    value: "Target Sekolah",
                    fontSize: 10,
                    fill: "#b45309",
                  }}
                />
                <Bar
                  dataKey="rataRata"
                  name="Rata-Rata Kelas"
                  fill="#4f46e5"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="kktp"
                  name="KKTP Guru"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-x-auto">
          <h3 className="font-bold text-slate-800 text-sm mb-1">
            Statistik Pemusatan Data Per Rombongan Belajar
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Rincian Mean, Max, Min, Simpangan Baku, dan Ketuntasan Belajar
            berbasis KKTP.
          </p>
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 uppercase border-b">
              <tr>
                <th className="px-3 py-2.5">Kelas</th>
                <th className="px-3 py-2.5 text-center">KKTP</th>
                <th className="px-3 py-2.5 text-center">Rata2</th>
                <th className="px-3 py-2.5 text-center">Max / Min</th>
                <th className="px-3 py-2.5 text-center">Simp. Baku</th>
                <th className="px-3 py-2.5 text-center">Tuntas</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {perClassBreakdown.map((row) => (
                <tr key={row.kelas} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-bold text-indigo-700">
                    {row.kelas}
                  </td>
                  <td className="px-3 py-2.5 text-center">{row.kktp}</td>
                  <td className="px-3 py-2.5 text-center font-extrabold text-slate-900">
                    {row.rataRata}
                  </td>
                  <td className="px-3 py-2.5 text-center text-slate-600">
                    {row.tertinggi} / {row.terendah}
                  </td>
                  <td className="px-3 py-2.5 text-center font-mono">
                    {row.simpanganBaku}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span className="px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-700">
                      {row.persenKetuntasan}% ({row.jumlahTuntas}/
                      {row.jumlahSiswa})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daftar Murid Perlu Tindak Lanjut / Remedial (Di Bawah KKTP) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 text-sm mb-1">
          Daftar Murid Belum Mencapai KKTP ({remedialStudents.length} Murid)
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Rekomendasi sasaran program remedial pada mata pelajaran{" "}
          {activeSubject?.namaMapel}.
        </p>

        {remedialStudents.length === 0 ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>
              Seluruh murid pada filter ini telah tuntas melampaui KKTP!
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-rose-50/70 text-rose-900 uppercase border-b border-rose-100">
                <tr>
                  <th className="px-4 py-2.5">NISN</th>
                  <th className="px-4 py-2.5">Nama Murid</th>
                  <th className="px-4 py-2.5">Kelas</th>
                  <th className="px-4 py-2.5 text-center">KKTP</th>
                  <th className="px-4 py-2.5 text-center">Nilai</th>
                  <th className="px-4 py-2.5 text-center">Selisih</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {remedialStudents.map((st) => (
                  <tr key={st.nisn} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-mono">{st.nisn}</td>
                    <td className="px-4 py-2.5 font-semibold">{st.nama}</td>
                    <td className="px-4 py-2.5">{st.kelas}</td>
                    <td className="px-4 py-2.5 text-center">{st.kktpSiswa}</td>
                    <td className="px-4 py-2.5 text-center font-bold text-rose-600">
                      {st.nilaiMapel}
                    </td>
                    <td className="px-4 py-2.5 text-center font-mono text-rose-700">
                      {st.selisih}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 5: KEPALA SEKOLAH
// Cabang 1: "Lihat Detail Rekap Nilai"
// Cabang 2: "Capaian Kualitas Pembelajaran Per Mapel dan Klasikal 1 Sekolah"
// ============================================================================
function KepalaSekolahView({
  tab: controlledTab,
  setTab: setControlledTab,
  analytics,
  subjects,
  classes,
  kktpMap,
  schoolProfile,
  activePeriod,
}) {
  const [internalTab, setInternalTab] = useState("klasikal_sekolah"); // 'klasikal_sekolah' | 'detail_rekap_nilai'
  const tab = controlledTab ?? internalTab;
  const setTab = setControlledTab ?? setInternalTab;
  const [filterKelas, setFilterKelas] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecapStudents = useMemo(() => {
    return analytics.students
      .filter((s) => (filterKelas === "ALL" ? true : s.kelas === filterKelas))
      .filter((s) =>
        searchQuery.trim()
          ? s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.nisn.includes(searchQuery.trim())
          : true
      )
      .sort((a, b) => b.rataRata - a.rataRata);
  }, [analytics.students, filterKelas, searchQuery]);

  const selisihTarget = Number(
    (
      analytics.rataKlasikalSekolah - Number(schoolProfile.targetSekolah || 82)
    ).toFixed(2)
  );

  return (
    <div className="space-y-6">
      {/* Header Eksekutif Kepala Sekolah */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Dashboard Eksekutif Kepala Sekolah
          </span>
          <h2 className="text-xl font-extrabold text-slate-900">
            Supervisi Mutu Pembelajaran & Rekapitulasi Hasil Belajar
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {schoolProfile.namaSekolah} • TA {activePeriod.tahunAjaran} Semester{" "}
            {activePeriod.semester}
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab("klasikal_sekolah")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              tab === "klasikal_sekolah"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Capaian Mutu Per Mapel & Klasikal 1 Sekolah
          </button>
          <button
            type="button"
            onClick={() => setTab("detail_rekap_nilai")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              tab === "detail_rekap_nilai"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Lihat Detail Rekap Nilai Murid
          </button>
        </div>
      </div>

      {/* CABANG KANAN FLOWCHART: CAPAIAN KUALITAS PEMBELAJARAN PER MAPEL & KLASIKAL 1 SEKOLAH */}
      {tab === "klasikal_sekolah" && (
        <div className="space-y-6">
          {/* KPI Klasikal 1 Sekolah */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-indigo-700 to-blue-800 text-white rounded-2xl p-5 shadow-sm">
              <span className="text-xs uppercase font-bold text-indigo-200">
                Rata-Rata Klasikal 1 Sekolah
              </span>
              <div className="text-3xl font-black mt-1">
                {analytics.rataKlasikalSekolah}
              </div>
              <p className="text-xs text-indigo-200 mt-1">
                Target Sekolah: <strong>{schoolProfile.targetSekolah}</strong> (
                {selisihTarget >= 0 ? `+${selisihTarget}` : selisihTarget})
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500">
                Ketuntasan Klasikal Sekolah
              </span>
              <div className="text-3xl font-black text-emerald-600 mt-1">
                {analytics.rataKetuntasanSekolah}%
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Rata-rata ketuntasan KKTP 12 mapel
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500">
                Populasi Dinilai
              </span>
              <div className="text-3xl font-black text-slate-900 mt-1">
                {analytics.students.length}{" "}
                <span className="text-sm font-semibold">Murid</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Tersebar di {classes.length} Rombongan Belajar
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <span className="text-xs uppercase font-bold text-slate-500">
                Status Target Sekolah
              </span>
              <div className="text-lg font-extrabold text-amber-600 mt-2">
                {selisihTarget >= 0
                  ? "Melampaui Target"
                  : "Dalam Pencapaian Target"}
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Evaluasi Lintas 12 Mata Pelajaran
              </p>
            </div>
          </div>

          {/* Grafik Evaluasi Mutu 12 Mata Pelajaran */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-base mb-1">
              Grafik Capaian Kualitas Pembelajaran Per Mata Pelajaran (1
              Sekolah)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Komparasi Rata-rata Sekolah dan Rata-rata KKTP pada seluruh 12
              mata pelajaran terhadap garis Target Sekolah (
              {schoolProfile.targetSekolah}).
            </p>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.mutuPerMapel}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="kodeMapel"
                    tick={{ fontSize: 11, fontWeight: 700 }}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <ReferenceLine
                    y={Number(schoolProfile.targetSekolah)}
                    stroke="#ef4444"
                    strokeDasharray="4 4"
                    label={{
                      value: `Target (${schoolProfile.targetSekolah})`,
                      fontSize: 11,
                      fill: "#dc2626",
                    }}
                  />
                  <Bar
                    dataKey="rataRata"
                    name="Rata-Rata Sekolah"
                    fill="#4f46e5"
                    radius={[5, 5, 0, 0]}
                  />
                  <Bar
                    dataKey="kktp"
                    name="Rata-Rata KKTP"
                    fill="#10b981"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tabel Rekap Mutu Pembelajaran Per Mapel & Klasikal */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b bg-slate-50">
              <h3 className="font-bold text-slate-800 text-sm">
                Matriks Capaian Kualitas Pembelajaran Per Mapel & Klasikal 1
                Sekolah
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 text-slate-700 uppercase border-b">
                  <tr>
                    <th className="px-4 py-3">Kode</th>
                    <th className="px-4 py-3">Mata Pelajaran</th>
                    <th className="px-4 py-3">Guru Pengampu</th>
                    <th className="px-3 py-3 text-center">KKTP</th>
                    <th className="px-3 py-3 text-center">Rata2</th>
                    <th className="px-3 py-3 text-center">Max / Min</th>
                    <th className="px-3 py-3 text-center">Simp. Baku</th>
                    <th className="px-3 py-3 text-center">Ketuntasan</th>
                    <th className="px-4 py-3">Predikat Mutu</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {analytics.mutuPerMapel.map((m) => (
                    <tr key={m.kodeMapel} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono font-bold text-indigo-700">
                        {m.kodeMapel}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-800">
                        {m.namaMapel}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{m.guruNama}</td>
                      <td className="px-3 py-3 text-center">{m.kktp}</td>
                      <td className="px-3 py-3 text-center font-extrabold text-slate-900">
                        {m.rataRata}
                      </td>
                      <td className="px-3 py-3 text-center text-slate-600">
                        {m.tertinggi} / {m.terendah}
                      </td>
                      <td className="px-3 py-3 text-center font-mono">
                        {m.simpanganBaku}
                      </td>
                      <td className="px-3 py-3 text-center font-bold text-emerald-700">
                        {m.persenKetuntasan}%
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            m.statusMutu.includes("Sangat Baik")
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : m.statusMutu.includes("Baik")
                              ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                              : "bg-amber-50 text-amber-800 border border-amber-200"
                          }`}
                        >
                          {m.statusMutu}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CABANG KIRI-KANAN FLOWCHART: LIHAT DETAIL REKAP NILAI MURID */}
      {tab === "detail_rekap_nilai" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-800 text-base">
                Detail Rekapitulasi Nilai & Peringkat Peserta Didik
              </h3>
              <p className="text-xs text-slate-500">
                Menampilkan seluruh skor 12 mapel, rata-rata, peringkat kelas,
                dan peringkat tingkatan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Cari Nama / NISN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-slate-300 rounded-xl px-3 py-1.5 text-xs"
              />
              <select
                value={filterKelas}
                onChange={(e) => setFilterKelas(e.target.value)}
                className="border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-bold"
              >
                <option value="ALL">Semua Kelas</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.namaKelas}>
                    Kelas {c.namaKelas}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 text-slate-700 uppercase border-b">
                <tr>
                  <th className="px-3 py-3">NISN</th>
                  <th className="px-3 py-3 min-w-[160px]">Nama Murid</th>
                  <th className="px-2 py-3 text-center">Kls</th>
                  {subjects.map((s) => (
                    <th
                      key={s.kodeMapel}
                      className="px-2 py-3 text-center font-mono"
                    >
                      {s.kodeMapel}
                    </th>
                  ))}
                  <th className="px-3 py-3 text-center bg-indigo-50 text-indigo-900">
                    Rata2
                  </th>
                  <th className="px-3 py-3 text-center bg-amber-50 text-amber-900">
                    Rank Kls
                  </th>
                  <th className="px-3 py-3 text-center bg-emerald-50 text-emerald-900">
                    Rank Tkt
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredRecapStudents.map((st) => (
                  <tr key={st.nisn} className="hover:bg-slate-50">
                    <td className="px-3 py-2.5 font-mono">{st.nisn}</td>
                    <td className="px-3 py-2.5 font-semibold text-slate-800">
                      {st.nama}
                    </td>
                    <td className="px-2 py-2.5 text-center font-bold text-indigo-700">
                      {st.kelas}
                    </td>
                    {subjects.map((s) => {
                      const val = Number(st.nilai?.[s.kodeMapel] ?? 0);
                      const kktp =
                        kktpMap[`${st.tingkat}_${s.kodeMapel}`]?.kktp ?? 75;
                      return (
                        <td
                          key={s.kodeMapel}
                          className={`px-2 py-2.5 text-center ${
                            val < kktp
                              ? "text-rose-600 font-bold"
                              : "text-slate-700"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                    <td className="px-3 py-2.5 text-center font-extrabold text-indigo-900 bg-indigo-50/40">
                      {st.rataRata}
                    </td>
                    <td className="px-3 py-2.5 text-center font-bold text-amber-800 bg-amber-50/40">
                      #{st.peringkatRataKelas}
                    </td>
                    <td className="px-3 py-2.5 text-center font-bold text-emerald-800 bg-emerald-50/40">
                      #{st.peringkatRataTingkatan}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
