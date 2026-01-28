import { useEffect } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <>
            <Head title="Daftar Jamaah Baru - Nurul Ilmi" />

            <div className="min-h-screen flex w-full bg-sand">
                
                {/* --- BAGIAN KIRI: FORM DAFTAR --- */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 relative order-2 lg:order-1">
                    
                    {/* Tombol Kembali (Pojok Kanan Atas di HP, Kiri di Desktop) */}
                    <Link href="/" className="absolute top-8 left-8 text-sm font-bold text-masjid-500 hover:text-masjid-700 flex items-center gap-2 transition">
                        <span>←</span> Kembali ke Beranda
                    </Link>

                    <div className="w-full max-w-md space-y-8 mt-10 lg:mt-0">
                        {/* Header Form */}
                        <div className="text-center lg:text-left">
                            <div className="flex justify-center lg:justify-start items-center gap-2 mb-2">
                                <div className="w-10 h-10 bg-masjid-500 rounded-full flex items-center justify-center text-white text-sm shadow-lg shadow-masjid-500/50">
                                    ☪
                                </div>
                                <span className="font-bold text-2xl text-masjid-900">Nurul Ilmi</span>
                            </div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mt-6">Ahlan Wa Sahlan</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                Mari bergabung menjadi bagian dari keluarga besar kami.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-5">
                            {/* Nama Lengkap */}
                            <div>
                                <InputLabel htmlFor="name" value="Nama Lengkap" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="name"
                                    name="name"
                                    value={data.name}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="name"
                                    isFocused={true}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Fulan bin Fulan"
                                    required
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Email */}
                            <div>
                                <InputLabel htmlFor="email" value="Email" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="email@contoh.com"
                                    required
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            {/* Password */}
                            <div>
                                <InputLabel htmlFor="password" value="Kata Sandi" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="new-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Minimal 8 karakter"
                                    required
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            {/* Konfirmasi Password */}
                            <div>
                                <InputLabel htmlFor="password_confirmation" value="Ulangi Kata Sandi" className="text-masjid-800 font-bold" />
                                <TextInput
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    className="mt-1 block w-full border-gray-300 focus:border-masjid-500 focus:ring-masjid-500 rounded-xl shadow-sm py-3"
                                    autoComplete="new-password"
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    placeholder="Masukan ulang sandi"
                                    required
                                />
                                <InputError message={errors.password_confirmation} className="mt-2" />
                            </div>

                            {/* Tombol Daftar */}
                            <div className="pt-2">
                                <PrimaryButton 
                                    className="w-full flex justify-center py-4 bg-masjid-800 hover:bg-masjid-900 active:bg-masjid-900 focus:ring-masjid-500 rounded-xl text-base font-bold shadow-lg shadow-masjid-800/30 transition-all duration-300 transform hover:-translate-y-1" 
                                    disabled={processing}
                                >
                                    {processing ? 'Mendaftarkan...' : 'Daftar Sekarang'}
                                </PrimaryButton>
                            </div>

                            {/* Link ke Login */}
                            <p className="text-center text-sm text-gray-600 mt-6">
                                Sudah punya akun?{' '}
                                <Link href={route('login')} className="font-bold text-masjid-600 hover:text-masjid-800 hover:underline">
                                    Masuk di sini
                                </Link>
                            </p>
                        </form>
                    </div>

                    <div className="absolute bottom-6 text-xs text-gray-400">
                        &copy; 2026 Majelis Nurul Ilmi. Privasi Terjaga.
                    </div>
                </div>

                {/* --- BAGIAN KANAN: GAMBAR & QUOTE (Hidden di HP) --- */}
                <div className="hidden lg:flex w-1/2 bg-masjid-900 relative items-center justify-center overflow-hidden order-1 lg:order-2">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img 
                            src="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=1000&auto=format&fit=crop" 
                            alt="Quran Reading" 
                            className="w-full h-full object-cover opacity-40 transform scale-105"
                        />
                         <div className="absolute inset-0 bg-gradient-to-br from-masjid-900 via-masjid-900/40 to-transparent"></div>
                    </div>

                    {/* Konten Text */}
                    <div className="relative z-10 p-12 text-white max-w-lg text-right">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 ml-auto">
                            <span className="text-3xl">🤝</span>
                        </div>
                        <h2 className="text-4xl font-bold font-serif mb-6 leading-tight">
                            "Sebaik-baik manusia adalah yang paling bermanfaat bagi orang lain."
                        </h2>
                        <p className="text-masjid-200 text-lg leading-relaxed italic">
                            — HR. Ahmad
                        </p>
                        <div className="mt-8 h-1 w-24 bg-masjid-500 ml-auto rounded-full"></div>
                    </div>

                    {/* Hiasan Blob Animasi */}
                    <div className="absolute top-24 right-24 w-72 h-72 bg-yellow-500 rounded-full mix-blend-overlay filter blur-3xl opacity-10 animate-blob"></div>
                </div>

            </div>
        </>
    );
}