import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Masuk Jamaah - Nurul Ilmi" />

            <div className="min-h-screen flex w-full bg-sand">
                
                {/* --- BAGIAN KIRI: GAMBAR & QUOTE (Hidden di HP) --- */}
                <div className="hidden lg:flex w-1/2 bg-masjid-900 relative items-center justify-center overflow-hidden">
                    {/* Background Image dengan Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img 
                            src="https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000&auto=format&fit=crop" 
                            alt="Mosque" 
                            className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-masjid-900 via-masjid-900/40 to-transparent"></div>
                    </div>

                    {/* Konten Text di Atas Gambar */}
                    <div className="relative z-10 p-12 text-white max-w-lg">
                        <div className="w-16 h-16 bg-masjid-500/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-masjid-500/30">
                            <span className="text-3xl">🕌</span>
                        </div>
                        <h2 className="text-4xl font-bold font-serif mb-6 leading-tight">
                            "Adab itu lebih tinggi daripada Ilmu."
                        </h2>
                        <p className="text-masjid-200 text-lg leading-relaxed">
                            Selamat datang kembali, Saudaraku. Mari luruskan niat sebelum melangkah mencari ridho-Nya.
                        </p>
                    </div>

                    {/* Hiasan Blob Animasi */}
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-masjid-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-blob"></div>
                </div>

                {/* --- BAGIAN KANAN: FORM LOGIN --- */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 relative">
                    
                    {/* Tombol Kembali ke Home (Pojok Kiri Atas) */}
                    <Link href="/" className="absolute top-8 left-8 text-sm font-bold text-masjid-500 hover:text-masjid-700 flex items-center gap-2 transition">
                        <span>←</span> Kembali ke Beranda
                    </Link>

                    <div className="w-full max-w-md space-y-8">
                        {/* Header Form */}
                        <div className="text-center lg:text-left">
                            <div className="flex justify-center lg:justify-start items-center gap-2 mb-2">
                                <div className="w-10 h-10 bg-masjid-500 rounded-full flex items-center justify-center text-white text-sm shadow-lg shadow-masjid-500/50">
                                    ☪
                                </div>
                                <span className="font-bold text-2xl text-masjid-900">Nurul Ilmi</span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mt-6">Assalamualaikum</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                Silakan masuk menggunakan akun Anda yang terdaftar.
                            </p>
                        </div>

                        {status && <div className="mb-4 font-medium text-sm text-green-600 bg-green-50 p-3 rounded-lg border border-green-200">{status}</div>}

                        <form onSubmit={submit} className="space-y-6">
                            {/* Email Input */}
                            <div>
                                <InputLabel htmlFor="email" value="Email" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@email.com"
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            {/* Password Input */}
                            <div>
                                <InputLabel htmlFor="password" value="Kata Sandi" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="••••••••"
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center">
                                    <Checkbox 
                                        name="remember" 
                                        checked={data.remember} 
                                        onChange={(e) => setData('remember', e.target.checked)} 
                                        className="text-masjid-600 focus:ring-masjid-500 rounded border-gray-300"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">Ingat Saya</span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm text-masjid-600 hover:text-masjid-800 hover:underline font-medium"
                                    >
                                        Lupa kata sandi?
                                    </Link>
                                )}
                            </div>

                            {/* Tombol Login */}
                            <PrimaryButton 
                                className="w-full flex justify-center py-4 bg-masjid-800 hover:bg-masjid-900 active:bg-masjid-900 focus:ring-masjid-500 rounded-xl text-base font-bold shadow-lg shadow-masjid-800/30 transition-all duration-300 transform hover:-translate-y-1" 
                                disabled={processing}
                            >
                                {processing ? 'Memproses...' : 'Masuk Sekarang'}
                            </PrimaryButton>

                            {/* Belum punya akun? */}
                            <p className="text-center text-sm text-gray-600 mt-8">
                                Belum menjadi jamaah?{' '}
                                <Link href={route('register')} className="font-bold text-masjid-600 hover:text-masjid-800 hover:underline">
                                    Daftar di sini
                                </Link>
                            </p>
                        </form>
                    </div>
                    
                    {/* Copyright Kecil di Bawah */}
                    <div className="absolute bottom-6 text-xs text-gray-400">
                        &copy; 2026 Majelis Nurul Ilmi. Aman & Terpercaya.
                    </div>
                </div>
            </div>
        </>
    );
}