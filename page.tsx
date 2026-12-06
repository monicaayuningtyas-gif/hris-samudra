
'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard, Users, UserPlus, Clock, Wallet, Award,
  GraduationCap, GitBranch, HardHat, ShieldCheck, Ship, Menu, X,
  Globe, UserCog, Bell
} from 'lucide-react';
import {
  RoleType, DivisionName, Candidate, AuditLog, EMPLOYEES_145,
  INITIAL_CANDIDATES, INITIAL_CERTIFICATIONS, INITIAL_AUDIT_LOGS, ATS_STAGES
} from '@/data/slnData';
import { ModulesPart1 } from '@/components/ModulesPart1';
import { ModulesPart2 } from '@/components/ModulesPart2';

const NAV_ITEMS = [
  { id: 'A', label: 'Executive Analytics', icon: LayoutDashboard },
  { id: 'B', label: 'Core HR & Org Chart', icon: Users },
  { id: 'C', label: 'E-Recruitment (ATS 8)', icon: UserPlus },
  { id: 'D', label: 'Absensi & Shift Roster', icon: Clock },
  { id: 'E', label: 'Payroll & SBM Kemenkeu', icon: Wallet },
  { id: 'F', label: 'Penilaian Kinerja (KPI)', icon: Award },
  { id: 'G', label: 'LMS & Sertifikasi K3', icon: GraduationCap },
  { id: 'H', label: 'Karier, 9-Box & Suksesi', icon: GitBranch },
  { id: 'I', label: 'SMK3 / HSE Terintegrasi', icon: HardHat },
  { id: 'J', label: 'Keamanan Data & GCG', icon: ShieldCheck },
];

const ROLE_LABELS: Record<RoleType, string> = {
  DIREKSI: 'Direksi (CEO / COO / CFO-CHRO)',
  HR: 'Manajer / Staf HR',
  MANAJER_OPS: 'Manajer Divisi Operasional',
  KARYAWAN: 'Karyawan (Self-Service / ESS)',
};

export default function SamudraHrisPage() {
  const [activeModule, setActiveModule] = useState<string>('A');
  const [role, setRole] = useState<RoleType>('DIREKSI');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [maskSensitive, setMaskSensitive] = useState(false);
  const [showCareerModal, setShowCareerModal] = useState(false);

  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [certifications, setCertifications] = useState(INITIAL_CERTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  const addLog = (module: string, action: string, detail: string) => {
    const newLog: AuditLog = {
      id: `LOG-${1004 + auditLogs.length}`,
      timestamp: new Date().toLocaleString('id-ID'),
      actorRole: role,
      module,
      action,
      detail,
      pdpCompliance: 'Tercatat Sesuai UU PDP & GCG',
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const handleRoleChange = (newRole: RoleType) => {
    setRole(newRole);
    setMaskSensitive(newRole === 'KARYAWAN');
    addLog('RBAC Security', 'SWITCH_ROLE', `Simulasi perubahan hak akses ke peran ${ROLE_LABELS[newRole]}.`);
  };

  const handleMoveCandidate = (id: string, newStage: number) => {
    const cand = candidates.find((c) => c.id === id);
    setCandidates((prev) => prev.map((c) => (c.id === id ? { ...c, stage: newStage } : c)));
    if (cand) {
      addLog('E-Recruitment ATS', 'MOVE_STAGE', `Kandidat ${cand.name} (${cand.regCode}) dipindahkan ke ${ATS_STAGES[newStage]}.`);
    }
  };

  const handleAddFptk = (division: DivisionName, position: string, quarter: Candidate['quarter']) => {
    const newCand: Candidate = {
      id: `CAN-${candidates.length + 10}`,
      regCode: `SLN-2026-0${870 + candidates.length}`,
      name: `Pelamar Baru (${position})`,
      position,
      division,
      levelType: position.toLowerCase().includes('manajer') ? 'Manajer' : 'Staf',
      channel: 'Portal Karir Resmi',
      quarter,
      stage: 0,
      tiuScore: 0,
      tkbScore: 0,
      mcuStatus: 'Belum',
      notes: 'Dibuat otomatis dari pengajuan FPTK baru.',
    };
    setCandidates((prev) => [newCand, ...prev]);
    addLog('E-Recruitment FPTK', 'CREATE_FPTK', `Mengajukan FPTK baru untuk ${position} di divisi ${division} (${quarter}).`);
  };

  const handleRenewCert = (certId: string) => {
    const cert = certifications.find((c) => c.id === certId);
    setCertifications((prev) =>
      prev.map((c) => (c.id === certId ? { ...c, daysRemaining: 730, expiryDate: '2028-12-06', knowledgeSharingDone: true } : c))
    );
    if (cert) {
      addLog('LMS & Sertifikasi', 'RENEW_CERT', `Memperpanjang ${cert.certName} milik ${cert.empName} (+2 Tahun).`);
    }
  };

  const expiringCount = certifications.filter((c) => c.daysRemaining <= 60).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-800">
      {/* Dark Maritime Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-68 bg-[#0A2540] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#0D9488] flex items-center justify-center shadow">
              <Ship className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-extrabold text-sm tracking-wide">SAMUDRA-HRIS</div>
              <div className="text-[10px] text-sky-300">PT Samudra Logistik Nusantara</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/70">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveModule(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                  active ? 'bg-[#0284C7] text-white shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.id}. {item.label}</span>
                </span>
                {item.id === 'G' && expiringCount > 0 && (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-[#F59E0B] text-white">{expiringCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 text-[11px] text-sky-200 space-y-1">
          <div className="font-semibold text-white">Portal Terintegrasi:</div>
          <div>• hris.samudralogistik.co.id</div>
          <div>• careers.samudralogistik.co.id</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg border">
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0A2540]">hris.samudralogistik.co.id</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-50 text-[#0D9488] font-bold">2026 Enterprise v2.6</span>
              </div>
              <div className="text-[11px] text-slate-500 hidden sm:block">
                Integrated Maritime People & Operations Platform • 145 SDM Aktif (9 Divisi)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveModule('G')}
              className="relative p-2 rounded-lg border border-slate-200 hover:bg-slate-50"
              title="Peringatan Sertifikat K3/IICL"
            >
              <Bell className="w-4 h-4 text-[#F59E0B]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-white text-[10px] flex items-center justify-center font-bold">
                {expiringCount}
              </span>
            </button>

            <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5">
              <UserCog className="w-4 h-4 text-[#0284C7]" />
              <span className="text-[11px] font-semibold text-slate-500 hidden md:inline">RBAC Role:</span>
              <select
                value={role}
                onChange={(e) => handleRoleChange(e.target.value as RoleType)}
                className="bg-transparent text-xs font-bold text-[#0A2540] focus:outline-none cursor-pointer"
              >
                {Object.entries(ROLE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* Active Module Workspace */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1600px] w-full mx-auto">
          {['A', 'B', 'C', 'D', 'E'].includes(activeModule) ? (
            <ModulesPart1
              activeModule={activeModule}
              role={role}
              employees={EMPLOYEES_145}
              candidates={candidates}
              onMoveCandidate={handleMoveCandidate}
              onAddFptk={handleAddFptk}
              onLogAction={addLog}
              maskSensitive={maskSensitive}
              onOpenCareerPortal={() => setShowCareerModal(true)}
            />
          ) : (
            <ModulesPart2
              activeModule={activeModule}
              role={role}
              employees={EMPLOYEES_145}
              certifications={certifications}
              onRenewCert={handleRenewCert}
              auditLogs={auditLogs}
              onLogAction={addLog}
              maskSensitive={maskSensitive}
              onToggleMask={() => {
                setMaskSensitive((v) => !v);
                addLog('UU PDP Security', 'TOGGLE_MASKING', `Mengubah status masking data pribadi menjadi ${!maskSensitive}.`);
              }}
            />
          )}
        </main>
      </div>

      {/* Modal Preview Portal Karir Eksternal (careers.samudralogistik.co.id) */}
      {showCareerModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#0284C7]" />
                <div>
                  <h3 className="font-bold text-[#0A2540]">careers.samudralogistik.co.id</h3>
                  <p className="text-xs text-slate-500">Portal Karir Resmi & Campus Hiring PPNS • Bebas KKN & Meritokrasi</p>
                </div>
              </div>
              <button onClick={() => setShowCareerModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              {[
                { pos: 'Staff Container Management (IICL)', q: 'Prioritas Kuartal I', ch: 'Campus Hiring PPNS & Portal Karir', loc: 'Depo Kontainer Gresik' },
                { pos: 'Staff Transportasi Laut (Inaportnet/B/L)', q: 'Prioritas Kuartal I', ch: 'Portal Karir Resmi', loc: 'Pelabuhan Tanjung Perak' },
                { pos: 'Staff IT Cybersecurity & API Integration', q: 'Prioritas Kuartal II', ch: 'Job Portal / LinkedIn', loc: 'Kantor Pusat Surabaya' },
              ].map((job, idx) => (
                <div key={idx} className="p-4 border border-slate-200 rounded-xl flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-[#0A2540]">{job.pos}</div>
                    <div className="text-slate-600 mt-0.5">{job.loc} • {job.ch}</div>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded bg-sky-50 text-[#0284C7] font-semibold">{job.q}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleAddFptk('Operasional Logistik', job.pos, 'Kuartal I');
                      setShowCareerModal(false);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-[#0D9488] text-white font-semibold shrink-0"
                  >
                    Simulasi Lamar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}