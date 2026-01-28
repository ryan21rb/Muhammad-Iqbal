import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Dashboard() {
    const user = usePage().props.auth.user;
    const [isOpen, setIsOpen] = useState(false);
    
    // State untuk Jadwal Sholat
    const [prayerTimes, setPrayerTimes] = useState([]);
    const [loadingPrayer, setLoadingPrayer] = useState(true);
    const [hijriDate, setHijriDate] = useState('');

    // Fetch Data Jadwal Sholat (API)
    useEffect(() => {
        const fetchPrayerTimes = async () => {
            try {
                // Koordinat Cimahi Utara: -6.8724, 107.5566
                const response = await fetch('https://api.aladhan.com/v1/timings?latitude=-6.8724&longitude=107.5566&method=20');
                const data = await response.json();
                
                const timings = data.data.timings;
                const hijri = data.data.date.hijri;

                setPrayerTimes([
                    { name: 'Subuh', time: timings.Fajr },
                    { name: 'Dzuhur', time: timings.Dhuhr },
                    { name: 'Ashar', time: timings.Asr },
                    { name: 'Maghrib', time: timings.Maghrib },
                    { name: 'Isya', time: timings.Isha },
                ]);

                setHijriDate(`${hijri.day} ${hijri.month.en} ${hijri.year}`);
                setLoadingPrayer(false);
            } catch (error) {
                console.error("Gagal mengambil jadwal sholat:", error);
                setLoadingPrayer(false);
            }
        };

        fetchPrayerTimes();
    }, []);

    // Data Dummy Materi Terbaru
    const recentMaterials = [
        { title: "Materi PDF: Adab Penuntut Ilmu", type: "PDF", size: "2.4 MB", date: "Hari ini" },
        { title: "Rekaman Kajian Subuh (Youtube)", type: "Video", size: "Link", date: "Kemarin" },
    ];

    return (
        <div className="min-h-screen bg-sand font-sans text-gray-700 selection:bg-masjid-500 selection:text-white">
            <Head title="Dashboard Jamaah" />

            {/* --- NAVBAR --- */}
            <nav className="fixed w-full z-50 bg-masjid-900 text-white border-b border-masjid-800 shadow-md">
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
                    <Link href="/dashboard" className="text-xl font-bold flex items-center gap-2">
                        <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs shadow-lg shadow-masjid-500/50">☪</div>
                        Nurul Ilmi
                    </Link>

                    {/* Menu Desktop */}
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <span className="text-masjid-200">Ahlan, <span className="text-white font-bold">{user.name}</span></span>
                        <div className="h-6 w-px bg-masjid-700"></div>
                        <Link href="/" className="hover:text-masjid-300 transition">Beranda Utama</Link>
                        <Link href={route('logout')} method="post" as="button" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition shadow-lg shadow-red-600/20">Keluar</Link>
                    </div>

                    {/* Menu HP */}
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
                </div>

                {/* Dropdown HP */}
                {isOpen && (
                     <div className="md:hidden bg-masjid-800 border-t border-masjid-700 px-4 py-4 space-y-2 animate-fade-in-down">
                        <div className="px-3 py-2 text-masjid-300 border-b border-masjid-700 mb-2 pb-2">Halo, {user.name}</div>
                        <Link href="/" className="block px-3 py-2 hover:bg-masjid-700 rounded-md">Beranda Utama</Link>
                        <Link href={route('logout')} method="post" as="button" className="block w-full text-left px-3 py-2 text-red-400 hover:bg-masjid-700 rounded-md font-bold">Keluar Akun</Link>
                    </div>
                )}
            </nav>

            {/* --- CONTENT UTAMA --- */}
            <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-8">
                
                {/* 1. HERO BANNER */}
                <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="relative z-10 max-w-lg">
                        <h1 className="text-2xl md:text-4xl font-extrabold text-masjid-900 mb-2">
                            Assalamualaikum, {user.name}!
                        </h1>
                        <p className="text-gray-500 text-sm md:text-base">
                            Jangan lupa perbaharui niat hari ini. 
                            <span className="block mt-1 italic text-masjid-600">"Sebaik-baik kalian adalah yang mempelajari Al-Qur'an dan mengajarkannya."</span>
                        </p>
                    </div>
                    {/* Widget Tanggal Hijriyah */}
                    <div className="relative z-10 bg-masjid-50 px-6 py-3 rounded-2xl border border-masjid-100 text-center min-w-[200px]">
                        <p className="text-xs text-masjid-500 font-bold uppercase tracking-wider">Tanggal Hijriyah</p>
                        <p className="text-xl font-bold text-masjid-900">
                            {loadingPrayer ? 'Memuat...' : hijriDate}
                        </p>
                    </div>

                    <div className="absolute top-0 right-0 w-64 h-64 bg-masjid-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
                </div>

                {/* 2. MENU CEPAT (DENGAN LOGIKA ADMIN) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {/* Menu 1 */}
                    <Link href="/jadwal" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">📅</div>
                        <h3 className="text-sm md:text-lg font-bold text-gray-800">Jadwal Kajian</h3>
                        <p className="text-xs text-gray-400 mt-1">Klik untuk akses</p>
                    </Link>

                    {/* Menu 2 */}
                    <Link href="/donasi" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">💰</div>
                        <h3 className="text-sm md:text-lg font-bold text-gray-800">Infaq Saya</h3>
                        <p className="text-xs text-gray-400 mt-1">Klik untuk akses</p>
                    </Link>

                    {/* Menu 3: LOGIKA ADMIN DI SINI */}
                    {user.email === 'admin@nurulilmi.id' ? (
                        <Link href="/admin" className="bg-red-50 p-6 rounded-2xl border border-red-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">⚙️</div>
                            <h3 className="text-sm md:text-lg font-bold text-red-800">Kelola Admin</h3>
                            <p className="text-xs text-red-400 mt-1">Khusus Pengurus</p>
                        </Link>
                    ) : (
                        <Link href="#" className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group">
                            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">💬</div>
                            <h3 className="text-sm md:text-lg font-bold text-gray-800">Tanya Ustadz</h3>
                            <p className="text-xs text-gray-400 mt-1">Konsultasi Syariah</p>
                        </Link>
                    )}

                    {/* Menu 4 */}
                    <Link href={route('profile.edit')} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group">
                        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition">⚙️</div>
                        <h3 className="text-sm md:text-lg font-bold text-gray-800">Edit Profil</h3>
                        <p className="text-xs text-gray-400 mt-1">Klik untuk akses</p>
                    </Link>
                </div>

                {/* 3. LAYOUT SPLIT */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* KOLOM KIRI: JADWAL SHOLAT */}
                    <div className="space-y-8">
                        <div className="bg-masjid-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
                            <div className="flex justify-between items-center mb-6 relative z-10">
                                <h3 className="font-bold text-lg">Jadwal Sholat</h3>
                                <span className="text-xs bg-masjid-700 px-3 py-1 rounded-full border border-masjid-600">
                                    📍 Cimahi Utara
                                </span>
                            </div>
                            
                            <div className="space-y-3 relative z-10">
                                {loadingPrayer ? (
                                    <div className="text-center py-8 text-masjid-400 animate-pulse">
                                        Mengambil Data Kemenag...
                                    </div>
                                ) : (
                                    prayerTimes.map((p, i) => (
                                        <div key={i} className="flex justify-between items-center border-b border-masjid-700 pb-2 last:border-0 hover:bg-masjid-800/50 px-2 rounded transition">
                                            <span className="text-masjid-200 text-sm">{p.name}</span>
                                            <span className="font-mono font-bold text-lg text-white">{p.time}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
                        </div>

                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-2xl">
                            <h3 className="font-bold text-yellow-800 flex items-center gap-2">
                                <span>📢</span> Info Penting
                            </h3>
                            <p className="text-sm text-yellow-700 mt-2 leading-relaxed">
                                Kajian Sabtu depan akan dimulai lebih awal (Pukul 15:30 WIB) dikarenakan ada acara santunan anak yatim. Harap hadir tepat waktu.
                            </p>
                        </div>
                    </div>

                    {/* KOLOM KANAN: MATERI TERBARU */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-6 md:p-8 h-full">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-xl text-masjid-900">Materi & Rekaman Terbaru</h3>
                                <button className="text-sm text-masjid-600 font-bold hover:underline">Lihat Semua</button>
                            </div>

                            <div className="space-y-4">
                                {recentMaterials.map((mat, idx) => (
                                    <div key={idx} className="flex items-center gap-4 p-4 rounded-xl hover:bg-masjid-50 transition border border-gray-50 group cursor-pointer">
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md ${
                                            mat.type === 'PDF' ? 'bg-red-500' : mat.type === 'Video' ? 'bg-red-600' : 'bg-blue-500'
                                        }`}>
                                            {mat.type}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-800 group-hover:text-masjid-600 transition line-clamp-1">{mat.title}</h4>
                                            <p className="text-xs text-gray-400 mt-1">{mat.size} • Diupload {mat.date}</p>
                                        </div>
                                        <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-masjid-500 group-hover:text-white transition">
                                            ⬇
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 bg-gradient-to-r from-masjid-500 to-masjid-700 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
                                <div>
                                    <p className="font-bold text-lg">Ladang Amal Jariyah</p>
                                    <p className="text-xs text-masjid-100 opacity-90">Bantu operasional masjid dengan infaq terbaik Anda.</p>
                                </div>
                                <Link href="/donasi" className="px-6 py-2 bg-white text-masjid-700 font-bold rounded-full text-sm hover:bg-gray-100 transition shadow-lg">
                                    Salurkan Infaq
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

                {/* FOOTER */}
                <div className="text-center text-xs text-gray-400 mt-12 pb-4">
                    &copy; 2026 Majelis Nurul Ilmi. Dibuat dengan ❤️ untuk Umat.
                </div>

            </div>
        </div>
    );
}