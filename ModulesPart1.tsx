
'use client';

import React, { useState, useMemo } from 'react';
import {
  Users, TrendingUp, ShieldCheck, Clock, UserCheck, AlertTriangle, RefreshCw,
  Building2, FileText, Search, MapPin, CheckCircle2, Briefcase, GraduationCap,
  Calendar, Ship, Truck, Warehouse, Container, DollarSign, Download, Plus,
  ChevronRight, ArrowRight, Globe, Lock
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  AreaChart, Area, Legend
} from 'recharts';
import {
  RoleType, DivisionName, Employee, Candidate, DIVISIONS_META, FORECAST_SERIES,
  JOB_ANALYSES, ATS_STAGES, UMP_UMK_REGIONS
} from '@/data/slnData';

interface Part1Props {
  activeModule: string;
  role: RoleType;
  employees: Employee[];
  candidates: Candidate[];
  onMoveCandidate: (id: string, newStage: number) => void;
  onAddFptk: (div: DivisionName, pos: string, quarter: Candidate['quarter']) => void;
  onLogAction: (module: string, action: string, detail: string) => void;
  maskSensitive: boolean;
  onOpenCareerPortal: () => void;
}

const formatRp = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

export const ModulesPart1: React.FC<Part1Props> = ({
  activeModule, role, employees, candidates, onMoveCandidate, onAddFptk,
  onLogAction, maskSensitive, onOpenCareerPortal,
}) => {
  // --- State Module B ---
  const [empSearch, setEmpSearch] = useState('');
  const [empDivFilter, setEmpDivFilter] = useState<string>('ALL');
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(employees[0] || null);
  const [selectedJobId, setSelectedJobId] = useState<number>(1);
  const [coreSubTab, setCoreSubTab] = useState<'ORG' | 'MASTER' | 'JOB'>('ORG');

  // --- State Module C ---
  const [quarterFilter, setQuarterFilter] = useState<string>('ALL');
  const [channelFilter, setChannelFilter] = useState<string>('ALL');
  const [showFptkModal, setShowFptkModal] = useState(false);
  const [fptkDiv, setFptkDiv] = useState<DivisionName>('Transportasi Laut');
  const [fptkPos, setFptkPos] = useState('Staff Operasional Laut');
  const [fptkQuarter, setFptkQuarter] = useState<Candidate['quarter']>('Kuartal I');
  const [draggedCandId, setDraggedCandId] = useState<string | null>(null);

  // --- State Module D ---
  const [geoLocation, setGeoLocation] = useState('Pelabuhan Tanjung Perak (Lat -7.2008, Lon 112.7336)');
  const [checkedInTime, setCheckedInTime] = useState<string | null>('07:54 WIB');
  const [leaveType, setLeaveType] = useState('Cuti Tahunan');
  const [leaveDays, setLeaveDays] = useState(2);
  const [splHours, setSplHours] = useState(4);
  const [splReason, setSplReason] = useState('Sandar Kapal KM Samudra Nusantara & Bongkar Muat 12 TEUs');
  const [approvals, setApprovals] = useState([
    { id: 'REQ-01', emp: 'Dimas Saputra', type: 'SPL 4 Jam (Loading Pelabuhan)', status: 'Menunggu Manajer Ops' },
    { id: 'REQ-02', emp: 'Fajar Nugroho', type: 'Cuti Tahunan (2 Hari)', status: 'Disetujui HR' },
  ]);

  // --- State Module E ---
  const [payEmpId, setPayEmpId] = useState<string>(employees[0]?.id || 'SLN-001');
  const [workDays, setWorkDays] = useState(22);
  const [otHours, setOtHours] = useState(8);
  const [shiftCount, setShiftCount] = useState(6);
  const [includeThr, setIncludeThr] = useState(false);
  const [sbmDest, setSbmDest] = useState<Employee['regionCode']>('SAMARINDA');
  const [sbmDays, setSbmDays] = useState(3);
  const [sbmTransport, setSbmTransport] = useState(2450000);

  const filteredEmployees = useMemo(() => {
    return employees.filter((e) => {
      const matchDiv = empDivFilter === 'ALL' || e.division === empDivFilter;
      const matchQuery =
        e.name.toLowerCase().includes(empSearch.toLowerCase()) ||
        e.id.toLowerCase().includes(empSearch.toLowerCase()) ||
        e.position.toLowerCase().includes(empSearch.toLowerCase());
      return matchDiv && matchQuery;
    });
  }, [employees, empDivFilter, empSearch]);

  const payEmp = useMemo(() => employees.find((e) => e.id === payEmpId) || employees[0], [employees, payEmpId]);

  const payrollCalc = useMemo(() => {
    const region = UMP_UMK_REGIONS[payEmp.regionCode];
    const effectiveBase = Math.max(payEmp.baseSalary, region.umk);
    const posAllowance = ['Manajer', 'Direktur'].includes(payEmp.level) ? 2500000 : payEmp.level === 'Supervisor' ? 1200000 : 500000;
    const mealDaily = ['Manajer', 'Direktur'].includes(payEmp.level) ? 55000 : 41000; // Ref SBM
    const mealTotal = workDays * mealDaily;
    const otRate = Math.round(effectiveBase / 173);
    const otTotal = Math.round(otHours * 1.5 * otRate);
    const shiftTotal = shiftCount * 65000;
    const thrTotal = includeThr ? effectiveBase + posAllowance + payEmp.certAllowance : 0;
    const gross = effectiveBase + posAllowance + payEmp.certAllowance + mealTotal + otTotal + shiftTotal + thrTotal;
    const bpjsKes = Math.round(Math.min(effectiveBase, 12000000) * 0.01);
    const bpjsJhtJp = Math.round(effectiveBase * 0.03); // 2% JHT + 1% JP pekerja
    const pph21 = Math.round(gross > 5400000 ? (gross - 5400000) * 0.05 : 0);
    const net = gross - bpjsKes - bpjsJhtJp - pph21;
    const companyBpjs = Math.round(effectiveBase * 0.04) + Math.round(effectiveBase * 0.0524); // Kes 4% + JKK/JKM/JHT/JP
    return { region, effectiveBase, posAllowance, mealTotal, otTotal, shiftTotal, thrTotal, gross, bpjsKes, bpjsJhtJp, pph21, net, companyBpjs };
  }, [payEmp, workDays, otHours, shiftCount, includeThr]);

  const sbmCalc = useMemo(() => {
    const dest = UMP_UMK_REGIONS[sbmDest];
    const isMgr = ['Manajer', 'Direktur', 'Asisten Manajer'].includes(payEmp.level);
    const hotelRate = isMgr ? dest.sbmHotelMgr : dest.sbmHotelStaff;
    const perDiemTotal = sbmDays * dest.sbmPerDiem;
    const hotelTotal = Math.max(0, sbmDays - 1) * hotelRate;
    return { dest, hotelRate, perDiemTotal, hotelTotal, total: perDiemTotal + hotelTotal + sbmTransport };
  }, [sbmDest, sbmDays, sbmTransport, payEmp.level]);

  // ============================================================================
  // MODUL A: EXECUTIVE COMMAND CENTER & PEOPLE ANALYTICS
  // ============================================================================
  if (activeModule === 'A') {
    const hadirCount = employees.filter((e) => e.attendanceToday !== 'Cuti').length;
    const attendancePct = ((hadirCount / employees.length) * 100).toFixed(1);

    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0A2540] to-[#0284C7] text-white p-6 rounded-2xl shadow-lg">
          <div>
            <span className="text-xs uppercase tracking-widest bg-white/15 px-3 py-1 rounded-full font-semibold">
              One Stop Logistics Solutions • 2026–2031 Roadmap
            </span>
            <h2 className="text-2xl font-bold mt-2">Executive Command Center & People Analytics</h2>
            <p className="text-sm text-sky-100 mt-1 max-w-3xl">
              &ldquo;Menjadi perusahaan logistik maritim terintegrasi yang terpercaya, profesional, dan inovatif dalam menghubungkan rantai pasok Indonesia.&rdquo;
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl p-4 min-w-[240px]">
            <div className="text-xs text-sky-200">Proyeksi Pertumbuhan 5 Tahun</div>
            <div className="text-xl font-bold mt-0.5">145 → 250 SDM (2031)</div>
            <div className="text-xs text-teal-300 mt-1 font-medium">Net Recruitment Gap: 113 SDM (8 Pensiun)</div>
          </div>
        </div>

        {/* 6 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {[
            { label: 'Karyawan Aktif (2026)', val: '145 / 250', sub: 'Target 2031 (+72,4%)', icon: Users, color: 'text-[#0284C7] bg-sky-50' },
            { label: 'Kehadiran Harian', val: `${attendancePct}%`, sub: `${hadirCount} aktif di laut/darat/kantor`, icon: UserCheck, color: 'text-[#0D9488] bg-teal-50' },
            { label: 'Turnover Rate / Thn', val: '3,4%', sub: 'Target Tata Kelola < 5%', icon: TrendingUp, color: 'text-[#0D9488] bg-teal-50' },
            { label: 'Succession Coverage', val: '100%', sub: 'Semua posisi kunci ada suksesor', icon: ShieldCheck, color: 'text-[#0284C7] bg-sky-50' },
            { label: 'Time-to-Fill', val: '24 Hari', sub: 'Target < 30 Hari (ATS 8 Tahap)', icon: Clock, color: 'text-[#0D9488] bg-teal-50' },
            { label: 'Zero Fatal Accident', val: '340 Hari', sub: 'Nihil kecelakaan kerja fatal (K3)', icon: AlertTriangle, color: 'text-[#F59E0B] bg-amber-50' },
          ].map((k, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{k.label}</span>
                <div className={`p-2 rounded-lg ${k.color}`}>
                  <k.icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#0A2540] mt-2">{k.val}</div>
              <div className="text-xs text-slate-500 mt-1">{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Forecasting & Division Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-[#0A2540]">Forecasting Kebutuhan SDM 2026–2031</h3>
                <p className="text-xs text-slate-500">Formula: Nt = N0 × (1 + r)^t | r = 11,5%/tahun | Net Gap = 113 SDM</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-[#0284C7]">5-Year Plan</span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={FORECAST_SERIES}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="projected" name="Kebutuhan SDM (Nt)" stroke="#0284C7" fill="#0284C7" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="existingNet" name="Ketersediaan Net" stroke="#0D9488" fill="#0D9488" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="recruitmentGap" name="Net Recruitment Gap" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.25} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-[#0A2540]">Distribusi SDM 2026 vs Target 2031 (9 Divisi)</h3>
                <p className="text-xs text-slate-500">Total Eksisting: 145 SDM • Target Ekspansi: 250 SDM</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-[#0D9488]">100% Terpetakan</span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DIVISIONS_META} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11 }} />
                  <YAxis dataKey="shortName" type="category" width={90} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count2026" name="Eksisting 2026" fill="#0A2540" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="target2031" name="Target 2031" fill="#0284C7" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Operational System Sync Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-[#0A2540]">Operational System Sync Status (Bab I.11 & Bab X.6)</h3>
              <p className="text-xs text-slate-500">Integrasi real-time HRIS dengan operasional multimoda & keuangan</p>
            </div>
            <button
              onClick={() => onLogAction('Executive Dashboard', 'MANUAL_SYNC', 'Sinkronisasi manual GPS TMS, WMS, AIS/Inaportnet & ERP selesai.')}
              className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A2540] text-white px-3 py-2 rounded-lg hover:bg-[#0284C7] transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Sync Sekarang
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { sys: 'SAMUDRA-HRIS Core', status: 'Online • 99,98%', detail: '145 Master Data & Audit Trail', icon: Users },
              { sys: 'GPS TMS (Armada Darat)', status: 'Synced • 12s ago', detail: '20 Truk/Trailer Terpantau', icon: Truck },
              { sys: 'WMS (Gudang Kalianak)', status: 'Synced • 28s ago', detail: 'Akurasi Stock Opname 99,6%', icon: Warehouse },
              { sys: 'Vessel AIS / Inaportnet', status: 'Synced • 45s ago', detail: '4 Kapal Sandar & Jadwal B/L', icon: Ship },
              { sys: 'Finance ERP & e-Faktur', status: 'Synced • 1m ago', detail: 'Beban Gaji & SBM Real-Time', icon: DollarSign },
            ].map((s, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/70">
                <div className="flex items-center justify-between mb-1.5">
                  <s.icon className="w-4 h-4 text-[#0284C7]" />
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488] bg-teal-50 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] animate-pulse" /> {s.status}
                  </span>
                </div>
                <div className="font-semibold text-xs text-[#0A2540]">{s.sys}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL B: CORE HR, STRUKTUR ORGANISASI & JOB ANALYSIS
  // ============================================================================
  if (activeModule === 'B') {
    const selectedJob = JOB_ANALYSES.find((j) => j.id === selectedJobId) || JOB_ANALYSES[0];

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0A2540]">Core HR, Struktur Organisasi & Job Analysis</h2>
            <p className="text-xs text-slate-500">Tata Kelola Organisasi PT SLN (Bab I.8 & Bab II) • 145 Karyawan di 9 Divisi</p>
          </div>
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            {[
              { id: 'ORG', label: 'Interactive Org Chart' },
              { id: 'MASTER', label: 'Master Data (145 SDM)' },
              { id: 'JOB', label: 'Job Analysis (10 Jabatan)' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setCoreSubTab(t.id as 'ORG' | 'MASTER' | 'JOB')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  coreSubTab === t.id ? 'bg-[#0A2540] text-white' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {coreSubTab === 'ORG' && (
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <div className="text-sm font-bold text-[#0A2540]">Bagan Struktur Organisasi Fungsional-Divisional (2026)</div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5"><span className="w-6 h-0.5 bg-[#0A2540] inline-block" /> Garis Komando</span>
                <span className="flex items-center gap-1.5"><span className="w-6 h-0.5 border-b-2 border-dashed border-[#0284C7] inline-block" /> Garis Koordinasi / Pengawasan</span>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-3">
              <div className="px-6 py-2.5 rounded-xl bg-[#0A2540] text-white text-center shadow">
                <div className="text-xs font-bold">Rapat Umum Pemegang Saham (RUPS)</div>
                <div className="text-[11px] text-sky-200">Pemegang Wewenang Tertinggi Perseroan</div>
              </div>
              <div className="w-0.5 h-4 bg-[#0A2540]" />
              <div className="px-6 py-2.5 rounded-xl bg-slate-800 text-white text-center shadow">
                <div className="text-xs font-bold">Dewan Komisaris (Board of Commissioners)</div>
                <div className="text-[11px] text-slate-300">Pengawasan Kebijakan & Penegakan GCG</div>
              </div>
              <div className="w-0.5 h-4 bg-[#0A2540]" />
              <div className="relative flex flex-col md:flex-row items-center gap-6">
                <div className="px-6 py-3 rounded-xl bg-[#0284C7] text-white text-center shadow-md">
                  <div className="text-sm font-bold">Direktur Utama (CEO)</div>
                  <div className="text-[11px] text-sky-100">Kebijakan Strategis & Kinerja Perseroan</div>
                </div>
                <div className="hidden md:block w-10 border-t-2 border-dashed border-[#0284C7]" />
                <div className="px-4 py-2.5 rounded-xl border-2 border-dashed border-[#0284C7] bg-sky-50 text-[#0A2540] text-center">
                  <div className="text-xs font-bold">Audit Internal (Independen)</div>
                  <div className="text-[11px] text-slate-600">Audit SOP, Keuangan & Operasional</div>
                </div>
              </div>

              <div className="w-full max-w-5xl border-t-2 border-[#0A2540] pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Direktur Operasional (COO)', desc: 'Rantai Operasional Multimoda', divs: DIVISIONS_META.filter((d) => d.induk === 'Operasional') },
                  { title: 'Direktur Komersial (CCO)', desc: 'Pemasaran, Tarif & Key Accounts', divs: DIVISIONS_META.filter((d) => d.induk === 'Komersial') },
                  { title: 'Direktur Keuangan & SDM (CFO/CHRO)', desc: 'Finansial, HC & Infrastruktur IT', divs: DIVISIONS_META.filter((d) => d.induk === 'Keuangan & SDM') },
                ].map((dir, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                    <div className="bg-[#0A2540] text-white p-3 rounded-lg text-center">
                      <div className="text-xs font-bold">{dir.title}</div>
                      <div className="text-[11px] text-sky-200">{dir.desc}</div>
                    </div>
                    <div className="space-y-2">
                      {dir.divs.map((d) => (
                        <button
                          key={d.name}
                          onClick={() => { setEmpDivFilter(d.name); setCoreSubTab('MASTER'); }}
                          className="w-full text-left p-2.5 bg-white border border-slate-200 rounded-lg hover:border-[#0284C7] transition flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#0A2540]">{d.name}</div>
                            <div className="text-[11px] text-slate-500">Manajer → Supervisor → Staf ({d.proportion})</div>
                          </div>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0284C7]">{d.count2026} SDM</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {coreSubTab === 'MASTER' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-4">
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    value={empSearch}
                    onChange={(e) => setEmpSearch(e.target.value)}
                    placeholder="Cari nama, ID (SLN-001), atau jabatan..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
                <select
                  value={empDivFilter}
                  onChange={(e) => setEmpDivFilter(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-3 py-2 bg-white"
                >
                  <option value="ALL">Semua 9 Divisi (145 SDM)</option>
                  {DIVISIONS_META.map((d) => (
                    <option key={d.name} value={d.name}>{d.name} ({d.count2026})</option>
                  ))}
                </select>
              </div>

              <div className="overflow-x-auto max-h-[480px]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 sticky top-0">
                    <tr>
                      <th className="p-2.5">ID</th>
                      <th className="p-2.5">Nama & Jabatan</th>
                      <th className="p-2.5">Divisi</th>
                      <th className="p-2.5">Jenjang</th>
                      <th className="p-2.5">Status</th>
                      <th className="p-2.5">Lokasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredEmployees.map((e) => (
                      <tr
                        key={e.id}
                        onClick={() => setSelectedEmp(e)}
                        className={`cursor-pointer hover:bg-sky-50/70 ${selectedEmp?.id === e.id ? 'bg-sky-50' : ''}`}
                      >
                        <td className="p-2.5 font-mono font-semibold text-[#0284C7]">{e.id}</td>
                        <td className="p-2.5">
                          <div className="font-semibold text-[#0A2540]">{e.name}</div>
                          <div className="text-[11px] text-slate-500">{e.position}</div>
                        </td>
                        <td className="p-2.5 text-slate-600">{e.division}</td>
                        <td className="p-2.5">{e.level}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${e.status === 'PKWTT' ? 'bg-teal-50 text-[#0D9488]' : 'bg-amber-50 text-[#F59E0B]'}`}>
                            {e.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-slate-500">{e.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-xs text-slate-500">Menampilkan {filteredEmployees.length} dari 145 karyawan PT SLN</div>
            </div>

            {/* Digital Dossier 360 */}
            {selectedEmp && (
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-3 border-b pb-4">
                  <div className="w-12 h-12 rounded-full bg-[#0A2540] text-white flex items-center justify-center font-bold text-sm">
                    {selectedEmp.name.split(' ').slice(0, 2).map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-[#0A2540]">{selectedEmp.name}</div>
                    <div className="text-xs text-[#0284C7] font-medium">{selectedEmp.position}</div>
                    <div className="text-[11px] text-slate-500">{selectedEmp.id} • {selectedEmp.level}</div>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">NIK (UU PDP Protected)</span>
                    <span className="font-mono font-semibold">{maskSensitive ? '3578••••••••••' : selectedEmp.nik}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Divisi</span>
                    <span className="font-medium">{selectedEmp.division}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ikatan Kerja</span>
                    <span className="font-semibold text-[#0D9488]">{selectedEmp.status} (Sejak {selectedEmp.joinYear})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Penempatan</span>
                    <span className="font-medium">{selectedEmp.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Email Korporat</span>
                    <span className="text-[#0284C7]">{selectedEmp.email}</span>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="text-xs font-bold text-[#0A2540] mb-2">Arsip Dokumen Digital (Dossier)</div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['KTP Elektronik', 'SKCK Aktif', 'Ijazah Legalisir', 'Pasfoto Biru 4x6'].map((doc) => (
                      <div key={doc} className="flex items-center gap-1.5 bg-teal-50 text-[#0D9488] p-2 rounded-lg font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {coreSubTab === 'JOB' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase px-2 mb-2">10 Jabatan Kunci (Bab II.4)</div>
              {JOB_ANALYSES.map((j) => (
                <button
                  key={j.id}
                  onClick={() => setSelectedJobId(j.id)}
                  className={`w-full text-left p-3 rounded-xl text-xs transition flex items-center justify-between ${
                    selectedJobId === j.id ? 'bg-[#0A2540] text-white' : 'hover:bg-slate-50 text-[#0A2540] border border-slate-100'
                  }`}
                >
                  <div>
                    <div className="font-bold">{j.id}. {j.title}</div>
                    <div className={`text-[11px] ${selectedJobId === j.id ? 'text-sky-200' : 'text-slate-500'}`}>{j.division}</div>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="border-b pb-4">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-[#0284C7]">{selectedJob.division}</span>
                <h3 className="text-xl font-bold text-[#0A2540] mt-2">{selectedJob.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{selectedJob.purpose}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl">
                  <div className="font-bold text-[#0A2540] mb-1">Pendidikan & Pengalaman</div>
                  <p className="text-slate-600">• {selectedJob.education}</p>
                  <p className="text-slate-600 mt-1">• {selectedJob.experience}</p>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-xl">
                  <div className="font-bold text-[#0A2540] mb-1">Penguasaan Teknologi & Sertifikasi</div>
                  <p className="text-slate-600">• Apps: {selectedJob.techApps.join(', ')}</p>
                  <p className="text-[#0D9488] font-medium mt-1">• Sertifikasi: {selectedJob.certifications.join(', ')}</p>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-[#0A2540] mb-2">Uraian Tugas Utama (Job Description)</div>
                <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1">
                  {selectedJob.duties.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="border border-slate-200 rounded-xl p-3">
                  <div className="font-bold text-[#0284C7] mb-1">Kompetensi Teknis</div>
                  {selectedJob.competencies.technical.map((c) => <div key={c}>• {c}</div>)}
                </div>
                <div className="border border-slate-200 rounded-xl p-3">
                  <div className="font-bold text-[#0A2540] mb-1">Kompetensi Manajerial</div>
                  {selectedJob.competencies.managerial.map((c) => <div key={c}>• {c}</div>)}
                </div>
                <div className="border border-slate-200 rounded-xl p-3">
                  <div className="font-bold text-[#0D9488] mb-1">Kompetensi Perilaku</div>
                  {selectedJob.competencies.behavioral.map((c) => <div key={c}>• {c}</div>)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // MODUL C: PERENCANAAN SDM & E-RECRUITMENT (ATS 8 TAHAP)
  // ============================================================================
  if (activeModule === 'C') {
    const filteredCands = candidates.filter(
      (c) => (quarterFilter === 'ALL' || c.quarter === quarterFilter) && (channelFilter === 'ALL' || c.channel === channelFilter)
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#0A2540]">Perencanaan SDM & E-Recruitment (ATS 8 Tahap)</h2>
            <p className="text-xs text-slate-500">Matriks Prioritas Kuartalan, FPTK, & Pipeline Seleksi Ketat (Bab III & IV)</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onOpenCareerPortal}
              className="flex items-center gap-1.5 text-xs font-semibold border border-[#0284C7] text-[#0284C7] bg-white px-3 py-2 rounded-lg hover:bg-sky-50"
            >
              <Globe className="w-3.5 h-3.5" /> Portal Karir (careers.samudralogistik.co.id)
            </button>
            <button
              disabled={role === 'KARYAWAN'}
              onClick={() => setShowFptkModal(true)}
              className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A2540] text-white px-3 py-2 rounded-lg hover:bg-[#0284C7] disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" /> Ajukan FPTK Baru
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center gap-3 shadow-sm">
          <div className="text-xs font-bold text-[#0A2540]">Filter Prioritas & Saluran:</div>
          <select value={quarterFilter} onChange={(e) => setQuarterFilter(e.target.value)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5">
            <option value="ALL">Semua Kuartal</option>
            <option value="Kuartal I">Prioritas I — Kuartal I (Operasional Utama)</option>
            <option value="Kuartal II">Prioritas II — Kuartal II (Komersial & IT)</option>
            <option value="Kuartal III/IV">Prioritas III — Kuartal III/IV (HR & Finance)</option>
          </select>
          <select value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)} className="text-xs border border-slate-200 rounded-lg px-3 py-1.5">
            <option value="ALL">Semua Saluran Rekrutmen</option>
            <option value="Portal Karir Resmi">Portal Karir Resmi (careers.samudralogistik.co.id)</option>
            <option value="Campus Hiring PPNS">Campus Hiring Mitra (PPNS Surabaya)</option>
            <option value="Job Portal / LinkedIn">Job Portal & LinkedIn Official</option>
          </select>
          <div className="ml-auto text-[11px] text-slate-500">Tip: Drag & drop kartu kandidat antar tahap atau klik tombol panah.</div>
        </div>

        {/* 8-Stage Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {ATS_STAGES.map((stageName, stageIdx) => {
            const stageCands = filteredCands.filter((c) => c.stage === stageIdx);
            return (
              <div
                key={stageName}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedCandId && role !== 'KARYAWAN') {
                    onMoveCandidate(draggedCandId, stageIdx);
                    setDraggedCandId(null);
                  }
                }}
                className="min-w-[270px] w-[270px] bg-slate-100/90 border border-slate-200 rounded-xl p-3 flex flex-col gap-3 shrink-0"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0A2540]">{stageName}</span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#0284C7] border">{stageCands.length}</span>
                </div>

                {stageCands.map((c) => {
                  const tiuPass = c.levelType === 'Manajer' ? 80 : 70;
                  return (
                    <div
                      key={c.id}
                      draggable={role !== 'KARYAWAN'}
                      onDragStart={() => setDraggedCandId(c.id)}
                      className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm space-y-2 cursor-grab active:cursor-grabbing"
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-mono font-bold text-[#0284C7]">{c.regCode}</span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">{c.quarter}</span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0A2540]">{c.name}</div>
                        <div className="text-[11px] text-slate-600">{c.position}</div>
                      </div>
                      <div className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded inline-block font-medium">{c.channel}</div>
                      {c.tiuScore > 0 && (
                        <div className="text-[11px] flex gap-2">
                          <span className={`font-semibold ${c.tiuScore >= tiuPass ? 'text-[#0D9488]' : 'text-red-600'}`}>
                            TIU: {c.tiuScore} (Min {tiuPass})
                          </span>
                          {c.tkbScore > 0 && <span className="font-semibold text-[#0284C7]">TKB: {c.tkbScore}</span>}
                        </div>
                      )}
                      {stageIdx === 7 && (
                        <div className="text-[10px] bg-emerald-50 text-emerald-700 p-1.5 rounded border border-emerald-200">
                          MCU: {c.mcuStatus}
                        </div>
                      )}
                      <p className="text-[11px] text-slate-500 leading-snug">{c.notes}</p>
                      {role !== 'KARYAWAN' && stageIdx < 7 && (
                        <button
                          onClick={() => onMoveCandidate(c.id, stageIdx + 1)}
                          className="w-full text-[11px] font-semibold bg-sky-50 text-[#0284C7] hover:bg-[#0284C7] hover:text-white py-1.5 rounded-lg transition flex items-center justify-center gap-1"
                        >
                          Lolos ke Tahap {stageIdx + 2} <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
                {stageCands.length === 0 && (
                  <div className="text-[11px] text-slate-400 text-center py-6 border border-dashed border-slate-300 rounded-lg">
                    Drop kandidat di sini
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal FPTK */}
        {showFptkModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
              <h3 className="font-bold text-lg text-[#0A2540]">Formulir Permintaan Tenaga Kerja (FPTK)</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold block mb-1">Divisi Pengaju</label>
                  <select value={fptkDiv} onChange={(e) => setFptkDiv(e.target.value as DivisionName)} className="w-full border rounded-lg p-2">
                    {DIVISIONS_META.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-semibold block mb-1">Jabatan yang Dibutuhkan</label>
                  <input value={fptkPos} onChange={(e) => setFptkPos(e.target.value)} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Prioritas Kuartal Rekrutmen</label>
                  <select value={fptkQuarter} onChange={(e) => setFptkQuarter(e.target.value as Candidate['quarter'])} className="w-full border rounded-lg p-2">
                    <option value="Kuartal I">Kuartal I (Operasional Utama)</option>
                    <option value="Kuartal II">Kuartal II (Komersial & IT)</option>
                    <option value="Kuartal III/IV">Kuartal III/IV (Fungsi Pendukung)</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowFptkModal(false)} className="px-4 py-2 text-xs rounded-lg border">Batal</button>
                <button
                  onClick={() => {
                    onAddFptk(fptkDiv, fptkPos, fptkQuarter);
                    setShowFptkModal(false);
                  }}
                  className="px-4 py-2 text-xs rounded-lg bg-[#0A2540] text-white font-semibold"
                >
                  Kirim & Publikasikan Lowongan
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // MODUL D: ABSENSI & PENJADWALAN OPERASIONAL MULTIMODA
  // ============================================================================
  if (activeModule === 'D') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Absensi Geo-Fencing & Penjadwalan Operasional Multimoda</h2>
          <p className="text-xs text-slate-500">Sinkronisasi Shift Pelabuhan/Depo/Gudang/Armada dengan Jadwal Kapal & SPL (Bab X.4.3)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Geo-Fencing Clock-In */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 font-bold text-[#0A2540] text-sm">
              <MapPin className="w-4 h-4 text-[#0284C7]" /> Smart Geo-Fencing Attendance
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1">Titik Lokasi Kerja Terdeteksi</label>
              <select value={geoLocation} onChange={(e) => setGeoLocation(e.target.value)} className="w-full text-xs border border-slate-200 rounded-lg p-2">
                <option>Kantor Pusat Surabaya (Lat -7.2575, Lon 112.7521)</option>
                <option>Pelabuhan Tanjung Perak (Lat -7.2008, Lon 112.7336)</option>
                <option>Depo Kontainer Gresik (Lat -7.1632, Lon 112.6455)</option>
                <option>Gudang Transit Kalianak (Lat -7.2241, Lon 112.6952)</option>
                <option>Rute Armada GPS Tol Trans-Jawa (KM 642)</option>
              </select>
            </div>
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-[#0D9488]">
              Radius Geo-Fence: <strong>Valid (12 meter dari titik pusat)</strong> • Status: {checkedInTime ? `Clock-In ${checkedInTime}` : 'Belum Clock-In'}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
                  setCheckedInTime(now);
                  onLogAction('Absensi Geo-Fencing', 'CLOCK_IN', `Check-in valid di ${geoLocation}`);
                }}
                className="flex-1 bg-[#0D9488] text-white text-xs font-semibold py-2.5 rounded-lg hover:opacity-90"
              >
                Clock-In Lokasi Ini
              </button>
              <button
                onClick={() => {
                  setCheckedInTime(null);
                  onLogAction('Absensi Geo-Fencing', 'CLOCK_OUT', `Check-out dari ${geoLocation}`);
                }}
                className="flex-1 bg-slate-800 text-white text-xs font-semibold py-2.5 rounded-lg hover:opacity-90"
              >
                Clock-Out
              </button>
            </div>
          </div>

          {/* Shift Roster Terintegrasi */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-[#0A2540] text-sm">
                <Calendar className="w-4 h-4 text-[#0284C7]" /> Shift Roster Terintegrasi Jadwal Kapal & Gudang
              </div>
              <span className="text-[11px] bg-sky-50 text-[#0284C7] px-2.5 py-1 rounded-full font-semibold">AIS / Inaportnet Synced</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-2.5">Unit / Lokasi</th>
                    <th className="p-2.5">Jadwal Operasional (AIS/WMS)</th>
                    <th className="p-2.5">Shift I (07–15)</th>
                    <th className="p-2.5">Shift II (15–23)</th>
                    <th className="p-2.5">Shift III (23–07)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2.5 font-semibold text-[#0A2540]">Transportasi Laut (Tj. Perak)</td>
                    <td className="p-2.5 text-[#0284C7]">Sandar KM Samudra Jaya (14:00)</td>
                    <td className="p-2.5">8 SDM</td>
                    <td className="p-2.5 font-semibold text-[#F59E0B]">10 SDM (Peak)</td>
                    <td className="p-2.5">7 SDM</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-[#0A2540]">Container Depo (Gresik)</td>
                    <td className="p-2.5 text-slate-600">Gate-In/Out & Inspeksi IICL</td>
                    <td className="p-2.5">6 SDM</td>
                    <td className="p-2.5">5 SDM</td>
                    <td className="p-2.5">4 SDM</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-[#0A2540]">Gudang LCL (Kalianak)</td>
                    <td className="p-2.5 text-slate-600">Stuffing 12 TEUs & Stock Opname</td>
                    <td className="p-2.5 font-semibold text-[#0D9488]">7 SDM</td>
                    <td className="p-2.5">5 SDM</td>
                    <td className="p-2.5">3 SDM</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-semibold text-[#0A2540]">Armada Darat (First/Last Mile)</td>
                    <td className="p-2.5 text-slate-600">Rute Surabaya–Samarinda Feeder</td>
                    <td className="p-2.5">9 SDM</td>
                    <td className="p-2.5">7 SDM</td>
                    <td className="p-2.5">4 SDM</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Leave & SPL Form + Approval */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-[#0A2540]">Pengajuan Cuti & Surat Perintah Lembur (SPL)</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Jenis Cuti</label>
                <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="w-full border rounded-lg p-2">
                  <option>Cuti Tahunan (UU Cipta Kerja)</option>
                  <option>Cuti Sakit (Dengan Surat Dokter)</option>
                  <option>Cuti Khusus (Nikah/Kelahiran/Kedukaan)</option>
                </select>
              </div>
              <div>
                <label className="font-semibold block mb-1">Durasi (Hari)</label>
                <input type="number" min={1} max={12} value={leaveDays} onChange={(e) => setLeaveDays(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
            </div>
            <button
              onClick={() => {
                setApprovals((prev) => [{ id: `REQ-${prev.length + 10}`, emp: 'Pengguna Aktif', type: `${leaveType} (${leaveDays} Hari)`, status: 'Menunggu Persetujuan Atasan' }, ...prev]);
                onLogAction('Absensi & Cuti', 'SUBMIT_LEAVE', `Mengajukan ${leaveType} selama ${leaveDays} hari.`);
              }}
              className="w-full bg-[#0284C7] text-white text-xs font-semibold py-2 rounded-lg"
            >
              Ajukan Permohonan Cuti
            </button>

            <div className="border-t pt-4 space-y-3 text-xs">
              <div className="font-bold text-[#0A2540]">Terbitkan Surat Perintah Lembur (SPL)</div>
              <div className="grid grid-cols-3 gap-2">
                <input type="number" min={1} max={8} value={splHours} onChange={(e) => setSplHours(Number(e.target.value))} className="border rounded-lg p-2" placeholder="Jam" />
                <input value={splReason} onChange={(e) => setSplReason(e.target.value)} className="col-span-2 border rounded-lg p-2" />
              </div>
              <button
                onClick={() => {
                  setApprovals((prev) => [{ id: `SPL-${prev.length + 20}`, emp: 'Tim Lapangan', type: `SPL ${splHours} Jam (${splReason})`, status: 'Menunggu Otorisasi' }, ...prev]);
                  onLogAction('Absensi & SPL', 'SUBMIT_SPL', `Menerbitkan SPL ${splHours} jam: ${splReason}`);
                }}
                className="w-full bg-[#0A2540] text-white text-xs font-semibold py-2 rounded-lg"
              >
                Kirim SPL ke Alur Persetujuan
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-[#0A2540]">Antrean Persetujuan Berjenjang (Independency GCG)</h3>
            <div className="space-y-2.5">
              {approvals.map((a) => (
                <div key={a.id} className="p-3 border border-slate-200 rounded-xl flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#0A2540]">{a.emp} <span className="font-mono text-[#0284C7]">({a.id})</span></div>
                    <div className="text-slate-600">{a.type}</div>
                    <div className="text-[11px] font-semibold text-[#F59E0B] mt-0.5">{a.status}</div>
                  </div>
                  {role !== 'KARYAWAN' && !a.status.startsWith('Disetujui') && (
                    <button
                      onClick={() => {
                        setApprovals((prev) => prev.map((x) => (x.id === a.id ? { ...x, status: `Disetujui (${role})` } : x)));
                        onLogAction('Approval Workflow', 'APPROVE_REQUEST', `Menyetujui pengajuan ${a.id} (${a.type})`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0D9488] text-white font-semibold shrink-0"
                    >
                      Setujui
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL E: PENGGAJIAN (PAYROLL), SBM KEMENKEU & KESEJAHTERAAN
  // ============================================================================
  if (activeModule === 'E') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Penggajian (Payroll), UMP/UMK & SBM Kemenkeu</h2>
          <p className="text-xs text-slate-500">Kepatuhan PP 36/2021, UU BPJS, PPh 21, Permenaker THR, & Standar Biaya Masukan Kemenkeu (Bab IX)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parameter Payroll & SBM */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">Kalkulator Payroll Otomatis</div>
            <div>
              <label className="font-semibold block mb-1">Pilih Karyawan (145 SDM)</label>
              <select value={payEmpId} onChange={(e) => setPayEmpId(e.target.value)} className="w-full border rounded-lg p-2">
                {employees.slice(0, 30).map((e) => (
                  <option key={e.id} value={e.id}>{e.id} - {e.name} ({e.level})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="font-semibold block mb-1">Hari Hadir</label>
                <input type="number" value={workDays} onChange={(e) => setWorkDays(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
              <div>
                <label className="font-semibold block mb-1">Jam Lembur</label>
                <input type="number" value={otHours} onChange={(e) => setOtHours(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
              <div>
                <label className="font-semibold block mb-1">Total Shift</label>
                <input type="number" value={shiftCount} onChange={(e) => setShiftCount(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
            </div>
            <label className="flex items-center gap-2 font-semibold cursor-pointer">
              <input type="checkbox" checked={includeThr} onChange={(e) => setIncludeThr(e.target.checked)} />
              Sertakan THR Keagamaan (Permenaker 6/2016)
            </label>

            <div className="border-t pt-4 space-y-3">
              <div className="font-bold text-sm text-[#0A2540]">Kalkulator Perjalanan Dinas (SBM Kemenkeu)</div>
              <div>
                <label className="font-semibold block mb-1">Provinsi / Kota Tujuan</label>
                <select value={sbmDest} onChange={(e) => setSbmDest(e.target.value as Employee['regionCode'])} className="w-full border rounded-lg p-2">
                  {Object.entries(UMP_UMK_REGIONS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold block mb-1">Lama Dinas (Hari)</label>
                  <input type="number" min={1} value={sbmDays} onChange={(e) => setSbmDays(Number(e.target.value))} className="w-full border rounded-lg p-2" />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Tiket Transport (At Cost)</label>
                  <input type="number" value={sbmTransport} onChange={(e) => setSbmTransport(Number(e.target.value))} className="w-full border rounded-lg p-2" />
                </div>
              </div>
              <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 space-y-1">
                <div className="flex justify-between"><span>Uang Harian ({sbmDays} hr)</span><strong>{formatRp(sbmCalc.perDiemTotal)}</strong></div>
                <div className="flex justify-between"><span>Penginapan ({Math.max(0, sbmDays - 1)} mlm)</span><strong>{formatRp(sbmCalc.hotelTotal)}</strong></div>
                <div className="flex justify-between"><span>Transportasi Riil</span><strong>{formatRp(sbmTransport)}</strong></div>
                <div className="flex justify-between border-t border-sky-200 pt-1 text-[#0A2540]"><span>Total Biaya Dinas SBM</span><strong>{formatRp(sbmCalc.total)}</strong></div>
              </div>
            </div>
          </div>

          {/* Slip Gaji Digital Interaktif */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
              <div>
                <div className="text-xs font-bold text-[#0284C7] uppercase">Slip Gaji Digital • Periode Desember 2026</div>
                <h3 className="text-lg font-bold text-[#0A2540]">{payEmp.name} ({payEmp.id})</h3>
                <p className="text-xs text-slate-500">{payEmp.position} • {payEmp.division} • UMK Acuan: {payrollCalc.region.label} ({formatRp(payrollCalc.region.umk)})</p>
              </div>
              <button
                onClick={() => onLogAction('Payroll & SBM', 'DOWNLOAD_PAYSLIP', `Mengunduh Slip Gaji Digital ${payEmp.id} (${payEmp.name}).`)}
                className="flex items-center gap-1.5 text-xs font-semibold bg-[#0A2540] text-white px-3.5 py-2 rounded-lg hover:bg-[#0284C7]"
              >
                <Download className="w-3.5 h-3.5" /> Unduh Slip PDF
              </button>
            </div>

            {maskSensitive && role === 'KARYAWAN' && payEmp.id !== 'SLN-001' ? (
              <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed text-xs text-slate-600">
                <Lock className="w-6 h-6 mx-auto mb-2 text-[#F59E0B]" />
                Akses Slip Gaji karyawan lain dibatasi oleh <strong>RBAC & UU Perlindungan Data Pribadi</strong>.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl">
                  <div className="font-bold text-[#0D9488] border-b pb-1.5">A. Penerimaan (Bruto)</div>
                  <div className="flex justify-between"><span>Gaji Pokok (≥ UMK)</span><span>{formatRp(payrollCalc.effectiveBase)}</span></div>
                  <div className="flex justify-between"><span>Tunjangan Jabatan</span><span>{formatRp(payrollCalc.posAllowance)}</span></div>
                  <div className="flex justify-between"><span>Tunjangan Sertifikasi Maritim/Logistik</span><span>{formatRp(payEmp.certAllowance)}</span></div>
                  <div className="flex justify-between"><span>Uang Makan Harian (SBM)</span><span>{formatRp(payrollCalc.mealTotal)}</span></div>
                  <div className="flex justify-between"><span>Uang Lembur SPL ({otHours} jam)</span><span>{formatRp(payrollCalc.otTotal)}</span></div>
                  <div className="flex justify-between"><span>Tunjangan Shift Operasional ({shiftCount}x)</span><span>{formatRp(payrollCalc.shiftTotal)}</span></div>
                  {includeThr && <div className="flex justify-between font-semibold text-[#0284C7]"><span>Tunjangan Hari Raya (THR)</span><span>{formatRp(payrollCalc.thrTotal)}</span></div>}
                  <div className="flex justify-between font-bold text-sm text-[#0A2540] border-t pt-2"><span>Total Bruto</span><span>{formatRp(payrollCalc.gross)}</span></div>
                </div>

                <div className="space-y-3">
                  <div className="space-y-2 bg-slate-50 p-4 rounded-xl">
                    <div className="font-bold text-red-600 border-b pb-1.5">B. Potongan Wajib</div>
                    <div className="flex justify-between"><span>BPJS Kesehatan (1% Pekerja)</span><span>- {formatRp(payrollCalc.bpjsKes)}</span></div>
                    <div className="flex justify-between"><span>BPJS TK (JHT 2% + JP 1%)</span><span>- {formatRp(payrollCalc.bpjsJhtJp)}</span></div>
                    <div className="flex justify-between"><span>PPh Pasal 21 (Estimasi TER)</span><span>- {formatRp(payrollCalc.pph21)}</span></div>
                    <div className="flex justify-between font-bold text-base text-[#0D9488] border-t pt-2">
                      <span>Take-Home Pay (Netto)</span>
                      <span>{maskSensitive ? 'Rp ••••••••' : formatRp(payrollCalc.net)}</span>
                    </div>
                  </div>
                  <div className="bg-teal-50 border border-teal-200 p-3.5 rounded-xl space-y-1">
                    <div className="font-bold text-[#0A2540]">Kompensasi Non-Finansial & Kontribusi Perusahaan</div>
                    <div className="text-slate-600">• Kontribusi BPJS Perusahaan (Kes 4% + JKK/JKM/JHT/JP): <strong>{formatRp(payrollCalc.companyBpjs)}</strong></div>
                    <div className="text-slate-600">• Fasilitas: Asuransi Kecelakaan Lapangan, APD Lengkap, & Safety Compliance Award.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};