import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
    LayoutDashboard, FileSpreadsheet, FilePlus, UserCheck,
    Wrench, Users, LogOut, FileText,
    Menu, X, User, ChevronRight, CheckCircle, AlertCircle
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

function NavItem({ href, icon: Icon, label, active, onClick, itemRef, isPending }) {
    return (
        <div
            ref={itemRef}
            className="relative z-10"
        >
            <Link
                href={href}
                onClick={onClick}
                className={`group relative flex items-center gap-2.5 px-3 py-2.5 sm:py-2 text-xs rounded-xl transition-colors duration-200 active:scale-[0.98] ${
                    active
                        ? 'text-white font-bold'
                        : isPending
                        ? 'text-sky-700 bg-sky-50/70 font-semibold'
                        : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700 font-medium'
                }`}
            >
                <Icon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        active ? 'text-white' : isPending ? 'text-sky-600' : 'text-slate-400 group-hover:text-sky-600'
                    }`}
                />
                <span className="truncate">{label}</span>
                {isPending && !active && (
                    <span className="ml-auto shrink-0 w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                )}
                {active && !isPending && (
                    <motion.span
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="ml-auto shrink-0"
                    >
                        <ChevronRight className="w-3.5 h-3.5 text-white" />
                    </motion.span>
                )}
            </Link>
        </div>
    );
}

function SectionLabel({ label }) {
    return (
        <div className="px-3 pt-3.5 pb-1">
            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                {label}
            </span>
        </div>
    );
}

function isActiveRoute(routeName) {
    try { return route().current(routeName); } catch { return false; }
}

// Daftar menu per peran; `match` dipakai route().current untuk menandai menu aktif.
function menuItems(role) {
    const items = [
        { key: 'dashboard', href: route('dashboard'), icon: LayoutDashboard, label: 'Dashboard', match: 'dashboard' },
        { key: 'riwayat', href: route('observations.index'), icon: FileSpreadsheet, label: 'Riwayat Observasi', match: 'observations.index' },
    ];
    if (role === 'pengamat') {
        items.push(
            { key: 'input', href: route('observations.create'), icon: FilePlus, label: 'Input Observasi', match: 'observations.create' },
            { key: 'skp', href: route('supervisor.skp.index'), icon: FileText, label: 'Laporan Triwulan', match: 'supervisor.skp.*' },
        );
    }
    if (role === 'penyelia' || role === 'admin') {
        items.push(
            { section: 'Penyelia' },
            { key: 'antrean', href: route('supervisor.queue'), icon: UserCheck, label: 'Antrean Validasi', match: 'supervisor.queue' },
            { key: 'skp', href: route('supervisor.skp.index'), icon: FileSpreadsheet, label: 'Laporan Triwulan', match: 'supervisor.skp.*' },
        );
    }
    items.push(
        { section: 'Pengaturan' },
        { key: 'profil', href: route('profile.edit'), icon: User, label: 'Profil Saya', match: 'profile.edit' },
    );
    if (role === 'admin') {
        items.push(
            { key: 'users', href: route('admin.users.index'), icon: Users, label: 'Kelola Pengguna', match: 'admin.users.index' },
            { key: 'alat', href: route('admin.instruments.index'), icon: Wrench, label: 'Kelola Alat', match: 'admin.instruments.*' },
        );
    }
    return items;
}

function useLiveTime() {
    const [liveTime, setLiveTime] = useState(() => {
        const now = new Date();
        return {
            wib: now.toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false }) + ' WIB',
            utc: now.toLocaleTimeString('en-US', { timeZone: 'UTC', hour12: false }) + ' UTC',
        };
    });

    useEffect(() => {
        const id = setInterval(() => {
            const now = new Date();
            setLiveTime({
                wib: now.toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false }) + ' WIB',
                utc: now.toLocaleTimeString('en-US', { timeZone: 'UTC', hour12: false }) + ' UTC',
            });
        }, 1000);
        return () => clearInterval(id);
    }, []);

    return liveTime;
}

function SidebarClock() {
    const liveTime = useLiveTime();
    return (
        <div className="px-3.5 py-2 bg-sky-50 border-b border-sky-100 text-sky-900 text-xs font-bold shrink-0 select-none">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-sky-800 tabular-nums">
                <span className="font-bold text-slate-900 tracking-tight">{liveTime.wib}</span>
                <span className="text-sky-300">|</span>
                <span className="text-slate-500 text-[10px] tracking-tight">{liveTime.utc}</span>
            </div>
        </div>
    );
}

function TopbarClock() {
    const liveTime = useLiveTime();
    return (
        <div className="text-[10px] sm:text-xs text-sky-900 font-mono font-bold bg-sky-50 px-2 py-1 rounded-lg border border-sky-100">
            {liveTime.wib}
        </div>
    );
}

function SidebarBody({ user, close }) {
    const { url } = usePage();
    const itemRefs = useRef({});
    const [pill, setPill] = useState(null);
    const [navigatingKey, setNavigatingKey] = useState(null);

    const items = useMemo(() => menuItems(user?.role), [user?.role]);
    const currentActiveKey = items.find((it) => it.match && isActiveRoute(it.match))?.key;
    const activeKey = navigatingKey || currentActiveKey;

    // Dengarkan navigasi Inertia untuk umpan balik instan (optimistic pill glide)
    useEffect(() => {
        const removeStart = router.on('start', (event) => {
            try {
                const targetUrl = new URL(event.detail.visit.url, window.location.origin);
                const targetPath = targetUrl.pathname;
                const exact = items.find((it) => {
                    if (!it.href) return false;
                    return new URL(it.href, window.location.origin).pathname === targetPath;
                });
                const found = exact || items.find((it) => {
                    if (!it.href) return false;
                    const itPath = new URL(it.href, window.location.origin).pathname;
                    return itPath !== '/' && targetPath.startsWith(`${itPath}/`);
                });
                if (found) {
                    setNavigatingKey(found.key);
                }
            } catch {
                // abaikan galat parse URL
            }
        });

        const removeFinish = router.on('finish', () => {
            setNavigatingKey(null);
        });

        return () => {
            removeStart();
            removeFinish();
        };
    }, [items]);

    // Ukur menu aktif agar pil meluncur halus ke posisi baru
    useLayoutEffect(() => {
        const measure = () => {
            const el = itemRefs.current[activeKey];
            if (el && el.offsetParent) {
                setPill({ top: el.offsetTop, height: el.offsetHeight });
            }
        };
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [activeKey, url]);

    return (
        <div className="flex flex-col h-full overflow-hidden bg-white border-r border-sky-100/80">
            {/* Brand Header */}
            <Link
                href="/"
                className="group flex items-center gap-2.5 px-3.5 py-3.5 border-b border-sky-100 shrink-0 transition-colors duration-200 hover:bg-sky-50/50"
            >
                <img
                    src="/images/brand/logo-hitam.webp"
                    alt="BMKG"
                    className="h-7 w-auto object-contain shrink-0 transition-transform duration-200 ease-out group-hover:scale-105"
                />
                <div className="min-w-0">
                    <div className="font-extrabold text-slate-900 text-sm leading-tight tracking-tight truncate">Sasaran Kinerja</div>
                    <div className="text-[10px] text-sky-600 font-semibold truncate">Staklim Jawa Tengah</div>
                </div>
                <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); close(); }}
                    className="ml-auto lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-sky-50 active:scale-90 transition-all duration-150"
                    aria-label="Tutup Menu"
                >
                    <X className="w-4 h-4" />
                </button>
            </Link>

            {/* Live Clock Bar */}
            <SidebarClock />

            {/* Navigation List with Hidden Scrollbar */}
            <nav className="relative flex-1 overflow-y-auto px-2.5 py-2.5 space-y-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {pill && (
                    <motion.div
                        aria-hidden="true"
                        initial={false}
                        animate={{ y: pill.top, height: pill.height, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 38, mass: 0.7 }}
                        className="absolute left-2.5 right-2.5 top-0 z-0 rounded-xl bg-sky-600 shadow-sm shadow-sky-600/30 pointer-events-none"
                    />
                )}

                {items.map((it) =>
                    it.section ? (
                        <SectionLabel key={`s-${it.section}`} label={it.section} />
                    ) : (
                        <NavItem
                            key={it.key}
                            href={it.href}
                            icon={it.icon}
                            label={it.label}
                            active={it.key === activeKey}
                            isPending={it.key === navigatingKey}
                            onClick={close}
                            itemRef={(el) => { itemRefs.current[it.key] = el; }}
                        />
                    )
                )}
            </nav>

            {/* Bottom User Profile & Logout */}
            <div className="shrink-0 border-t border-sky-100 p-2.5 bg-slate-50/50 space-y-2 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))]">
                {user && (
                    <div className="px-2.5 py-1.5">
                        <div className="flex items-center gap-2">
                            <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold text-slate-900 truncate leading-tight">{user.nama}</div>
                                <div className="text-[10px] text-sky-600 font-semibold capitalize truncate">{user.role} · {user.nip}</div>
                            </div>
                        </div>
                    </div>
                )}
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    onClick={close}
                    className="group w-full flex items-center gap-2.5 px-3 py-2 sm:py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:translate-x-0.5 active:scale-[0.98] transition-all duration-200"
                >
                    <LogOut className="w-4 h-4 shrink-0 text-rose-500 group-hover:scale-105 transition-transform duration-200" />
                    <span>Keluar</span>
                </Link>
            </div>
        </div>
    );
}

// Pesan hasil aksi dari server: flash.success / flash.message (hijau), flash.error / errors.message (merah).
function FlashToast() {
    const { flash, errors } = usePage().props;
    const sukses = flash?.success || flash?.message || null;
    const galat = flash?.error || errors?.message || null;
    const teks = galat || sukses;
    const nada = galat ? 'error' : 'ok';

    const [toast, setToast] = useState(teks ? { teks, nada } : null);

    useEffect(() => {
        if (teks) setToast({ teks, nada });
    }, [teks, nada]);

    useEffect(() => {
        if (!toast) return undefined;
        const id = setTimeout(() => setToast(null), 7000);
        return () => clearTimeout(id);
    }, [toast]);

    return (
        <div className="fixed top-4 left-4 sm:left-auto right-4 z-[60] w-[calc(100%-2rem)] sm:w-96 pointer-events-none">
            <AnimatePresence>
                {toast && (
                    <motion.div
                        key={toast.teks}
                        role={toast.nada === 'error' ? 'alert' : 'status'}
                        initial={{ opacity: 0, y: -16, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.97 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className={`pointer-events-auto flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-medium shadow-lg ${
                            toast.nada === 'error'
                                ? 'bg-rose-50 border-rose-200 text-rose-800 shadow-rose-200/50'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-800 shadow-emerald-200/50'
                        }`}
                    >
                        {toast.nada === 'error'
                            ? <AlertCircle className="w-4 h-4 shrink-0 mt-px text-rose-600" />
                            : <CheckCircle className="w-4 h-4 shrink-0 mt-px text-emerald-600" />}
                        <span className="flex-1 leading-snug">{toast.teks}</span>
                        <button
                            type="button"
                            onClick={() => setToast(null)}
                            className="shrink-0 -mr-1 p-0.5 rounded text-current opacity-60 hover:opacity-100 transition"
                            aria-label="Tutup pesan"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function Sidebar({ children, toast = true }) {
    const { props, component, url } = usePage();
    const user = props?.auth?.user;

    const [open, setOpen] = useState(false);

    const close = () => setOpen(false);

    // Halaman yang sudah menampilkan alert inline sendiri tidak perlu floating toast ganda
    const isInlineAlertPage = ['Profile/Edit', 'Supervisor/SkpReport', 'Supervisor/ValidationQueue'].includes(component);
    const shouldShowToast = toast && !isInlineAlertPage;

    // Bersihkan query string dari url untuk key transisi halaman
    const pageKey = (url || '').split('?')[0];

    return (
        <MotionConfig reducedMotion="user">
            <div className="flex h-screen h-dvh bg-slate-50 overflow-hidden">
                {shouldShowToast && <FlashToast />}

                {/* Desktop Sidebar (w-56) */}
                <aside className="hidden lg:flex flex-col w-56 shrink-0 h-full border-r border-sky-100 shadow-sm bg-white">
                    <SidebarBody user={user} close={close} />
                </aside>

                {/* Mobile Overlay */}
                <div
                    className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden transition-opacity duration-200 ease-out ${
                        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                    onClick={close}
                    aria-hidden="true"
                />

                {/* Mobile Drawer */}
                <aside
                    className={`fixed inset-y-0 left-0 z-50 h-dvh w-72 max-w-[85vw] flex flex-col transform transition-transform duration-250 ease-out will-change-transform lg:hidden shadow-xl ${
                        open ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <SidebarBody user={user} close={close} />
                </aside>

                {/* Main Content Area */}
                <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                    {/* Mobile Topbar */}
                    <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-white border-b border-sky-100 shrink-0 shadow-xs">
                        <div className="flex items-center gap-2 min-w-0">
                            <button
                                onClick={() => setOpen(true)}
                                className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl text-slate-700 hover:bg-sky-50 active:scale-95 border border-sky-100 transition duration-150"
                                aria-label="Buka menu navigasi"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                            <img src="/images/brand/logo-hitam.webp" alt="BMKG" className="h-6 sm:h-7 w-auto object-contain shrink-0" />
                            <div className="min-w-0">
                                <span className="font-extrabold text-slate-900 text-xs sm:text-sm tracking-tight truncate block">Sasaran Kinerja</span>
                                <span className="text-[9px] text-sky-600 font-semibold truncate block sm:hidden">Staklim Jateng</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                            {user && (
                                <span className="hidden sm:inline-flex text-[11px] font-bold text-sky-700 capitalize">
                                    {user.role}
                                </span>
                            )}
                            <TopbarClock />
                        </div>
                    </header>

                    {/* Page Content View: animasi fade-in yang cepat dan mulus saat berganti menu */}
                    <main key={pageKey} className="flex-1 overflow-y-auto page-enter">
                        {children}
                    </main>
                </div>
            </div>
        </MotionConfig>
    );
}
