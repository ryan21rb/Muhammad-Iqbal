import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Jadwal({ dbSchedules }) {
    // State buat Navbar HP
    const [isNavOpen, setIsNavOpen] = useState(false);
    
    // State buat Filter Kategori
    const [filter, setFilter] = useState('Semua');

    // Data Dummy Jadwal (Nanti ini diambil dari Database Laravel)
    const allEvents = [
        {
            id: 1,
            title: "Bedah Kitab Al-Hikam",
            ustadz: "Ustadz Hanan Attaki",
            date: "12",
            month: "FEB",
            time: "18:30 - Selesai",
            location: "Masjid Utama Nurul Ilmi",
            category: "Umum",
            type: "Offline"
        },
        {
            id: 2,
            title: "Fiqih Wanita: Darah Kebiasaan",
            ustadz: "Ustadzah Halimah Alaydrus",
            date: "14",
            month: "FEB",
            time: "09:00 - 11:00 WIB",
            location: "Aula Siti Khadijah",
            category: "Akhwat",
            type: "Offline"
        },
        {
            id: 3,
            title: "Series Sirah Nabawiyah",
            ustadz: "Ustadz Adi Hidayat",
            date: "15",
            month: "FEB",
            time: "20:00 WIB",
            location: "Live Youtube / Zoom",
            category: "Umum",
            type: "Online"
        },
        {
            id: 4,
            title: "Subuh Keliling (Subling)",
            ustadz: "Ustadz Abdul Somad",
            date: "18",
            month: "FEB",
            time: "04:00 - Syuruq",
            location: "Masjid Al-Ikhlas (Titik Kumpul)",
            category: "Ikhwan",
            type: "Offline"
        },
        {
            id: 5,
            title: "Parenting Islami",
            ustadz: "Ustadz Bendri Jaisyurrahman",
            date: "20",
            month: "FEB",
            time: "13:00 WIB",
            location: "Masjid Utama Nurul Ilmi",
            category: "Umum",
            type: "Offline"
        },
    ];

    // Logika Filter
    const filteredEvents = filter === 'Semua' 
    ? dbSchedules 
    : dbSchedules.filter(event => event.category === filter || event.type === filter);

    return (
        <>
            <Head title="Jadwal Kajian - Nurul Ilmi" />
            
            <div className="min-h-screen bg-sand text-gray-700 font-sans selection:bg-masjid-500 selection:text-white">

                {/* --- NAVBAR (Sama kayak Welcome) --- */}
                <nav className="fixed w-full z-50 bg-sand/80 backdrop-blur-md border-b border-masjid-100 transition-all">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        <div className="flex justify-between items-center h-20">
                            <Link href="/" className="text-xl md:text-2xl font-bold text-masjid-800 flex items-center gap-2 group">
                                <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs shadow-lg shadow-masjid-500/50">☪</div>
                                <span className="group-hover:text-masjid-500 transition-colors">Nurul Ilmi</span>
                            </Link>

                            <div className="hidden md:flex space-x-8 text-sm font-medium text-masjid-800 items-center">
                                <Link href="/jadwal" className="text-masjid-500 font-bold">Jadwal</Link>
                                <Link href="#" className="hover:text-masjid-500 transition">Program</Link>
                                <Link href="#" className="hover:text-masjid-500 transition">Galeri</Link>
                                <Link href="/login" className="px-5 py-2 bg-masjid-800 text-white rounded-full hover:bg-masjid-900 transition shadow-lg shadow-masjid-500/30">Masuk Jamaah</Link>
                            </div>

                            <div className="md:hidden flex items-center">
                                <button onClick={() => setIsNavOpen(!isNavOpen)} className="text-masjid-800 focus:outline-none p-2">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                     {/* Menu Mobile */}
                     {isNavOpen && (
                        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full px-4 py-4 space-y-2">
                            <Link href="/jadwal" className="block px-3 py-2 text-masjid-500 font-bold bg-masjid-50 rounded-md">Jadwal</Link>
                            <Link href="#" className="block px-3 py-2 text-gray-700 hover:text-masjid-500">Program</Link>
                            <Link href="/login" className="block w-full text-center mt-4 px-5 py-3 bg-masjid-800 text-white rounded-xl">Masuk Jamaah</Link>
                        </div>
                    )}
                </nav>

                {/* --- HEADER TITLE --- */}
                <div className="pt-32 pb-10 px-4 md:px-8 text-center max-w-4xl mx-auto">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-masjid-900 mb-4">Jadwal Majelis Ilmu</h1>
                    <p className="text-gray-500 text-sm md:text-base">Catat tanggalnya, luruskan niatnya. Semoga Allah mudahkan langkah kita menuju taman-taman surga.</p>
                </div>

                {/* --- FILTER BUTTONS --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
                    <div className="flex flex-wrap justify-center gap-3">
                        {['Semua', 'Umum', 'Ikhwan', 'Akhwat', 'Online'].map((cat) => (
                            <button 
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                                    filter === cat 
                                    ? 'bg-masjid-500 text-white border-masjid-500 shadow-lg shadow-masjid-500/30' 
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-masjid-500 hover:text-masjid-500'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* --- LIST JADWAL (GRID) --- */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
                    {filteredEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredEvents.map((event) => (
                                <div key={event.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex gap-4 md:gap-6 group">
                                    
                                    {/* Kolom Tanggal (Kiri) */}
                                    <div className="flex-shrink-0 flex flex-col items-center justify-center w-20 h-24 bg-masjid-50 rounded-xl border border-masjid-100 group-hover:bg-masjid-500 group-hover:border-masjid-500 transition duration-300">
                                        <span className="text-xs font-bold text-masjid-400 uppercase mb-1 group-hover:text-masjid-200">{event.month}</span>
                                        <span className="text-3xl font-extrabold text-masjid-600 group-hover:text-white">{event.date}</span>
                                    </div>

                                    {/* Kolom Info (Kanan) */}
                                    <div className="flex-grow flex flex-col justify-center">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider ${
                                                event.type === 'Online' ? 'bg-red-100 text-red-600' : 'bg-masjid-100 text-masjid-600'
                                            }`}>
                                                {event.type} • {event.category}
                                            </span>
                                        </div>
                                        <h3 className="text-lg md:text-xl font-bold text-masjid-900 leading-tight mb-1 group-hover:text-masjid-600 transition">{event.title}</h3>
                                        <p className="text-gray-500 font-medium text-sm mb-3">Bersama {event.ustadz}</p>
                                        
                                        <div className="flex flex-col md:flex-row gap-y-1 gap-x-4 text-xs text-gray-400 border-t border-gray-100 pt-3 mt-auto">
                                            <div className="flex items-center gap-1">
                                                <span>🕒</span> {event.time}
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span>📍</span> {event.location}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Tampilan kalau data kosong
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                            <div className="text-4xl mb-4">📅</div>
                            <h3 className="text-xl font-bold text-gray-600">Belum ada jadwal untuk kategori ini.</h3>
                            <p className="text-gray-400 text-sm mt-2">Silakan cek kategori lain atau kembali lagi nanti ya.</p>
                            <button onClick={() => setFilter('Semua')} className="mt-6 px-6 py-2 bg-masjid-100 text-masjid-600 font-bold rounded-lg hover:bg-masjid-200 transition">
                                Lihat Semua Jadwal
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer simple */}
                <footer className="bg-masjid-900 text-center py-8 text-masjid-200 text-sm">
                    &copy; 2026 Majelis Nurul Ilmi.
                </footer>
            </div>
        </>
    );
}