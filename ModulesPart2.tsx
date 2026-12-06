
'use client';

import React, { useState, useMemo } from 'react';
import {
  Award, BookOpen, AlertTriangle, ShieldAlert, Lock, CheckCircle2,
  TrendingUp, GitBranch, HardHat, Eye, EyeOff, FileCheck, RefreshCw
} from 'lucide-react';
import {
  RoleType, Employee, CertificationRecord, AuditLog, DIVISIONS_META
} from '@/data/slnData';

interface Part2Props {
  activeModule: string;
  role: RoleType;
  employees: Employee[];
  certifications: CertificationRecord[];
  onRenewCert: (certId: string) => void;
  auditLogs: AuditLog[];
  onLogAction: (module: string, action: string, detail: string) => void;
  maskSensitive: boolean;
  onToggleMask: () => void;
}

export const ModulesPart2: React.FC<Part2Props> = ({
  activeModule, role, employees, certifications, onRenewCert,
  auditLogs, onLogAction, maskSensitive, onToggleMask
}) => {
  // --- State Module F (Performance) ---
  const [perfLevel, setPerfLevel] = useState<'STAF' | 'MANAGER'>('STAF');
  const [kpiInput, setKpiInput] = useState(4.3);
  const [barsIntegritas, setBarsIntegritas] = useState(4.5);
  const [barsCustomer, setBarsCustomer] = useState(4.2);
  const [barsCompetitive, setBarsCompetitive] = useState(4.0);
  const [barsTeamwork, setBarsTeamwork] = useState(4.4);
  const [barsVisionary, setBarsVisionary] = useState(4.1);
  const [barsSafety, setBarsSafety] = useState(4.6);
  const [k3DisciplineInput, setK3DisciplineInput] = useState(4.5);
  const [peer360Score, setPeer360Score] = useState(4.3);
  const [perfDivFilter, setPerfDivFilter] = useState(DIVISIONS_META[0].name);

  // --- State Module G (LMS & Kirkpatrick) ---
  const [kirkL1, setKirkL1] = useState(88);
  const [kirkPre, setKirkPre] = useState(65);
  const [kirkPost, setKirkPost] = useState(86);
  const [kirkBehavior, setKirkBehavior] = useState('Konsisten menerapkan SOP Lashing & Inspeksi IICL dalam 60 hari');
  const [kirkRoi, setKirkRoi] = useState('Penurunan klaim kerusakan kargo menjadi 0,02%');

  // --- State Module H (9-Box & Career Mobility) ---
  const [selectedBox, setSelectedBox] = useState<{ perf: number; pot: number }>({ perf: 3, pot: 3 });
  const [mobilityType, setMobilityType] = useState<'Promosi' | 'Rotasi' | 'Mutasi' | 'Pjs. (3-6 Bulan)'>('Promosi');
  const [mobilityTargetEmp, setMobilityTargetEmp] = useState(employees[1]?.id || 'SLN-002');
  const [careerTrackView, setCareerTrackView] = useState<'SPECIALIST' | 'MANAGEMENT'>('MANAGEMENT');

  // --- State Module I (K3 / HSE) ---
  const [incidents, setIncidents] = useState([
    { id: 'HSE-2026-14', loc: 'Depo Kontainer Gresik', type: 'Near-Miss', desc: 'Kabel sling crane terkelupas terdeteksi saat pre-use check.', status: 'Mitigasi Selesai (Root Cause)' },
    { id: 'HSE-2026-15', loc: 'Gudang Kalianak', type: 'Unsafe Condition', desc: 'Tumpukan palet LCL melebihi batas tinggi zona B.', status: 'Dalam Penanganan P2K3' },
  ]);
  const [newIncLoc, setNewIncLoc] = useState('Pelabuhan Tanjung Perak');
  const [newIncType, setNewIncType] = useState('Near-Miss');
  const [newIncDesc, setNewIncDesc] = useState('');
  const [apdChecklist, setApdChecklist] = useState({ helmet: true, shoes: true, vest: true, lifeJacket: true });

  const perfSummary = useMemo(() => {
    const coreAvg = (barsIntegritas + barsCustomer + barsCompetitive + barsTeamwork + barsVisionary + barsSafety) / 6;
    const wKpi = perfLevel === 'STAF' ? 0.6 : 0.7;
    const wCore = perfLevel === 'STAF' ? 0.3 : 0.2;
    const wK3 = 0.1;
    const rawTotal = kpiInput * wKpi + coreAvg * wCore + k3DisciplineInput * wK3;
    const calibrated = perfLevel === 'MANAGER' ? rawTotal * 0.9 + peer360Score * 0.1 : rawTotal;
    const finalScore = Number(calibrated.toFixed(2));

    let predikat = 'Sangat Kurang (E)';
    let action = 'Evaluasi kelayakan kerja / sanksi administratif';
    let badge = 'bg-red-100 text-red-700';
    let pipTriggered = true;

    if (finalScore >= 4.5) {
      predikat = 'Sangat Baik (A)';
      action = 'Promosi karier, bonus maksimal, kandidat Corporate Talent Pool';
      badge = 'bg-teal-100 text-[#0D9488]';
      pipTriggered = false;
    } else if (finalScore >= 3.5) {
      predikat = 'Baik (B)';
      action = 'Penyesuaian insentif & pertimbangan pengembangan karier';
      badge = 'bg-sky-100 text-[#0284C7]';
      pipTriggered = false;
    } else if (finalScore >= 2.8) {
      predikat = 'Cukup (C)';
      action = 'Pertahanan posisi & pemeliharaan kompetensi via pelatihan';
      badge = 'bg-slate-100 text-slate-700';
      pipTriggered = false;
    } else if (finalScore >= 2.0) {
      predikat = 'Kurang (D)';
      action = 'Wajib Performance Improvement Plan (PIP 3–6 Bulan)';
      badge = 'bg-amber-100 text-[#F59E0B]';
      pipTriggered = true;
    }
    return { coreAvg: coreAvg.toFixed(2), finalScore, predikat, action, badge, pipTriggered };
  }, [perfLevel, kpiInput, barsIntegritas, barsCustomer, barsCompetitive, barsTeamwork, barsVisionary, barsSafety, k3DisciplineInput, peer360Score]);

  // ============================================================================
  // MODUL F: PENILAIAN KINERJA (HYBRID MBO-KPI, BARS & 360)
  // ============================================================================
  if (activeModule === 'F') {
    const divMeta = DIVISIONS_META.find((d) => d.name === perfDivFilter) || DIVISIONS_META[0];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Penilaian Kinerja (Hybrid MBO-KPI, BARS & 360°)</h2>
          <p className="text-xs text-slate-500">Bobot Staf (60/30/10) vs Supervisor/Manajer (70/20/10) • Siklus Tahunan Jan–Feb & Pemicu PIP Otomatis (Bab VI)</p>
        </div>

        {/* 6-Stage Annual Cycle */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div className="text-xs font-bold text-[#0A2540] mb-3">Siklus Penilaian Kinerja Tahunan PT SLN (Bab VI.5.9)</div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 text-[11px]">
            {[
              ['1. Target & KPI', 'Januari'],
              ['2. Mid-Year Review', 'Juli'],
              ['3. Self & Atasan', 'Desember'],
              ['4. Feedback Interview', 'Des–Jan'],
              ['5. Kalibrasi HR & Direksi', 'Januari'],
              ['6. Pengesahan & Tindak Lanjut', 'Februari'],
            ].map(([title, mo], idx) => (
              <div key={title} className={`p-2.5 rounded-xl border ${idx === 2 ? 'bg-[#0A2540] text-white border-[#0A2540]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                <div className="font-bold">{title}</div>
                <div className={idx === 2 ? 'text-sky-300' : 'text-[#0284C7]'}>{mo}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calculator */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
              <div className="font-bold text-sm text-[#0A2540]">Kalkulator Penilaian Kinerja Otomatis</div>
              <div className="flex bg-slate-100 rounded-lg p-1 text-xs">
                <button
                  onClick={() => setPerfLevel('STAF')}
                  className={`px-3 py-1 rounded-md font-semibold ${perfLevel === 'STAF' ? 'bg-[#0A2540] text-white' : 'text-slate-600'}`}
                >
                  Level Staf (60/30/10)
                </button>
                <button
                  onClick={() => setPerfLevel('MANAGER')}
                  className={`px-3 py-1 rounded-md font-semibold ${perfLevel === 'MANAGER' ? 'bg-[#0A2540] text-white' : 'text-slate-600'}`}
                >
                  Spv / Manajer (70/20/10 + 360°)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-3">
                <div>
                  <label className="font-semibold flex justify-between">
                    <span>1. Hasil Kerja Kuantitatif (MBO-KPI) [{perfLevel === 'STAF' ? '60%' : '70%'}]</span>
                    <strong className="text-[#0284C7]">{kpiInput.toFixed(2)}</strong>
                  </label>
                  <input type="range" min={1} max={5} step={0.1} value={kpiInput} onChange={(e) => setKpiInput(Number(e.target.value))} className="w-full mt-1" />
                </div>
                <div>
                  <label className="font-semibold flex justify-between">
                    <span>3. Disiplin & Kepatuhan K3/SOP [10%]</span>
                    <strong className="text-[#0D9488]">{k3DisciplineInput.toFixed(2)}</strong>
                  </label>
                  <input type="range" min={1} max={5} step={0.1} value={k3DisciplineInput} onChange={(e) => setK3DisciplineInput(Number(e.target.value))} className="w-full mt-1" />
                </div>
                {perfLevel === 'MANAGER' && (
                  <div>
                    <label className="font-semibold flex justify-between">
                      <span>Umpan Balik 360° (Atasan, Peers, Bawahan)</span>
                      <strong className="text-[#0A2540]">{peer360Score.toFixed(2)}</strong>
                    </label>
                    <input type="range" min={1} max={5} step={0.1} value={peer360Score} onChange={(e) => setPeer360Score(Number(e.target.value))} className="w-full mt-1" />
                  </div>
                )}
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl space-y-2">
                <div className="font-bold text-[#0A2540]">2. BARS 6 Core Values [{perfLevel === 'STAF' ? '30%' : '20%'}] • Rata-rata: {perfSummary.coreAvg}</div>
                {[
                  ['Integritas', barsIntegritas, setBarsIntegritas],
                  ['Customer Focus', barsCustomer, setBarsCustomer],
                  ['Competitive', barsCompetitive, setBarsCompetitive],
                  ['Teamwork', barsTeamwork, setBarsTeamwork],
                  ['Visionary', barsVisionary, setBarsVisionary],
                  ['Safety (K3)', barsSafety, setBarsSafety],
                ].map(([label, val, setter]) => (
                  <div key={label as string} className="flex items-center justify-between gap-2">
                    <span className="w-28">{label as string}</span>
                    <input
                      type="range" min={1} max={5} step={0.1} value={val as number}
                      onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-8 text-right font-mono font-semibold">{(val as number).toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500">Skor Akhir Terkalibrasi (Skala 1.00–5.00)</div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-3xl font-extrabold text-[#0A2540]">{perfSummary.finalScore.toFixed(2)}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${perfSummary.badge}`}>{perfSummary.predikat}</span>
                </div>
                <div className="text-xs text-slate-700 mt-1"><strong>Implikasi:</strong> {perfSummary.action}</div>
              </div>
              {perfSummary.pipTriggered && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs max-w-xs">
                  <strong>Pemicu Otomatis PIP (3–6 Bulan):</strong> Skor di bawah 2.80 memicu program pendampingan wajib sesuai Bab VI.5.10.
                </div>
              )}
            </div>
          </div>

          {/* Division KPI Matrix */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">Matriks KPI Spesifik Divisi</div>
            <select
              value={perfDivFilter}
              onChange={(e) => setPerfDivFilter(e.target.value as typeof perfDivFilter)}
              className="w-full border rounded-lg p-2"
            >
              {DIVISIONS_META.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
            </select>
            <div className="space-y-2.5">
              {divMeta.kpis.map((k, idx) => (
                <div key={idx} className="p-3 bg-sky-50/70 border border-sky-200 rounded-xl">
                  <div className="font-bold text-[#0A2540]">{k.metric}</div>
                  <div className="flex justify-between mt-1 text-slate-600">
                    <span>Target: <strong className="text-[#0D9488]">{k.target}</strong></span>
                    <span>Bobot KPI: <strong>{k.weight}%</strong></span>
                  </div>
                </div>
              ))}
              <div className="p-3 bg-slate-50 border rounded-xl text-slate-600">
                <strong>Catatan Integrasi:</strong> Skor disiplin K3 (10%) otomatis menarik kepatuhan APD & Near-Miss dari Modul SMK3.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL G: PELATIHAN, TNA & SERTIFIKASI MARITIM/K3 (LMS)
  // ============================================================================
  if (activeModule === 'G') {
    const learningGain = (((kirkPost - kirkPre) / Math.max(1, kirkPre)) * 100).toFixed(1);

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Pelatihan, 3-Level TNA & Sertifikasi Maritim/K3 (LMS)</h2>
          <p className="text-xs text-slate-500">4 Pilar Kurikulum Blended Learning, Pengingat Sertifikat H-60/H-30, Kirkpatrick 1–4 & Service Bond (Bab V)</p>
        </div>

        {/* Certificate Expiration Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-sm text-[#0A2540]">
              <AlertTriangle className="w-4 h-4 text-[#F59E0B]" /> Certificate Expiration Alert System (H-60 & H-30) & Service Bond
            </div>
            <span className="text-xs text-slate-500">Knowledge Sharing Wajib ≤ H+14 Hari Kerja</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-2.5">Karyawan & Divisi</th>
                  <th className="p-2.5">Sertifikasi / Lisensi</th>
                  <th className="p-2.5">Sisa Masa Berlaku</th>
                  <th className="p-2.5">Ikatan Dinas</th>
                  <th className="p-2.5">Sharing H+14</th>
                  <th className="p-2.5">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {certifications.map((c) => {
                  const isH30 = c.daysRemaining <= 30;
                  const isH60 = c.daysRemaining > 30 && c.daysRemaining <= 60;
                  return (
                    <tr key={c.id}>
                      <td className="p-2.5">
                        <div className="font-bold text-[#0A2540]">{c.empName}</div>
                        <div className="text-[11px] text-slate-500">{c.division}</div>
                      </td>
                      <td className="p-2.5">
                        <div className="font-semibold">{c.certName}</div>
                        <div className="text-[11px] text-slate-500">{c.issuer} • Exp: {c.expiryDate}</div>
                      </td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          isH30 ? 'bg-red-100 text-red-700' : isH60 ? 'bg-amber-100 text-[#F59E0B]' : 'bg-teal-50 text-[#0D9488]'
                        }`}>
                          {isH30 ? `H-${c.daysRemaining} (Kritis ≤30 hr)` : isH60 ? `H-${c.daysRemaining} (Alert H-60)` : `${c.daysRemaining} Hari (Aman)`}
                        </span>
                      </td>
                      <td className="p-2.5">{c.serviceBondMonths} Bulan</td>
                      <td className="p-2.5">
                        {c.knowledgeSharingDone ? (
                          <span className="text-[#0D9488] font-semibold">Selesai</span>
                        ) : (
                          <span className="text-[#F59E0B] font-semibold">Pending H+14</span>
                        )}
                      </td>
                      <td className="p-2.5">
                        {c.daysRemaining <= 60 && role !== 'KARYAWAN' && (
                          <button
                            onClick={() => onRenewCert(c.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#0A2540] text-white text-[11px] font-semibold hover:bg-[#0284C7]"
                          >
                            Perpanjang (+2 Thn)
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4 Pilar & Kirkpatrick */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">3-Level TNA & 4 Pilar Kurikulum Blended Learning</div>
            {[
              ['1. Logistik & SCM', 'Integrated Supply Chain, WMS & Stock Opname (OJT & E-Learning)'],
              ['2. Maritim & Armada', 'Keagenan Kapal (B/L), Inaportnet & Inspeksi IICL (Off-the-Job)'],
              ['3. Teknologi Digital', 'TMS GPS, Cybersecurity & Integrasi HRIS (Blended Learning)'],
              ['4. Keselamatan Kerja (K3)', 'K3 Maritim, SIO Forklift & IMDG Code (Simulasi & Sertifikasi)'],
            ].map(([pilar, desc]) => (
              <div key={pilar} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-[#0284C7]">{pilar}</div>
                <div className="text-slate-600 mt-0.5">{desc}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">Form Evaluasi Efektivitas Pelatihan (Model Kirkpatrick 1–4)</div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="font-semibold block mb-1">L1 Reaksi (% ≥80)</label>
                <input type="number" value={kirkL1} onChange={(e) => setKirkL1(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
              <div>
                <label className="font-semibold block mb-1">L2 Pre-Test</label>
                <input type="number" value={kirkPre} onChange={(e) => setKirkPre(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
              <div>
                <label className="font-semibold block mb-1">L2 Post-Test</label>
                <input type="number" value={kirkPost} onChange={(e) => setKirkPost(Number(e.target.value))} className="w-full border rounded-lg p-2" />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-teal-50 text-[#0D9488] font-semibold">
              Peningkatan Pembelajaran (L2): +{learningGain}% (Target Minimal ≥ +20%)
            </div>
            <div>
              <label className="font-semibold block mb-1">L3 Perilaku (Observasi 30–90 Hari)</label>
              <input value={kirkBehavior} onChange={(e) => setKirkBehavior(e.target.value)} className="w-full border rounded-lg p-2" />
            </div>
            <div>
              <label className="font-semibold block mb-1">L4 Dampak Bisnis / Training ROI</label>
              <input value={kirkRoi} onChange={(e) => setKirkRoi(e.target.value)} className="w-full border rounded-lg p-2" />
            </div>
            <button
              onClick={() => onLogAction('LMS & Evaluasi', 'SUBMIT_KIRKPATRICK', `Evaluasi Kirkpatrick L1=${kirkL1}%, L2=+${learningGain}%, ROI: ${kirkRoi}`)}
              className="w-full bg-[#0A2540] text-white font-semibold py-2 rounded-lg"
            >
              Simpan Evaluasi Kirkpatrick ke HRIS
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL H: MANAJEMEN KARIER, e-CAREER & PERENCANAAN SUKSESI
  // ============================================================================
  if (activeModule === 'H') {
    const getPerfBucket = (kpi: number) => (kpi >= 4.4 ? 3 : kpi >= 3.6 ? 2 : 1);
    const boxEmployees = employees.filter(
      (e) => getPerfBucket(e.kpiScore) === selectedBox.perf && e.potentialScore === selectedBox.pot
    );

    const boxNames: Record<string, string> = {
      '3-3': 'Star / Corporate Talent Pool (High Perf - High Pot)',
      '2-3': 'High Potential (Mod Perf - High Pot)',
      '1-3': 'Enigma / Coaching (Low Perf - High Pot)',
      '3-2': 'High Performer (High Perf - Mod Pot)',
      '2-2': 'Core Contributor (Mod Perf - Mod Pot)',
      '1-2': 'Inconsistent Performer',
      '3-1': 'Technical Specialist (High Perf - Low Pot)',
      '2-1': 'Solid Worker',
      '1-1': 'Underperformer / PIP',
    };

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Manajemen Karier, e-Career & Perencanaan Suksesi</h2>
          <p className="text-xs text-slate-500">9-Box Talent Matrix, Succession Readiness Index, Dual Career Track & Career Mobility (Bab VII)</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Interactive 9-Box Matrix */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-bold text-sm text-[#0A2540]">9-Box Performance–Potential Matrix (145 SDM)</div>
              <span className="text-xs bg-teal-50 text-[#0D9488] px-2.5 py-1 rounded-full font-semibold">Klik Kuadran untuk Filter Talent Pool</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[3, 2, 1].map((pot) =>
                [1, 2, 3].map((perf) => {
                  const cnt = employees.filter((e) => getPerfBucket(e.kpiScore) === perf && e.potentialScore === pot).length;
                  const isTop = pot === 3 && perf === 3;
                  const isSelected = selectedBox.perf === perf && selectedBox.pot === pot;
                  return (
                    <button
                      key={`${pot}-${perf}`}
                      onClick={() => setSelectedBox({ perf, pot })}
                      className={`p-3 rounded-xl border text-left transition ${
                        isSelected
                          ? 'ring-2 ring-[#0284C7] bg-sky-50 border-[#0284C7]'
                          : isTop
                          ? 'bg-teal-50/80 border-teal-300 hover:bg-teal-50'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold uppercase text-slate-500">Pot {pot} / Perf {perf}</span>
                        <span className="text-sm font-extrabold text-[#0A2540]">{cnt} SDM</span>
                      </div>
                      <div className="text-[11px] font-semibold text-[#0A2540] mt-1 line-clamp-2">
                        {boxNames[`${perf}-${pot}`]}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t pt-3">
              <div className="text-xs font-bold text-[#0A2540] mb-2">
                Anggota Kuadran Terpilih: {boxNames[`${selectedBox.perf}-${selectedBox.pot}`]} ({boxEmployees.length} SDM)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {boxEmployees.slice(0, 10).map((e) => (
                  <div key={e.id} className="p-2.5 rounded-lg border border-slate-200 text-xs flex justify-between items-center">
                    <div>
                      <div className="font-bold text-[#0A2540]">{e.name}</div>
                      <div className="text-[11px] text-slate-500">{e.position}</div>
                    </div>
                    <span className="font-mono font-bold text-[#0D9488]">KPI {e.kpiScore}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Succession Readiness Index & Mobility */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
              <div className="font-bold text-sm text-[#0A2540]">Succession Readiness Index (100% Coverage)</div>
              {[
                { keyPos: 'Manajer Operasional Logistik', succ: 'Budi Santoso (Asmen Ops)', ready: 'Ready Now (< 1 Thn)', badge: 'bg-teal-50 text-[#0D9488]' },
                { keyPos: 'Manajer Transportasi Laut', succ: 'Nadia Kusuma (Spv Armada)', ready: 'Ready in 1–2 Years', badge: 'bg-sky-50 text-[#0284C7]' },
                { keyPos: 'Manajer Teknologi Informasi', succ: 'Indra Wijaya (Spv Sistem)', ready: 'Ready in > 2 Years', badge: 'bg-amber-50 text-[#F59E0B]' },
              ].map((s, i) => (
                <div key={i} className="p-3 rounded-xl border border-slate-200 space-y-1">
                  <div className="font-bold text-[#0A2540]">{s.keyPos}</div>
                  <div className="text-slate-600">Suksesor: {s.succ}</div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${s.badge}`}>{s.ready}</span>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
              <div className="font-bold text-sm text-[#0A2540]">Pengajuan Career Mobility & Pjs.</div>
              <select value={mobilityTargetEmp} onChange={(e) => setMobilityTargetEmp(e.target.value)} className="w-full border rounded-lg p-2">
                {employees.slice(0, 15).map((e) => <option key={e.id} value={e.id}>{e.name} ({e.level})</option>)}
              </select>
              <select value={mobilityType} onChange={(e) => setMobilityType(e.target.value as typeof mobilityType)} className="w-full border rounded-lg p-2">
                <option value="Promosi">Promosi Jabatan (Vertical Promotion)</option>
                <option value="Rotasi">Rotasi Lintas Divisi (Multi-Skilling)</option>
                <option value="Mutasi">Mutasi Penempatan Cabang/Depo</option>
                <option value="Pjs. (3-6 Bulan)">Masa Penugasan Sementara (Pjs. 3–6 Bln)</option>
              </select>
              <button
                onClick={() => onLogAction('e-Career & Suksesi', 'CAREER_MOBILITY', `Usulan ${mobilityType} untuk ${mobilityTargetEmp} masuk Rapat Kalibrasi.`)}
                className="w-full bg-[#0A2540] text-white font-semibold py-2 rounded-lg"
              >
                Ajukan ke Rapat Kalibrasi Karier
              </button>
            </div>
          </div>
        </div>

        {/* Dual Career Track */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-bold text-sm text-[#0A2540]">Peta 7 Jenjang Karier & Dual Career Track (Bab VII.3)</div>
            <div className="flex bg-slate-100 rounded-lg p-1 text-xs">
              <button onClick={() => setCareerTrackView('MANAGEMENT')} className={`px-3 py-1 rounded-md font-semibold ${careerTrackView === 'MANAGEMENT' ? 'bg-[#0A2540] text-white' : ''}`}>
                Cross-Functional Management Track
              </button>
              <button onClick={() => setCareerTrackView('SPECIALIST')} className={`px-3 py-1 rounded-md font-semibold ${careerTrackView === 'SPECIALIST' ? 'bg-[#0284C7] text-white' : ''}`}>
                Technical Specialist Track
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {['Staf Junior', 'Staf', 'Staf Senior', 'Supervisor', 'Asisten Manajer', 'Manajer', 'Direktur'].map((lvl, idx) => (
              <React.Fragment key={lvl}>
                <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-[#0A2540]">{lvl}</div>
                {idx < 6 && <span className="text-[#0284C7] font-bold">→</span>}
              </React.Fragment>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-sky-50 text-xs text-[#0A2540]">
            {careerTrackView === 'MANAGEMENT'
              ? 'Cross-Functional Management Track: Penugasan silang antardivisi operasional (Darat, Laut, Container, Gudang) untuk mencetak Manajer Operasional Logistik & COO berwawasan door-to-door.'
              : 'Technical Specialist Track: Jalur ahli spesialis mendalam seperti Senior IICL Container Inspector, Ahli Keagenan Kapal & Kepabeanan, Supply Chain System Architect, serta Tax & Maritime Accounting Specialist.'}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL I: MANAJEMEN K3 (SMK3 / HSE) TERINTEGRASI SDM
  // ============================================================================
  if (activeModule === 'I') {
    const apdCompliance = Math.round((Object.values(apdChecklist).filter(Boolean).length / 4) * 100);

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Manajemen K3 (SMK3 / HSE) Terintegrasi SDM</h2>
          <p className="text-xs text-slate-500">Pelaporan Insiden, Near-Miss, HIRARC, Frequency/Severity Rate & Kepatuhan APD (Bab VIII)</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <div className="text-xs text-slate-500">Fatal Accident (YTD 2026)</div>
            <div className="text-2xl font-bold text-[#0D9488] mt-1">0 Kasus</div>
            <div className="text-[11px] text-slate-500">Target: Zero Fatal Accident</div>
          </div>
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <div className="text-xs text-slate-500">Frequency Rate (FR)</div>
            <div className="text-2xl font-bold text-[#0A2540] mt-1">0.42</div>
            <div className="text-[11px] text-slate-500">Per 1.000.000 jam kerja</div>
          </div>
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <div className="text-xs text-slate-500">Severity Rate (SR)</div>
            <div className="text-2xl font-bold text-[#0284C7] mt-1">1.15</div>
            <div className="text-[11px] text-slate-500">Hari kerja hilang terkendali</div>
          </div>
          <div className="bg-white rounded-xl border p-4 shadow-sm">
            <div className="text-xs text-slate-500">Skor Kepatuhan APD → KPI (10%)</div>
            <div className="text-2xl font-bold text-[#F59E0B] mt-1">{apdCompliance}%</div>
            <div className="text-[11px] text-slate-500">Terhubung ke Penilaian Kinerja</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">Pelaporan Cepat Near-Miss / Unsafe Action / HIRARC</div>
            <div className="grid grid-cols-2 gap-3">
              <select value={newIncLoc} onChange={(e) => setNewIncLoc(e.target.value)} className="border rounded-lg p-2">
                <option>Pelabuhan Tanjung Perak</option>
                <option>Laut / Kapal Angkut</option>
                <option>Depo Kontainer Gresik</option>
                <option>Gudang Kalianak</option>
                <option>Jalan Raya (Armada Truk)</option>
                <option>Kantor Pusat</option>
              </select>
              <select value={newIncType} onChange={(e) => setNewIncType(e.target.value)} className="border rounded-lg p-2">
                <option>Near-Miss (Nyaris Celaka)</option>
                <option>Unsafe Condition</option>
                <option>Unsafe Action</option>
              </select>
            </div>
            <textarea
              rows={3}
              value={newIncDesc}
              onChange={(e) => setNewIncDesc(e.target.value)}
              placeholder="Deskripsikan temuan bahaya / pengendalian HIRARC..."
              className="w-full border rounded-lg p-2.5"
            />
            <button
              onClick={() => {
                if (!newIncDesc.trim()) return;
                setIncidents((prev) => [{ id: `HSE-2026-${prev.length + 16}`, loc: newIncLoc, type: newIncType, desc: newIncDesc, status: 'Investigasi P2K3' }, ...prev]);
                onLogAction('SMK3 / HSE', 'REPORT_HAZARD', `Laporan ${newIncType} di ${newIncLoc}: ${newIncDesc}`);
                setNewIncDesc('');
              }}
              className="w-full bg-[#F59E0B] text-white font-bold py-2.5 rounded-lg hover:opacity-90"
            >
              Kirim Laporan ke P2K3 & Unit HSE
            </button>

            <div className="border-t pt-3 space-y-2">
              <div className="font-bold text-[#0A2540]">Checklist APD & Permit-to-Work (Pengaruh Skor 10% K3)</div>
              {[
                ['helmet', 'Safety Helmet (Helm Keselamatan)'],
                ['shoes', 'Safety Shoes (Sepatu Pelindung)'],
                ['vest', 'High-Visibility Safety Vest'],
                ['lifeJacket', 'Life Jacket (Area Perairan & Pelabuhan)'],
              ].map(([k, label]) => (
                <label key={k} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={apdChecklist[k as keyof typeof apdChecklist]}
                    onChange={(e) => setApdChecklist((p) => ({ ...p, [k]: e.target.checked }))}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
            <div className="font-bold text-sm text-[#0A2540]">Log Temuan & Investigasi Root Cause P2K3</div>
            {incidents.map((inc) => (
              <div key={inc.id} className="p-3.5 border border-slate-200 rounded-xl space-y-1">
                <div className="flex justify-between">
                  <span className="font-mono font-bold text-[#0284C7]">{inc.id} • {inc.loc}</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-[#F59E0B] font-bold">{inc.type}</span>
                </div>
                <p className="text-slate-700">{inc.desc}</p>
                <div className="text-[11px] font-semibold text-[#0D9488]">Status: {inc.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // MODUL J: TATA KELOLA KEAMANAN DATA & GCG COMPLIANCE CENTER
  // ============================================================================
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0A2540]">Tata Kelola Keamanan Data & GCG Compliance Center</h2>
          <p className="text-xs text-slate-500">Audit Trail Otomatis, Kepatuhan UU Perlindungan Data Pribadi & 5 Prinsip GCG (Bab X.3 & X.5)</p>
        </div>
        <button
          onClick={onToggleMask}
          className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl bg-[#0A2540] text-white"
        >
          {maskSensitive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {maskSensitive ? 'Buka Masking Data Sensitif (UU PDP)' : 'Aktifkan Masking Data (UU PDP)'}
        </button>
      </div>

      {/* 5 Prinsip GCG */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { p: 'Transparency', desc: 'Akses slip gaji, jadwal shift & KPI secara terbuka sesuai peran.' },
          { p: 'Accountability', desc: 'Audit trail otomatis mencatat seluruh perubahan data SDM & payroll.' },
          { p: 'Responsibility', desc: 'Kepatuhan penuh UU Cipta Kerja, Pelayaran, PP Pengupahan & UU PDP.' },
          { p: 'Independency', desc: 'Pemisahan hak akses RBAC & approval berjenjang bebas intervensi.' },
          { p: 'Fairness', desc: 'Meritokrasi rekrutmen, kalibrasi kinerja & peluang e-Career setara.' },
        ].map((g) => (
          <div key={g.p} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0D9488]">
              <CheckCircle2 className="w-4 h-4" /> {g.p}
            </div>
            <p className="text-[11px] text-slate-600 mt-1.5">{g.desc}</p>
          </div>
        ))}
      </div>

      {/* Live Audit Trail */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="font-bold text-sm text-[#0A2540]">Live System Audit Trail (Real-Time Activity Log)</div>
          <span className="text-xs font-semibold text-[#0284C7]">{auditLogs.length} Aktivitas Tercatat</span>
        </div>
        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 sticky top-0">
              <tr>
                <th className="p-2.5">Log ID & Waktu</th>
                <th className="p-2.5">Peran (RBAC)</th>
                <th className="p-2.5">Modul & Aksi</th>
                <th className="p-2.5">Detail Aktivitas</th>
                <th className="p-2.5">Status UU PDP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((l) => (
                <tr key={l.id}>
                  <td className="p-2.5 font-mono text-[11px]">
                    <div className="font-bold text-[#0A2540]">{l.id}</div>
                    <div className="text-slate-500">{l.timestamp}</div>
                  </td>
                  <td className="p-2.5 font-semibold text-[#0284C7]">{l.actorRole}</td>
                  <td className="p-2.5">
                    <div className="font-bold">{l.module}</div>
                    <div className="font-mono text-[10px] text-slate-500">{l.action}</div>
                  </td>
                  <td className="p-2.5 text-slate-700">{l.detail}</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-[#0D9488] text-[10px] font-bold">{l.pdpCompliance}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};