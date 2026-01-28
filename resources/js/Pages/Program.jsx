import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Program() {
    const [isOpen, setIsOpen] = useState(false);

    const programs = [
        { title: "Kajian Rutin", desc: "Kajian kitab kuning dan tematik setiap ba'da Maghrib.", icon: "🕌", day: "Setiap Hari" },
        { title: "Tahsin & Tahfidz", desc: "Bimbingan bacaan Al-Qur'an dan setoran hafalan.", icon: "📖", day: "Senin & Kamis" },
        { title: "Jumat Berkah", desc: "Berbagi nasi bungkus untuk dhuafa dan yatim.", icon: "🍱", day: "Jumat Siang" },
        { title: "Subuh Keliling", desc: "Sholat subuh berjamaah di masjid-masjid sekitar.", icon: "👣", day: "Ahad Pagi" },
        { title: "Koperasi Umat", desc: "Pemberdayaan ekonomi jamaah berbasis syariah.", icon: "💰", day: "Setiap Hari" },
        { title: "Taman Pendidikan", desc: "TPA untuk anak-anak belajar agama sejak dini.", icon: "🎓", day: "Sore Hari" },
    ];

    return (
        <div className="min-h-screen bg-sand text-gray-700 font-sans selection:bg-masjid-500 selection:text-white">
            <Head title="Program Kami - Nurul Ilmi" />

            {/* NAVBAR */}
            <nav className="fixed w-full z-50 bg-sand/80 backdrop-blur-md border-b border-masjid-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
                    <Link href="/" className="text-xl font-bold text-masjid-800 flex items-center gap-2">
                        <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs">☪</div> Nurul Ilmi
                    </Link>
                    <div className="hidden md:flex space-x-8 text-sm font-medium text-masjid-800">
                        <Link href="/jadwal" className="hover:text-masjid-500 transition">Jadwal</Link>
                        <Link href="/program" className="text-masjid-500 font-bold">Program</Link>
                        <Link href="/galeri" className="hover:text-masjid-500 transition">Galeri</Link>
                        <Link href="/donasi" className="hover:text-masjid-500 transition">Donasi</Link>
                    </div>
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-masjid-800"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
                </div>
                {isOpen && (
                     <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full px-4 py-4 space-y-2">
                        <Link href="/jadwal" className="block px-3 py-2 hover:bg-masjid-50">Jadwal</Link>
                        <Link href="/program" className="block px-3 py-2 bg-masjid-50 text-masjid-500 font-bold">Program</Link>
                        <Link href="/galeri" className="block px-3 py-2 hover:bg-masjid-50">Galeri</Link>
                        <Link href="/donasi" className="block px-3 py-2 hover:bg-masjid-50">Donasi</Link>
                    </div>
                )}
            </nav>

            {/* CONTENT */}
            <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-masjid-900 mb-4">Program Keumatan</h1>
                    <p className="text-gray-500">Ikhtiar kami dalam membangun peradaban islam yang Rahmatan Lil 'Alamin.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programs.map((item, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl hover:-translate-y-2 transition duration-300 group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-14 h-14 bg-masjid-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-masjid-500 group-hover:text-white transition">{item.icon}</div>
                                <span className="bg-sand text-masjid-600 px-3 py-1 rounded-full text-xs font-bold border border-masjid-200">{item.day}</span>
                            </div>
                            <h3 className="text-xl font-bold text-masjid-900 mb-2">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            <footer className="bg-masjid-900 text-center py-8 text-masjid-200 text-sm">&copy; 2026 Majelis Nurul Ilmi.</footer>
        </div>
    );
}