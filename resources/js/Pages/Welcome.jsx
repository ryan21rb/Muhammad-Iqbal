import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Welcome() {
    // State buat menu HP (Buka/Tutup)
    const [isOpen, setIsOpen] = useState(false);

    // --- BAGIAN INI YANG DIUPDATE ---
    // Sekarang URL-nya sudah mengarah ke halaman masing-masing
    const navLinks = [
        { name: 'Jadwal', url: '/jadwal' },
        { name: 'Program', url: '/program' },
        { name: 'Galeri', url: '/galeri' },
        { name: 'Donasi', url: '/donasi' },
    ];

    return (
        <>
            <Head title="Majelis Ilmu Nurul Ilmi" />
            
            <div className="min-h-screen bg-sand text-gray-700 font-sans selection:bg-masjid-500 selection:text-white overflow-x-hidden scroll-smooth">

                {/* --- NAVBAR --- */}
                <nav className="fixed w-full z-50 bg-sand/80 backdrop-blur-md border-b border-masjid-100 transition-all">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="flex justify-between items-center h-20">
                            {/* Logo */}
                            <Link href="/" className="text-xl md:text-2xl font-bold text-masjid-800 flex items-center gap-2 group cursor-pointer">
                                <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs shadow-lg shadow-masjid-500/50 animate-spin-slow">
                                    ☪
                                </div>
                                <span className="group-hover:text-masjid-500 transition-colors duration-300">Nurul Ilmi</span>
                            </Link>

                            {/* Menu Desktop (Hidden di HP) */}
                            <div className="hidden md:flex space-x-8 text-sm font-medium text-masjid-800 items-center">
                                {navLinks.map((item) => (
                                    <Link key={item.name} href={item.url} className="hover:text-masjid-500 transition relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-masjid-500 after:transition-all hover:after:w-full">
                                        {item.name}
                                    </Link>
                                ))}
                                <Link href="/login" className="px-5 py-2 bg-masjid-800 text-white rounded-full hover:bg-masjid-900 transition shadow-lg shadow-masjid-500/30 hover:scale-105 active:scale-95 duration-300">
                                    Masuk Jamaah
                                </Link>
                            </div>

                            {/* Tombol Hamburger (Muncul cuma di HP) */}
                            <div className="md:hidden flex items-center">
                                <button onClick={() => setIsOpen(!isOpen)} className="text-masjid-800 focus:outline-none p-2">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        {isOpen ? (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                        ) : (
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Menu Dropdown HP (Animasi Slide) */}
                    <div className={`${isOpen ? 'block' : 'hidden'} md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full`}>
                        <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                            {navLinks.map((item) => (
                                <Link key={item.name} href={item.url} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-masjid-500 hover:bg-masjid-50 transition">
                                    {item.name}
                                </Link>
                            ))}
                            <Link href="/login" className="block w-full text-center mt-4 px-5 py-3 bg-masjid-800 text-white rounded-xl hover:bg-masjid-900 font-bold shadow-lg">
                                Masuk Jamaah
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* --- HERO SECTION --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-16 md:pb-24 flex flex-col md:flex-row items-center gap-12 relative z-10 overflow-hidden">
                    <div className="md:w-1/2 space-y-6 text-center md:text-left animate-fade-in-up">
                        <span className="inline-block px-4 py-1 bg-masjid-100 text-masjid-800 text-xs md:text-sm font-semibold rounded-full border border-masjid-500/20 shadow-sm">
                            Assalamualaikum, Saudaraku
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-masjid-900 leading-tight">
                            Temukan Ketenangan dalam <span className="text-masjid-500 inline-block hover:animate-pulse">Majelis Ilmu</span>.
                        </h1>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed px-2 md:px-0">
                            Mari bergabung bersama kami untuk memperdalam iman, mempererat ukhuwah, dan menebar manfaat untuk umat.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 pt-4 px-8 md:px-0">
                            <Link href="/jadwal" className="w-full md:w-auto px-8 py-3 bg-masjid-500 text-white rounded-xl font-semibold hover:bg-masjid-600 transition shadow-xl shadow-masjid-500/30 active:scale-95 text-center flex items-center justify-center">
                                Lihat Jadwal
                            </Link>
                            <button className="w-full md:w-auto px-8 py-3 bg-white text-masjid-800 border border-masjid-200 rounded-xl font-semibold hover:bg-masjid-50 transition active:scale-95">
                                Tanya Ustadz
                            </button>
                        </div>
                    </div>

                    <div className="md:w-1/2 relative mt-8 md:mt-0 w-full">
                        <div className="absolute top-0 right-0 w-48 md:w-72 h-48 md:h-72 bg-masjid-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                        <div className="absolute top-0 -left-4 w-48 md:w-72 h-48 md:h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                        
                        <div className="relative bg-white/40 backdrop-blur-sm border border-white/50 p-4 md:p-6 rounded-3xl shadow-2xl animate-float mx-4 md:mx-0">
                            <img src="https://images.unsplash.com/photo-1564121211835-e88c8522ca08?q=80&w=1000&auto=format&fit=crop" alt="Masjid Vibes" className="rounded-2xl w-full h-64 md:h-80 object-cover shadow-inner" />
                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:-left-6 md:translate-x-0 w-max bg-white p-3 md:p-4 rounded-xl shadow-xl flex items-center gap-4 cursor-default border border-gray-50">
                                <div className="bg-masjid-100 p-2 md:p-3 rounded-full text-masjid-600 animate-wiggle">📖</div>
                                <div>
                                    <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">Kajian Berikutnya</p>
                                    <p className="text-xs md:text-sm font-bold text-masjid-900">Tafsir Al-Mulk</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- QUOTE SECTION --- */}
                <div className="bg-masjid-900 text-white py-16 md:py-20 relative overflow-hidden">
                    <div className="absolute top-0 left-0 text-masjid-800 text-9xl opacity-20 font-serif leading-none select-none -translate-y-1/2">"</div>
                    <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
                        <p className="text-masjid-200 font-serif italic text-xl md:text-3xl leading-relaxed">
                            "Barangsiapa yang menempuh jalan untuk mencari ilmu, maka Allah akan mudahkan baginya jalan menuju surga."
                        </p>
                        <p className="mt-6 text-masjid-500 font-bold tracking-widest text-xs md:text-sm uppercase flex justify-center items-center gap-4">
                           <span className="w-8 md:w-12 h-[1px] bg-masjid-500 inline-block"></span> 
                           HR. Muslim
                           <span className="w-8 md:w-12 h-[1px] bg-masjid-500 inline-block"></span>
                        </p>
                    </div>
                </div>

                {/* --- PROGRAM UNGGULAN --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
                    <div className="text-center mb-12">
                        <h2 className="text-masjid-500 font-bold uppercase tracking-wider text-xs md:text-sm mb-2">Program Kami</h2>
                        <h3 className="text-2xl md:text-3xl font-bold text-masjid-900">Menata Hati, Meraih Ridho</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                        {[
                            { icon: '🕌', title: 'Kajian Rutin', desc: 'Pembahasan kitab kuning dan tematik setiap ba\'da Maghrib.' },
                            { icon: '✨', title: 'Tahsin Al-Qur\'an', desc: 'Memperbaiki bacaan Al-Qur\'an dari dasar hingga mahir.' },
                            { icon: '🤝', title: 'Jumat Berkah', desc: 'Berbagi nasi bungkus dan santunan yatim setiap Jumat.' }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition duration-300 group">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-masjid-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl mb-4 md:mb-6 group-hover:bg-masjid-500 group-hover:text-white transition duration-300">{item.icon}</div>
                                <h4 className="text-lg md:text-xl font-bold text-masjid-900 mb-2">{item.title}</h4>
                                <p className="text-sm md:text-base text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- JADWAL KAJIAN --- */}
                <div className="bg-white py-16 md:py-24">
                    <div className="max-w-5xl mx-auto px-4 md:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-8 md:mb-12 text-center md:text-left">
                            <div className="w-full md:w-auto">
                                <h2 className="text-masjid-500 font-bold uppercase tracking-wider text-xs md:text-sm mb-2">Agenda Terdekat</h2>
                                <h3 className="text-2xl md:text-3xl font-bold text-masjid-900">Jangan Sampai Terlewat</h3>
                            </div>
                            <Link href="/jadwal" className="text-masjid-600 font-semibold hover:text-masjid-800 transition mt-4 md:mt-0 flex items-center gap-2 justify-center w-full md:w-auto">
                                Lihat Semua Jadwal <span>→</span>
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {[
                                { tgl: '12', judul: 'Bedah Buku: Adab Penuntut Ilmu', ustadz: 'Ustadz Hanan Attaki', tag: 'Umum' },
                                { tgl: '14', judul: 'Subuh Keliling (Subling)', ustadz: 'Ustadz Abdul Somad', tag: 'Ikhwan' }
                            ].map((jadwal, idx) => (
                                <Link href="/jadwal" key={idx} className="flex flex-col md:flex-row items-center bg-sand p-4 md:p-6 rounded-2xl hover:bg-masjid-50 transition border border-transparent hover:border-masjid-200 group cursor-pointer gap-4 md:gap-6">
                                    <div className="w-full md:w-20 h-16 md:h-20 bg-white rounded-xl flex flex-row md:flex-col items-center justify-center shadow-sm text-center border border-masjid-100 gap-3 md:gap-0">
                                        <span className="text-xs font-bold text-gray-400 uppercase">Feb</span>
                                        <span className="text-2xl font-bold text-masjid-600">{jadwal.tgl}</span>
                                    </div>
                                    <div className="flex-grow text-center md:text-left">
                                        <h4 className="text-base md:text-lg font-bold text-masjid-900 group-hover:text-masjid-600 transition">{jadwal.judul}</h4>
                                        <p className="text-gray-500 text-xs md:text-sm mt-1">{jadwal.ustadz} • Masjid Utama</p>
                                    </div>
                                    <div className="w-full md:w-auto">
                                        <span className="block text-center px-4 py-2 bg-masjid-200 text-masjid-800 text-xs font-bold rounded-full">{jadwal.tag}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* --- CTA DONASI --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
                    <div className="bg-masjid-800 rounded-3xl p-8 md:p-20 text-center relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-64 h-64 bg-masjid-500 rounded-full mix-blend-overlay filter blur-3xl opacity-30"></div>
                         <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>
                         
                         <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6 relative z-10">Tabungan Abadi di Akhirat</h2>
                         <p className="text-masjid-100 text-sm md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto relative z-10">Dukung operasional dakwah dan kegiatan sosial Nurul Ilmi. Sedikit bagi kita, sangat berarti bagi mereka.</p>
                         <Link href="/donasi" className="inline-block w-full md:w-auto px-10 py-4 bg-white text-masjid-900 font-bold rounded-full hover:bg-sand transition shadow-2xl shadow-black/20 relative z-10 hover:scale-105 duration-300">
                            Salurkan Infaq Sekarang
                         </Link>
                    </div>
                </div>

                {/* --- FOOTER --- */}
                <footer className="bg-masjid-900 text-masjid-100 pt-12 md:pt-16 pb-8 border-t border-masjid-800">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12 text-center md:text-left">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                                <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs">☪</div>
                                <span className="text-2xl font-bold text-white">Nurul Ilmi</span>
                            </div>
                            <p className="text-masjid-300 leading-relaxed text-sm md:text-base">
                                Wadah bagi para pencari ilmu untuk mendekatkan diri kepada Sang Pencipta. Berdiri sejak 2024 dengan semangat ukhuwah islamiyah.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Navigasi</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="#" className="hover:text-white transition">Tentang Kami</Link></li>
                                <li><Link href="/program" className="hover:text-white transition">Program</Link></li>
                                <li><Link href="/jadwal" className="hover:text-white transition">Jadwal Kajian</Link></li>
                                <li><Link href="/donasi" className="hover:text-white transition">Donasi</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4">Kontak</h4>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-3 justify-center md:justify-start"><span>📍</span> Bandung, Jawa Barat</li>
                                <li className="flex items-center gap-3 justify-center md:justify-start"><span>📞</span> 0812-3456-7890</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-masjid-800 pt-8 text-center text-xs md:text-sm text-masjid-400">
                        &copy; 2026 Majelis Nurul Ilmi. Dibuat dengan ❤️ dan ☕.
                    </div>
                </footer>
                
            </div>
        </>
    );
}