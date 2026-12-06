
export type RoleType = 'DIREKSI' | 'HR' | 'MANAJER_OPS' | 'KARYAWAN';

export type DivisionName =
  | 'Operasional Logistik'
  | 'Transportasi Laut'
  | 'Transportasi Darat'
  | 'Container Management'
  | 'Pergudangan (Warehouse)'
  | 'Sales & Customer Service'
  | 'Human Resources (HR)'
  | 'Keuangan (Finance)'
  | 'Teknologi Informasi (IT)';

export type CareerLevel =
  | 'Staf Junior'
  | 'Staf'
  | 'Staf Senior'
  | 'Supervisor'
  | 'Asisten Manajer'
  | 'Manajer'
  | 'Direktur';

export interface DivisionMeta {
  name: DivisionName;
  shortName: string;
  induk: 'Operasional' | 'Komersial' | 'Keuangan & SDM';
  count2026: number;
  proportion: string;
  target2031: number;
  retirees: number;
  netGap: number;
  competencyGap: string;
  quarterPriority: 'Kuartal I' | 'Kuartal II' | 'Kuartal III/IV';
  kpis: { metric: string; target: string; weight: number }[];
}

export interface Employee {
  id: string;
  nik: string;
  name: string;
  division: DivisionName;
  position: string;
  level: CareerLevel;
  status: 'PKWTT' | 'PKWT';
  location: 'Kantor Pusat Surabaya' | 'Pelabuhan Tanjung Perak' | 'Depo Kontainer Gresik' | 'Gudang Transit Kalianak' | 'Cabang Samarinda';
  regionCode: 'SURABAYA' | 'JAKARTA' | 'SAMARINDA' | 'MAKASSAR' | 'SEMARANG';
  joinYear: number;
  baseSalary: number;
  certAllowance: number;
  kpiScore: number;
  coreValuesScore: number;
  k3Score: number;
  potentialScore: 1 | 2 | 3; // 1: Low, 2: Mod, 3: High
  attendanceToday: 'Hadir' | 'Shift Malam' | 'Dinas Luar' | 'Cuti';
  docs: { ktp: boolean; skck: boolean; ijazah: boolean; pasfoto: boolean };
  email: string;
  phone: string;
}

export interface JobAnalysisItem {
  id: number;
  title: string;
  division: string;
  education: string;
  experience: string;
  purpose: string;
  duties: string[];
  hardSkills: string[];
  softSkills: string[];
  techApps: string[];
  certifications: string[];
  competencies: { technical: string[]; managerial: string[]; behavioral: string[] };
}

export interface Candidate {
  id: string;
  regCode: string;
  name: string;
  position: string;
  division: DivisionName;
  levelType: 'Staf' | 'Manajer';
  channel: 'Portal Karir Resmi' | 'Campus Hiring PPNS' | 'Job Portal / LinkedIn';
  quarter: 'Kuartal I' | 'Kuartal II' | 'Kuartal III/IV';
  stage: number; // 0..7
  tiuScore: number;
  tkbScore: number;
  mcuStatus: 'Belum' | 'Fit to Work (Lulus 6 Param & Ishihara)' | 'Proses Lab';
  notes: string;
}

export interface CertificationRecord {
  id: string;
  empId: string;
  empName: string;
  division: DivisionName;
  certName: string;
  issuer: string;
  expiryDate: string;
  daysRemaining: number;
  serviceBondMonths: number;
  knowledgeSharingDone: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorRole: RoleType;
  module: string;
  action: string;
  detail: string;
  pdpCompliance: string;
}

export const DIVISIONS_META: DivisionMeta[] = [
  {
    name: 'Operasional Logistik',
    shortName: 'Ops Logistik',
    induk: 'Operasional',
    count2026: 30,
    proportion: '20,69%',
    target2031: 60,
    retirees: 2,
    netGap: 32,
    competencyGap: 'Belum menguasai integrasi sistem rantai pasok digital door-to-door.',
    quarterPriority: 'Kuartal I',
    kpis: [
      { metric: 'On-Time Delivery Rate', target: '≥ 98%', weight: 35 },
      { metric: 'Cargo Damage Rate', target: '≤ 0,05%', weight: 35 },
    ],
  },
  {
    name: 'Transportasi Laut',
    shortName: 'Trans. Laut',
    induk: 'Operasional',
    count2026: 25,
    proportion: '17,24%',
    target2031: 45,
    retirees: 2,
    netGap: 22,
    competencyGap: 'Kurangnya lisensi keagenan kapal maritim dan pemahaman aturan IMDG Code.',
    quarterPriority: 'Kuartal I',
    kpis: [
      { metric: 'Vessel Schedule Compliance', target: '≥ 96%', weight: 40 },
      { metric: 'Kecepatan Penerbitan B/L', target: '< 2 Jam', weight: 30 },
    ],
  },
  {
    name: 'Transportasi Darat',
    shortName: 'Trans. Darat',
    induk: 'Operasional',
    count2026: 20,
    proportion: '13,79%',
    target2031: 35,
    retirees: 1,
    netGap: 16,
    competencyGap: 'Kurangnya sertifikasi K3 Transportasi Darat & Manajemen armada GPS.',
    quarterPriority: 'Kuartal I',
    kpis: [
      { metric: 'Utilitas Armada Truk', target: '≥ 85%', weight: 35 },
      { metric: 'Zero Traffic Accident', target: '100%', weight: 35 },
    ],
  },
  {
    name: 'Container Management',
    shortName: 'Container',
    induk: 'Operasional',
    count2026: 15,
    proportion: '10,34%',
    target2031: 25,
    retirees: 0,
    netGap: 10,
    competencyGap: 'Belum seluruh staf memiliki sertifikasi inspektur kontainer IICL.',
    quarterPriority: 'Kuartal I',
    kpis: [
      { metric: 'Akurasi Pencatatan Stok Kontainer', target: '100%', weight: 40 },
      { metric: 'Rata-rata Turnaround Time', target: '< 3 Hari', weight: 30 },
    ],
  },
  {
    name: 'Pergudangan (Warehouse)',
    shortName: 'Warehouse',
    induk: 'Operasional',
    count2026: 15,
    proportion: '10,34%',
    target2031: 20,
    retirees: 1,
    netGap: 6,
    competencyGap: 'Lisensi operator forklift belum merata; belum mahir sistem WMS modern.',
    quarterPriority: 'Kuartal I',
    kpis: [
      { metric: 'Akurasi Stock Opname Gudang', target: '≥ 99,5%', weight: 40 },
      { metric: 'Kecepatan Stuffing/Unstuffing LCL', target: '< 4 Jam/TEU', weight: 30 },
    ],
  },
  {
    name: 'Sales & Customer Service',
    shortName: 'Sales & CS',
    induk: 'Komersial',
    count2026: 15,
    proportion: '10,34%',
    target2031: 25,
    retirees: 0,
    netGap: 10,
    competencyGap: 'Kemampuan freight calculation dan penanganan keluhan internasional belum optimal.',
    quarterPriority: 'Kuartal II',
    kpis: [
      { metric: 'Pencapaian Target Volume Kargo', target: '≥ 100%', weight: 40 },
      { metric: 'Customer Satisfaction Score (CSAT)', target: '≥ 90%', weight: 30 },
    ],
  },
  {
    name: 'Human Resources (HR)',
    shortName: 'HR',
    induk: 'Keuangan & SDM',
    count2026: 10,
    proportion: '6,90%',
    target2031: 20,
    retirees: 1,
    netGap: 11,
    competencyGap: 'Pemahaman hukum ketenagakerjaan maritim dan sertifikasi BNSP HR terbatas.',
    quarterPriority: 'Kuartal III/IV',
    kpis: [
      { metric: 'Pemenuhan Rekrutmen Tepat Waktu', target: '≥ 90%', weight: 35 },
      { metric: 'Rata-rata Jam Pelatihan/Karyawan', target: '≥ 24 Jam/Thn', weight: 35 },
    ],
  },
  {
    name: 'Keuangan (Finance)',
    shortName: 'Finance',
    induk: 'Keuangan & SDM',
    count2026: 8,
    proportion: '5,52%',
    target2031: 10,
    retirees: 1,
    netGap: 3,
    competencyGap: 'Belum seluruh staf memiliki pemahaman Brevet Pajak jasa logistik laut.',
    quarterPriority: 'Kuartal III/IV',
    kpis: [
      { metric: 'Ketepatan Penagihan Invoice', target: '≥ 98%', weight: 35 },
      { metric: 'Kepatuhan Pelaporan Pajak Logistik', target: '100%', weight: 35 },
    ],
  },
  {
    name: 'Teknologi Informasi (IT)',
    shortName: 'IT',
    induk: 'Keuangan & SDM',
    count2026: 7,
    proportion: '4,83%',
    target2031: 10,
    retirees: 0,
    netGap: 3,
    competencyGap: 'Keahlian cybersecurity dan integrasi API sistem pelabuhan masih terbatas.',
    quarterPriority: 'Kuartal II',
    kpis: [
      { metric: 'System Uptime (HRIS/TMS/WMS)', target: '≥ 99,9%', weight: 40 },
      { metric: 'IT Helpdesk Turnaround Time', target: '< 30 Menit', weight: 35 },
    ],
  },
];

// Forecasting Nt = N0 * (1 + r)^t, N0 = 145, r = 0.115
export const FORECAST_SERIES = Array.from({ length: 6 }, (_, t) => {
  const year = 2026 + t;
  const projected = Math.round(145 * Math.pow(1.115, t));
  const retireesCum = Math.round((8 * t) / 5);
  return {
    year: year.toString(),
    projected,
    existingNet: 145 - retireesCum,
    recruitmentGap: projected - (145 - retireesCum),
  };
});

const FIRST_NAMES = [
  'Aditya', 'Budi', 'Citra', 'Dimas', 'Eka', 'Fajar', 'Gita', 'Hendra', 'Indra', 'Joko',
  'Kartika', 'Lukman', 'Maya', 'Naufal', 'Ocha', 'Prasetyo', 'Qori', 'Rizky', 'Siti', 'Taufik',
  'Umar', 'Vina', 'Wahyu', 'Yusuf', 'Zahra', 'Anggun', 'Monica', 'Bagus', 'Dewi', 'Arif',
];
const LAST_NAMES = [
  'Pratama', 'Santoso', 'Wijaya', 'Kusuma', 'Nugroho', 'Saputra', 'Lestari', 'Hidayat', 'Rahman', 'Utami',
  'Pramita', 'Hermawati', 'Permana', 'Setiawan', 'Ramadhan', 'Suryani', 'Hartono', 'Kurniawan', 'Maulana', 'Putri',
];

const LOCATIONS_BY_DIV: Record<DivisionName, Employee['location']> = {
  'Operasional Logistik': 'Kantor Pusat Surabaya',
  'Transportasi Laut': 'Pelabuhan Tanjung Perak',
  'Transportasi Darat': 'Depo Kontainer Gresik',
  'Container Management': 'Depo Kontainer Gresik',
  'Pergudangan (Warehouse)': 'Gudang Transit Kalianak',
  'Sales & Customer Service': 'Kantor Pusat Surabaya',
  'Human Resources (HR)': 'Kantor Pusat Surabaya',
  'Keuangan (Finance)': 'Kantor Pusat Surabaya',
  'Teknologi Informasi (IT)': 'Kantor Pusat Surabaya',
};

const POSITIONS_BY_DIV: Record<DivisionName, { junior: string; staff: string; spv: string; mgr: string }> = {
  'Operasional Logistik': { junior: 'Staf Admin Operasional', staff: 'Staf Operasional Logistik', spv: 'Supervisor Operasional', mgr: 'Manajer Operasional Logistik' },
  'Transportasi Laut': { junior: 'Staf Admin Shipping', staff: 'Staf Operasional Laut', spv: 'Supervisor Armada & Jadwal', mgr: 'Manajer Transportasi Laut' },
  'Transportasi Darat': { junior: 'Staf Admin Transportasi', staff: 'Staf Transportasi Darat', spv: 'Supervisor Armada Darat', mgr: 'Manajer Transportasi Darat' },
  'Container Management': { junior: 'Staf Admin Kontainer', staff: 'Staf Container Management', spv: 'Supervisor Kontainer', mgr: 'Manajer Container Management' },
  'Pergudangan (Warehouse)': { junior: 'Staf Admin Gudang', staff: 'Staf Warehouse', spv: 'Supervisor Gudang', mgr: 'Manajer Warehouse' },
  'Sales & Customer Service': { junior: 'Staf Customer Service', staff: 'Staf Sales & CS', spv: 'Supervisor CS', mgr: 'Manajer Sales & CS' },
  'Human Resources (HR)': { junior: 'Staf Administrasi HR', staff: 'Staf Rekrutmen & Dev', spv: 'Supervisor HR', mgr: 'Manajer HR' },
  'Keuangan (Finance)': { junior: 'Staf Admin Keuangan', staff: 'Staf Akuntansi', spv: 'Supervisor Akuntansi', mgr: 'Manajer Keuangan' },
  'Teknologi Informasi (IT)': { junior: 'Staf IT Support', staff: 'Staf Pengembangan Sistem', spv: 'Supervisor Sistem', mgr: 'Manajer IT' },
};

export function generate145Employees(): Employee[] {
  const list: Employee[] = [];
  let globalIdx = 1;

  const regions: Employee['regionCode'][] = ['SURABAYA', 'SURABAYA', 'SAMARINDA', 'JAKARTA', 'SEMARANG'];
  const attendances: Employee['attendanceToday'][] = ['Hadir', 'Hadir', 'Hadir', 'Hadir', 'Shift Malam', 'Dinas Luar', 'Cuti'];

  DIVISIONS_META.forEach((div, dIdx) => {
    for (let i = 0; i < div.count2026; i++) {
      let level: CareerLevel = 'Staf';
      let position = POSITIONS_BY_DIV[div.name].staff;
      let baseSalary = 6200000;
      let certAllowance = 600000;

      if (i === 0) {
        level = dIdx === 0 || dIdx === 6 ? 'Direktur' : 'Manajer';
        if (dIdx === 0 && i === 0) level = 'Manajer';
        position = POSITIONS_BY_DIV[div.name].mgr;
        baseSalary = 16500000;
        certAllowance = 2250000;
      } else if (i === 1 && div.count2026 >= 10) {
        level = 'Asisten Manajer';
        position = `Asisten ${POSITIONS_BY_DIV[div.name].mgr}`;
        baseSalary = 12500000;
        certAllowance = 1500000;
      } else if (i <= 3) {
        level = 'Supervisor';
        position = POSITIONS_BY_DIV[div.name].spv;
        baseSalary = 9500000;
        certAllowance = 1100000;
      } else if (i <= Math.floor(div.count2026 * 0.45)) {
        level = 'Staf Senior';
        position = `Senior ${POSITIONS_BY_DIV[div.name].staff}`;
        baseSalary = 7400000;
        certAllowance = 850000;
      } else if (i >= div.count2026 - 3) {
        level = 'Staf Junior';
        position = POSITIONS_BY_DIV[div.name].junior;
        baseSalary = 5300000;
        certAllowance = 350000;
      }

      const fn = FIRST_NAMES[(globalIdx * 7 + dIdx) % FIRST_NAMES.length];
      const ln = LAST_NAMES[(globalIdx * 3 + i) % LAST_NAMES.length];
      const kpiScore = Number((3.2 + ((globalIdx * 13) % 18) / 10).toFixed(2)); // 3.20 - 4.90
      const coreValuesScore = Number((3.4 + ((globalIdx * 11) % 15) / 10).toFixed(2));
      const k3Score = Number((3.8 + ((globalIdx * 5) % 12) / 10).toFixed(2));
      const potentialScore = (((globalIdx + dIdx) % 3) + 1) as 1 | 2 | 3;

      const empId = `SLN-${String(globalIdx).padStart(3, '0')}`;
      list.push({
        id: empId,
        nik: `3578${String(10 + dIdx)}${String(100000 + globalIdx * 137).slice(0, 6)}`,
        name: `${fn} ${ln}`,
        division: div.name,
        position,
        level,
        status: level === 'Staf Junior' && i % 2 === 0 ? 'PKWT' : 'PKWTT',
        location: i % 7 === 0 ? 'Cabang Samarinda' : LOCATIONS_BY_DIV[div.name],
        regionCode: i % 7 === 0 ? 'SAMARINDA' : regions[(globalIdx + dIdx) % regions.length],
        joinYear: 2021 + (globalIdx % 5),
        baseSalary,
        certAllowance,
        kpiScore: Math.min(5, kpiScore),
        coreValuesScore: Math.min(5, coreValuesScore),
        k3Score: Math.min(5, k3Score),
        potentialScore,
        attendanceToday: attendances[(globalIdx * 5) % attendances.length],
        docs: { ktp: true, skck: true, ijazah: true, pasfoto: true },
        email: `${fn.toLowerCase()}.${ln.toLowerCase()}@samudralogistik.co.id`,
        phone: `0812-34${String(10 + dIdx)}-${String(1000 + globalIdx)}`,
      });
      globalIdx++;
    }
  });

  // Override top executive sample names for realism
  if (list[0]) {
    list[0].name = 'Capt. Hendra Wijaya, M.Mar';
    list[0].level = 'Manajer';
    list[0].kpiScore = 4.82;
    list[0].potentialScore = 3;
  }
  return list;
}

export const EMPLOYEES_145: Employee[] = generate145Employees();

export const JOB_ANALYSES: JobAnalysisItem[] = [
  {
    id: 1,
    title: 'Manajer Operasional Logistik',
    division: 'Operasional Logistik',
    education: 'S1 Teknik Logistik / Manajemen Transportasi Laut / Teknik Industri',
    experience: 'Minimal 5 tahun di operasional logistik maritim (2–3 tahun manajerial)',
    purpose: 'Mengelola dan mengawasi seluruh kegiatan operasional logistik agar pengiriman door-to-door berjalan efektif, aman, dan tepat jadwal.',
    duties: ['Merencanakan alur rantai pasok multimoda', 'Mengkoordinasikan transportasi laut, darat, kontainer & gudang', 'Cost accounting & manajemen risiko rantai pasok'],
    hardSkills: ['Supply Chain Management (SCM)', 'Sea-Land Integration & Stowage Planning', 'Cost Accounting Logistik'],
    softSkills: ['Leadership & Manajemen Tim', 'Complex Problem Solving', 'Negosiasi Tingkat Tinggi'],
    techApps: ['ERP Logistik (SAP/Oracle/TMS)', 'Fleet Tracking GPS', 'Inaportnet & Advanced Excel'],
    certifications: ['Certified Logistics Practitioner (CLP/CSCP)', 'Ahli K3 Umum / Maritim', 'IMDG Code'],
    competencies: { technical: ['Manajemen Logistik Multimoda', 'Stowage & Route Planning'], managerial: ['Leadership', 'Decision Making', 'Risk Management'], behavioral: ['Integritas', 'Customer Focus', 'Safety'] },
  },
  {
    id: 2,
    title: 'Staff Operasional Logistik',
    division: 'Operasional Logistik',
    education: 'D3/S1 Manajemen Logistik / Transportasi / KPKN',
    experience: 'Fresh graduate / min. 1 tahun di EMKL atau freight forwarding',
    purpose: 'Mendukung pelaksanaan jadwal pengiriman, dokumen pabean, dan pelacakan kargo door-to-door.',
    duties: ['Mengatur jadwal pengiriman & koordinasi moda', 'Verifikasi dokumen pabean & resi manifes', 'Menindaklanjuti kendala distribusi'],
    hardSkills: ['Alur Dokumen Maritim & Kepabeanan', 'Data Entry Akurasi Tinggi', 'Freight Forwarding'],
    softSkills: ['Detail-Oriented', 'Komunikasi Responsif', 'Stress Tolerance'],
    techApps: ['MS Excel (VLOOKUP/Pivot)', 'Transport Management System (TMS)', 'Portal Tracking'],
    certifications: ['Tata Laksana Ekspor Impor / Kepabeanan', 'Dasar Manajemen Logistik'],
    competencies: { technical: ['Manajemen Logistik', 'Administrasi Ekspedisi'], managerial: ['Coordination', 'Planning'], behavioral: ['Integritas', 'Teamwork', 'Competitive'] },
  },
  {
    id: 3,
    title: 'Staff Transportasi Laut',
    division: 'Transportasi Laut',
    education: 'D3/S1 Ketatalaksanaan Pelayaran Niaga (KPKN) / Nautika / Ilmu Maritim',
    experience: 'Min. 1–2 tahun di shipping line / keagenan kapal',
    purpose: 'Mendukung kelancaran pengiriman laut, jadwal sandar kapal, penerbitan B/L, dan loading/unloading pelabuhan.',
    duties: ['Koordinasi jadwal sandar/berlayar kapal', 'Mengawasi loading & unloading di pelabuhan', 'Menerbitkan Bill of Lading (B/L) & manifest'],
    hardSkills: ['Administrasi B/L, Manifest & SI', 'Stowage Plan & Marine Safety', 'Maritime English'],
    softSkills: ['Negosiasi Lapangan', 'Fleksibilitas Jadwal Kapal', 'Keputusan Cepat Darurat'],
    techApps: ['Inaportnet (Kemenhub)', 'Vessel Tracking (AIS/VTS)', 'Sistem Informasi Pelabuhan'],
    certifications: ['Ahli Keagenan Kapal', 'IMDG Code & Marine Insurance Basics'],
    competencies: { technical: ['Transportasi Laut', 'Kepabeanan Pelabuhan'], managerial: ['Coordination', 'Problem Solving'], behavioral: ['Safety', 'Teamwork', 'Integritas'] },
  },
  {
    id: 4,
    title: 'Staff Transportasi Darat',
    division: 'Transportasi Darat',
    education: 'D3/S1 Manajemen Logistik / Transportasi Darat / Teknik Otomotif',
    experience: 'Min. 1–2 tahun sebagai Fleet Dispatcher / Operasional Trucking',
    purpose: 'Mengelola armada truk trailer first-mile & last-mile, penjadwalan pengemudi, dan pengawasan rute GPS.',
    duties: ['Route planning & penugasan pengemudi', 'Pemantauan GPS armada & konsumsi BBM', 'Pengawasan kelaikan armada & regulasi ODOL'],
    hardSkills: ['Spesifikasi Truk (Engkel, Fuso, Trailer 20/40ft)', 'Load Optimization & Regulasi ODOL', 'Defensive Driving'],
    softSkills: ['Driver Management Tegas & Adil', 'Respons Cepat Laka/Mogok', 'Target Waktu'],
    techApps: ['Fleet Management System (FMS)', 'GPS Tracking (Meitrack/Webtrack)', 'MS Excel'],
    certifications: ['Fleet Management & Operation', 'Safety Driving / K3 Transportasi Darat'],
    competencies: { technical: ['Transportasi Darat', 'Fleet GPS'], managerial: ['Planning', 'Coordination'], behavioral: ['Safety', 'Customer Focus'] },
  },
  {
    id: 5,
    title: 'Staff Container Management',
    division: 'Container Management',
    education: 'D3/S1 Manajemen Logistik / Teknik Mesin / Ilmu Maritim',
    experience: 'Min. 1 tahun di depo kontainer atau container control',
    purpose: 'Mengelola ketersediaan, inspeksi kelayakan fisik, rotasi depo, dan kontrol demurrage/detention kontainer.',
    duties: ['Inspeksi fisik kontainer (Dry/Reefer) & rilis SIMD/EIR', 'Kontrol surrender, cleaning & repair', 'Tracking nomor kontainer, seal & demurrage'],
    hardSkills: ['Standar Inspeksi Kontainer IICL', 'Penanganan Dry Van, Reefer, Flat Rack', 'Kalkulasi Demurrage & Detention'],
    softSkills: ['High Attention to Detail', 'Negosiasi Teknis Lapangan', 'Analisis Inventaris'],
    techApps: ['Yard Management System (YMS)', 'Container Tracking System', 'MS Excel'],
    certifications: ['IICL Container Inspector Certification', 'Container Repair & Maintenance'],
    competencies: { technical: ['Container Management', 'Inspeksi IICL'], managerial: ['Problem Solving', 'Planning'], behavioral: ['Integritas', 'Safety'] },
  },
  {
    id: 6,
    title: 'Staff Warehouse',
    division: 'Pergudangan (Warehouse)',
    education: 'D3/S1 Manajemen Logistik / Teknik Industri / Administrasi',
    experience: 'Min. 1 tahun di Inventory Control / Warehouse Logistics',
    purpose: 'Mengelola penerimaan (inbound), penyimpanan, konsolidasi LCL (stuffing/stripping), dan stock opname gudang.',
    duties: ['Pemeriksaan fisik & pencatatan WMS (FIFO/FEFO)', 'Stuffing/stripping LCL & pelabelan kargo', 'Stock opname berkala & K3 gudang'],
    hardSkills: ['Prosedur WMS & Inventory FIFO/LIFO/FEFO', 'Konsolidasi LCL & Stuffing/Stripping', 'K3 Pergudangan & MHE'],
    softSkills: ['Ketahanan Fisik Gudang', 'Kejujuran & Data Precision', 'Kerja Sama Tim'],
    techApps: ['Warehouse Management System (WMS)', 'Barcode / RFID Scanner', 'MS Excel'],
    certifications: ['SIO Forklift Kemnaker', 'K3 Pergudangan & 5S/5R'],
    competencies: { technical: ['Warehouse Management', 'Inventory Audit'], managerial: ['Planning', 'Coordination'], behavioral: ['Safety', 'Integritas'] },
  },
  {
    id: 7,
    title: 'Staff Sales & Customer Service',
    division: 'Sales & Customer Service',
    education: 'D3/S1 Manajemen / Bisnis / Komunikasi / Hubungan Internasional',
    experience: 'Min. 1–2 tahun sebagai Sales/CS logistik atau freight forwarding',
    purpose: 'Akuisisi pelanggan B2B, penyusunan quotation tarif freight, pembaruan tracking status, dan penyelesaian keluhan.',
    duties: ['Kalkulasi tarif sea & land freight serta quotation', 'Penerbitan Shipping Order (SO) & tracking update', 'Complaint handling & retensi key accounts'],
    hardSkills: ['Freight Calculation & Demurrage', 'Penjualan B2B & Negosiasi', 'Bahasa Inggris Bisnis'],
    softSkills: ['Customer-First Mindset', 'Persuasi & Presentasi', 'Kesabaran Konflik'],
    techApps: ['CRM (Salesforce / HubSpot / ZOHO)', 'PowerPoint & Excel Database'],
    certifications: ['Professional CS & Handling Complaint', 'Freight Forwarding Sales & Marketing'],
    competencies: { technical: ['Customer Service', 'Freight Pricing'], managerial: ['Communication', 'Negotiation'], behavioral: ['Customer Focus', 'Competitive'] },
  },
  {
    id: 8,
    title: 'Staff Human Resources',
    division: 'Human Resources (HR)',
    education: 'S1 Psikologi / Manajemen SDM / Hukum / Administrasi Publik',
    experience: 'Min. 1–2 tahun sebagai HR Generalist / Rekrutmen / HR Ops',
    purpose: 'Mengelola rekrutmen 8 tahap, administrasi PKWT/PKWTT, payroll & BPJS, pelatihan K3/TNA, dan penilaian kinerja.',
    duties: ['Seleksi kandidat & Behavioral Event Interview (BEI)', 'Pengolahan absensi, payroll, PPh 21 & BPJS', 'Pengelolaan HRIS, pelatihan & hubungan industrial'],
    hardSkills: ['UU Ketenagakerjaan & UU Cipta Kerja', 'Alat Tes Psikologi & BEI-STAR', 'Payroll, PPh 21 & BPJS'],
    softSkills: ['Confidentiality & Integritas Moral', 'Empati & Active Listening', 'Pemecahan Masalah Hubungan Industrial'],
    techApps: ['HRIS Enterprise', 'Portal E-Dabu BPJS & SIPP BPJS TK', 'MS Excel'],
    certifications: ['Sertifikasi Staf SDM BNSP', 'Hukum Ketenagakerjaan & Hubungan Industrial'],
    competencies: { technical: ['HR Operations & Payroll', 'TNA & Assessment'], managerial: ['Communication', 'Problem Solving'], behavioral: ['Integritas', 'Fairness', 'Teamwork'] },
  },
  {
    id: 9,
    title: 'Staff Finance',
    division: 'Keuangan (Finance)',
    education: 'S1 Akuntansi / Keuangan / Manajemen Keuangan',
    experience: 'Min. 1–2 tahun di Finance AR/AP perusahaan logistik/pelayaran',
    purpose: 'Mengelola jurnal transaksi logistik, verifikasi POD/invoice, rekonsiliasi bank, serta kepatuhan pajak PPh 15/23 & PPN.',
    duties: ['Verifikasi Berita Acara/POD & penagihan invoice', 'Jurnal umum, AP/AR & rekonsiliasi bank', 'Pelaporan PPN Jasa Ekspedisi & PPh 15/23'],
    hardSkills: ['SAK Indonesia & Double-Entry Bookkeeping', 'PPN Jasa Ekspedisi & PPh 15/23', 'Analisis Aging Piutang'],
    softSkills: ['High Numerical Accuracy', 'Deadline-Driven', 'Penagihan Tegas & Santun'],
    techApps: ['Software Akuntansi (SAP Financials/Accurate)', 'e-Faktur, e-Bupot & DJP Online', 'Excel Finansial'],
    certifications: ['Brevet Pajak A & B', 'Teknisi Akuntansi Yunior/Madya (BNSP)'],
    competencies: { technical: ['Keuangan & Akuntansi', 'Perpajakan Maritim'], managerial: ['Risk Management', 'Planning'], behavioral: ['Integritas', 'Competitive'] },
  },
  {
    id: 10,
    title: 'Staff Information Technology',
    division: 'Teknologi Informasi (IT)',
    education: 'S1 Teknik Informatika / Sistem Informasi / Teknik Komputer',
    experience: 'Min. 1–2 tahun di System Admin / Full-Stack / IT Support logistik',
    purpose: 'Menjaga uptime HRIS, TMS, WMS, keamanan data UU PDP, jaringan pelabuhan/depo, dan integrasi API.',
    duties: ['Pengembangan & pemeliharaan modul HRIS/TMS/WMS', 'Integrasi API AIS/Inaportnet & Finance ERP', 'Cybersecurity, backup & IT Helpdesk < 30 menit'],
    hardSkills: ['Networking & Windows/Linux Server', 'Database SQL & API Integration', 'Cybersecurity & Data Protection'],
    softSkills: ['Analytical Troubleshooting', 'Adaptasi Teknologi Cepat', 'Layanan Helpdesk Responsif'],
    techApps: ['SQL / PostgreSQL', 'REST API / Inaportnet Connector', 'Monitoring & Firewall Tools'],
    certifications: ['Network / Cloud Security Certification', 'Database & ITIL Foundation'],
    competencies: { technical: ['Teknologi Informasi', 'Cybersecurity'], managerial: ['Problem Solving', 'Risk Management'], behavioral: ['Visionary', 'Integritas'] },
  },
];

export const ATS_STAGES = [
  '1. Seleksi Administrasi',
  '2. Company Session',
  '3. Psychology Interview',
  '4. TIU (Min 70/80)',
  '5. Kompetensi Bidang (TKB)',
  '6. Panel Interview (BEI-STAR)',
  '7. Director Interview',
  '8. MCU & Offering',
];

export const INITIAL_CANDIDATES: Candidate[] = [
  { id: 'CAN-01', regCode: 'SLN-2026-0841', name: 'Raka Pratama Putra', position: 'Staff Container Management', division: 'Container Management', levelType: 'Staf', channel: 'Campus Hiring PPNS', quarter: 'Kuartal I', stage: 4, tiuScore: 82, tkbScore: 86, mcuStatus: 'Belum', notes: 'Lulusan D4 Teknik Perkapalan PPNS, paham inspeksi IICL dasar.' },
  { id: 'CAN-02', regCode: 'SLN-2026-0842', name: 'Nadia Kusuma Wardani', position: 'Staff Transportasi Laut', division: 'Transportasi Laut', levelType: 'Staf', channel: 'Portal Karir Resmi', quarter: 'Kuartal I', stage: 7, tiuScore: 88, tkbScore: 91, mcuStatus: 'Fit to Work (Lulus 6 Param & Ishihara)', notes: 'Lolos 6 parameter narkoba negatif, Ishihara 24 pelat normal, Audiometri 18 dB.' },
  { id: 'CAN-03', regCode: 'SLN-2026-0845', name: 'Bambang Suryo Utomo', position: 'Manajer Operasional Logistik', division: 'Operasional Logistik', levelType: 'Manajer', channel: 'Job Portal / LinkedIn', quarter: 'Kuartal I', stage: 6, tiuScore: 85, tkbScore: 89, mcuStatus: 'Proses Lab', notes: 'Passing grade Manajer ≥ 80 terpenuhi (85). Menunggu jadwal wawancara Direksi.' },
  { id: 'CAN-04', regCode: 'SLN-2026-0849', name: 'Dina Ayu Lestari', position: 'Staff Information Technology', division: 'Teknologi Informasi (IT)', levelType: 'Staf', channel: 'Campus Hiring PPNS', quarter: 'Kuartal II', stage: 3, tiuScore: 79, tkbScore: 0, mcuStatus: 'Belum', notes: 'Stabilitas emosional & teamwork baik; siap uji SQL & API integrasi.' },
  { id: 'CAN-05', regCode: 'SLN-2026-0852', name: 'Farhan Alamsyah', position: 'Staff Warehouse', division: 'Pergudangan (Warehouse)', levelType: 'Staf', channel: 'Portal Karir Resmi', quarter: 'Kuartal I', stage: 0, tiuScore: 0, tkbScore: 0, mcuStatus: 'Belum', notes: 'Verifikasi KTP, SKCK, Ijazah, Pasfoto biru 4x6 & SIO Forklift.' },
  { id: 'CAN-06', regCode: 'SLN-2026-0855', name: 'Sinta Maharani', position: 'Staff Finance', division: 'Keuangan (Finance)', levelType: 'Staf', channel: 'Job Portal / LinkedIn', quarter: 'Kuartal III/IV', stage: 5, tiuScore: 84, tkbScore: 88, mcuStatus: 'Belum', notes: 'Memiliki Brevet Pajak A & B, lolos uji e-Faktur & PPh 15/23.' },
  { id: 'CAN-07', regCode: 'SLN-2026-0859', name: 'Galih Wicaksono', position: 'Staff Transportasi Darat', division: 'Transportasi Darat', levelType: 'Staf', channel: 'Portal Karir Resmi', quarter: 'Kuartal I', stage: 1, tiuScore: 0, tkbScore: 0, mcuStatus: 'Belum', notes: 'Terjadwal mengikuti Company Session & Career Preparation batch Maret.' },
  { id: 'CAN-08', regCode: 'SLN-2026-0863', name: 'Melati Putri Ananda', position: 'Staff Sales & Customer Service', division: 'Sales & Customer Service', levelType: 'Staf', channel: 'Job Portal / LinkedIn', quarter: 'Kuartal II', stage: 2, tiuScore: 0, tkbScore: 0, mcuStatus: 'Belum', notes: 'Wawancara Psikologi: Customer-first mindset & ketenangan konflik sangat baik.' },
];

export const UMP_UMK_REGIONS: Record<Employee['regionCode'], { label: string; umk: number; sbmPerDiem: number; sbmHotelStaff: number; sbmHotelMgr: number }> = {
  SURABAYA: { label: 'Kota Surabaya (Jawa Timur)', umk: 4961753, sbmPerDiem: 410000, sbmHotelStaff: 664000, sbmHotelMgr: 1200000 },
  JAKARTA: { label: 'DKI Jakarta (Pelabuhan Tj. Priok)', umk: 5396761, sbmPerDiem: 530000, sbmHotelStaff: 730000, sbmHotelMgr: 1490000 },
  SAMARINDA: { label: 'Kota Samarinda (Kaltim)', umk: 3724437, sbmPerDiem: 430000, sbmHotelStaff: 680000, sbmHotelMgr: 1350000 },
  MAKASSAR: { label: 'Kota Makassar (Sulsel)', umk: 3880136, sbmPerDiem: 430000, sbmHotelStaff: 732000, sbmHotelMgr: 1420000 },
  SEMARANG: { label: 'Kota Semarang (Tj. Emas)', umk: 3454827, sbmPerDiem: 370000, sbmHotelStaff: 620000, sbmHotelMgr: 1100000 },
};

export const INITIAL_CERTIFICATIONS: CertificationRecord[] = [
  { id: 'CERT-01', empId: 'SLN-076', empName: 'Eka Permana', division: 'Container Management', certName: 'IICL Container Inspector Certification', issuer: 'Institute of Int. Container Lessors', expiryDate: '2026-12-28', daysRemaining: 22, serviceBondMonths: 24, knowledgeSharingDone: true },
  { id: 'CERT-02', empId: 'SLN-092', empName: 'Fajar Nugroho', division: 'Pergudangan (Warehouse)', certName: 'SIO Forklift Kelas II (Kemnaker)', issuer: 'Kemnaker RI', expiryDate: '2027-01-19', daysRemaining: 44, serviceBondMonths: 12, knowledgeSharingDone: true },
  { id: 'CERT-03', empId: 'SLN-034', empName: 'Dimas Saputra', division: 'Transportasi Laut', certName: 'Ahli Keagenan Kapal & IMDG Code', issuer: 'Kemenhub / INSA', expiryDate: '2027-01-03', daysRemaining: 28, serviceBondMonths: 18, knowledgeSharingDone: false },
  { id: 'CERT-04', empId: 'SLN-058', empName: 'Hendra Kurniawan', division: 'Transportasi Darat', certName: 'Sertifikasi K3 Transportasi & Defensive Driving', issuer: 'BNSP / Kemnaker', expiryDate: '2027-02-02', daysRemaining: 58, serviceBondMonths: 12, knowledgeSharingDone: true },
  { id: 'CERT-05', empId: 'SLN-131', empName: 'Siti Utami', division: 'Keuangan (Finance)', certName: 'Brevet Pajak A & B Jasa Pelayaran', issuer: 'IAI / IKPI', expiryDate: '2028-06-15', daysRemaining: 556, serviceBondMonths: 12, knowledgeSharingDone: true },
  { id: 'CERT-06', empId: 'SLN-122', empName: 'Citra Lestari', division: 'Human Resources (HR)', certName: 'Sertifikasi Supervisor SDM BNSP', issuer: 'BNSP RI', expiryDate: '2028-03-10', daysRemaining: 459, serviceBondMonths: 18, knowledgeSharingDone: true },
  { id: 'CERT-07', empId: 'SLN-005', empName: 'Capt. Hendra Wijaya', division: 'Operasional Logistik', certName: 'Ahli K3 Umum & Maritim', issuer: 'Kemnaker / Hubla', expiryDate: '2027-01-25', daysRemaining: 50, serviceBondMonths: 24, knowledgeSharingDone: true },
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'LOG-1001', timestamp: '2026-12-06 08:15:10', actorRole: 'HR', module: 'Payroll & SBM', action: 'SYNC_UMP_2026', detail: 'Sinkronisasi parameter UMP/UMK 5 wilayah & SBM Kemenkeu 2026.', pdpCompliance: 'Enkripsi AES-256 Aktif' },
  { id: 'LOG-1002', timestamp: '2026-12-06 09:02:44', actorRole: 'MANAJER_OPS', module: 'Absensi & Shift', action: 'APPROVE_SPL', detail: 'Persetujuan Surat Perintah Lembur (SPL) bongkar muat KM Samudra Jaya.', pdpCompliance: 'Otorisasi Berjenjang Sah' },
  { id: 'LOG-1003', timestamp: '2026-12-06 10:18:05', actorRole: 'DIREKSI', module: 'Perencanaan Suksesi', action: 'CALIBRATE_9BOX', detail: 'Kalibrasi Corporate Talent Pool posisi kunci Operasional & IT.', pdpCompliance: 'Audit Trail GCG Terverifikasi' },
];