import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Galeri() {
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState('Semua');

    const photos = [
        { src: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=1000", cat: "Kajian" },
        { src: "https://images.unsplash.com/photo-1601053422676-e17502c4de37?q=80&w=800", cat: "Kajian" },
        { src: "https://images.unsplash.com/photo-1596796929949-b0037e9622d2?q=80&w=1000", cat: "Sosial" },
        { src: "https://plus.unsplash.com/premium_photo-1678744837532-6238b7d03998?q=80&w=800", cat: "Masjid" },
        { src: "https://images.unsplash.com/photo-1564121211835-e88c8522ca08?q=80&w=1000", cat: "Masjid" },
        { src: "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=800", cat: "Sosial" },
    ];

    const filteredPhotos = filter === 'Semua' ? photos : photos.filter(p => p.cat === filter);

    return (
        <div className="min-h-screen bg-sand text-gray-700 font-sans selection:bg-masjid-500 selection:text-white">
            <Head title="Galeri - Nurul Ilmi" />

            {/* NAVBAR */}
            <nav className="fixed w-full z-50 bg-sand/80 backdrop-blur-md border-b border-masjid-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
                    <Link href="/" className="text-xl font-bold text-masjid-800 flex items-center gap-2">
                         <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs">☪</div> Nurul Ilmi
                    </Link>
                    <div className="hidden md:flex space-x-8 text-sm font-medium text-masjid-800">
                        <Link href="/jadwal" className="hover:text-masjid-500 transition">Jadwal</Link>
                        <Link href="/program" className="hover:text-masjid-500 transition">Program</Link>
                        <Link href="/galeri" className="text-masjid-500 font-bold">Galeri</Link>
                        <Link href="/donasi" className="hover:text-masjid-500 transition">Donasi</Link>
                    </div>
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-masjid-800"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
                </div>
                {isOpen && (
                     <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full px-4 py-4 space-y-2">
                        <Link href="/jadwal" className="block px-3 py-2 hover:bg-masjid-50">Jadwal</Link>
                        <Link href="/program" className="block px-3 py-2 hover:bg-masjid-50">Program</Link>
                        <Link href="/galeri" className="block px-3 py-2 bg-masjid-50 text-masjid-500 font-bold">Galeri</Link>
                        <Link href="/donasi" className="block px-3 py-2 hover:bg-masjid-50">Donasi</Link>
                    </div>
                )}
            </nav>

            {/* CONTENT */}
            <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-masjid-900 mb-4">Galeri Kegiatan</h1>
                    
                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-2 mt-6">
                        {['Semua', 'Kajian', 'Sosial', 'Masjid'].map(cat => (
                            <button key={cat} onClick={() => setFilter(cat)} className={`px-5 py-2 rounded-full text-sm font-bold transition ${filter === cat ? 'bg-masjid-500 text-white' : 'bg-white text-gray-500 hover:text-masjid-500'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid Foto */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {filteredPhotos.map((item, idx) => (
                        <div key={idx} className="relative group overflow-hidden rounded-2xl aspect-square cursor-pointer">
                            <img src={item.src} alt={item.cat} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-masjid-900/0 group-hover:bg-masjid-900/40 transition duration-300 flex items-end p-4">
                                <span className="text-white font-bold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition duration-300">{item.cat}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
             <footer className="bg-masjid-900 text-center py-8 text-masjid-200 text-sm">&copy; 2026 Majelis Nurul Ilmi.</footer>
        </div>
    );
}