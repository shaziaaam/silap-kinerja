import React, { useState, useEffect } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Lock,
    KeyRound,
    ShieldAlert,
    ArrowLeft,
    Loader2
} from 'lucide-react';

const BG_IMAGES = ['/images/login/1.png', '/images/login/2.png', '/images/login/3.png'];

export default function ForceChangePassword() {
    const { data, setData, post, processing, errors } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const [bgIndex, setBgIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % BG_IMAGES.length);
        }, 10000);
        return () => clearInterval(timer);
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.force_update'));
    };

    return (
        <div className="min-h-[100dvh] w-full bg-[#EAF6FF] flex flex-col justify-between relative overflow-hidden overflow-y-auto select-none selection:bg-[#168BC5] selection:text-white p-3.5 sm:p-5 lg:p-6">
            <Head title="Wajib Ganti Password Pertama Kali - Sasaran Kinerja Pegawai BMKG" />

            {/* Background Aurora Mesh Gradient Biru Muda + Foto Stasiun Opacity Rendah */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#DBEAFE]" />
                {BG_IMAGES.map((src, i) => (
                    <img
                        key={src}
                        src={src}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply transition-opacity duration-1000 ease-in-out"
                        style={{ opacity: i === bgIndex ? 0.14 : 0 }}
                    />
                ))}
                <motion.div
                    animate={{ x: [0, 36, -18, 0], y: [0, 24, -12, 0], scale: [1, 1.08, 0.96, 1] }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-36 -left-24 w-[32rem] h-[32rem] rounded-full bg-[#38BDF8]/35 blur-[100px]"
                />
                <motion.div
                    animate={{ x: [0, -32, 20, 0], y: [0, -24, 18, 0], scale: [1, 0.94, 1.08, 1] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-1/4 -right-28 w-[28rem] h-[28rem] rounded-full bg-[#60A5FA]/30 blur-[100px]"
                />
                <motion.div
                    animate={{ x: [0, 28, -24, 0], y: [0, -20, 16, 0] }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-36 left-1/4 w-[34rem] h-[34rem] rounded-full bg-[#7DD3FC]/40 blur-[110px]"
                />
                {/* Subtle Dot Grid */}
                <div
                    className="absolute inset-0 opacity-[0.2]"
                    style={{
                        backgroundImage: 'radial-gradient(#0284C7 0.75px, transparent 0.75px)',
                        backgroundSize: '24px 24px',
                    }}
                />
            </div>

            {/* Main Center Content: Single Card */}
            <main className="relative z-10 flex-1 flex items-center justify-center px-2 py-3 sm:py-4">
                <div className="w-full max-w-[390px] sm:max-w-[405px] bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-[0_20px_60px_-15px_rgba(10,27,47,0.35)] border border-white/70 ring-1 ring-black/5">
                    {/* Header */}
                    <div className="text-center mb-4">
                        <img
                            src="/images/brand/logo.png"
                            alt="Logo BMKG"
                            className="h-12 sm:h-14 w-auto mx-auto object-contain mb-2.5"
                        />
                        <h1 className="text-[20px] sm:text-[22px] font-black text-[#102B4E] tracking-tight leading-tight">
                            Ganti Kata Sandi
                        </h1>
                    </div>

                    {/* Notice */}
                    <div className="flex items-start gap-2 mb-4 p-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-left">
                        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-[11px] text-amber-900 leading-snug font-medium">
                            Demi keamanan, Anda wajib mengganti kata sandi bawaan sebelum mengakses sistem.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-3 sm:space-y-3.5">
                        <div>
                            <label className="block text-xs font-bold text-[#102B4E] mb-1">
                                Kata Sandi Saat Ini (Lama)
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#168BC5] transition-colors">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <input
                                    type="password"
                                    value={data.current_password}
                                    onChange={(e) => setData('current_password', e.target.value)}
                                    className={`w-full h-10 sm:h-10.5 pl-9 pr-3 rounded-xl bg-slate-50/80 text-xs sm:text-sm text-[#102B4E] placeholder:text-slate-400 border transition-all duration-200 outline-none font-medium ${
                                        errors.current_password
                                            ? 'border-rose-400 bg-rose-50/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-200'
                                            : 'border-[#D3E6F4] hover:border-[#168BC5]/50 focus:bg-white focus:border-[#168BC5] focus:ring-2 focus:ring-[#168BC5]/20'
                                    }`}
                                    placeholder="Kata sandi lama"
                                    required
                                />
                            </div>
                            {errors.current_password && (
                                <p className="text-rose-600 text-[11px] mt-1 font-semibold">• {errors.current_password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#102B4E] mb-1">
                                Kata Sandi Baru
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#168BC5] transition-colors">
                                    <KeyRound className="w-4 h-4" />
                                </div>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className={`w-full h-10 sm:h-10.5 pl-9 pr-3 rounded-xl bg-slate-50/80 text-xs sm:text-sm text-[#102B4E] placeholder:text-slate-400 border transition-all duration-200 outline-none font-medium ${
                                        errors.password
                                            ? 'border-rose-400 bg-rose-50/50 focus:border-rose-500 focus:ring-2 focus:ring-rose-200'
                                            : 'border-[#D3E6F4] hover:border-[#168BC5]/50 focus:bg-white focus:border-[#168BC5] focus:ring-2 focus:ring-[#168BC5]/20'
                                    }`}
                                    placeholder="Minimal 6 karakter"
                                    required
                                />
                            </div>
                            {errors.password && (
                                <p className="text-rose-600 text-[11px] mt-1 font-semibold">• {errors.password}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#102B4E] mb-1">
                                Konfirmasi Kata Sandi Baru
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-[#168BC5] transition-colors">
                                    <KeyRound className="w-4 h-4" />
                                </div>
                                <input
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="w-full h-10 sm:h-10.5 pl-9 pr-3 rounded-xl bg-slate-50/80 text-xs sm:text-sm text-[#102B4E] placeholder:text-slate-400 border border-[#D3E6F4] hover:border-[#168BC5]/50 focus:bg-white focus:border-[#168BC5] focus:ring-2 focus:ring-[#168BC5]/20 transition-all duration-200 outline-none font-medium"
                                    placeholder="Ulangi kata sandi baru"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full h-10.5 sm:h-11 mt-1 inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#102B4E] via-[#0E5284] to-[#168BC5] hover:from-[#0B213D] hover:via-[#105F99] hover:to-[#1A9BE0] shadow-md shadow-[#102B4E]/20 hover:shadow-lg hover:shadow-[#168BC5]/25 active:scale-[0.99] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Menyimpan...</span>
                                </>
                            ) : (
                                <span>Simpan &amp; Lanjutkan</span>
                            )}
                        </button>

                        {/* Tombol Sekunder: Kembali ke Beranda */}
                        <Link
                            href="/"
                            className="group w-full h-10 inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-xs text-[#4B5F7A] hover:text-[#102B4E] bg-slate-50/70 hover:bg-[#EAF6FF]/60 border border-[#D3E6F4] hover:border-[#168BC5]/40 transition-all duration-200 active:scale-[0.99]"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 text-[#168BC5] transition-transform duration-200 group-hover:-translate-x-0.5" />
                            <span>Kembali ke Beranda</span>
                        </Link>
                    </form>
                </div>
            </main>

            {/* Bottom Footer: Always in View at 100% Page */}
            <footer className="relative z-10 w-full text-center py-2 text-[11px] text-[#4B5F7A] font-medium shrink-0">
                © 2026 BMKG Stasiun Klimatologi Jawa Tengah. Hak Cipta Dilindungi.
            </footer>
        </div>
    );
}
