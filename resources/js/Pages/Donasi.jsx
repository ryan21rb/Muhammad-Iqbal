import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Donasi() {
    const [isOpen, setIsOpen] = useState(false);

    // Fungsi copy rekening (simple alert aja)
    const copyRek = (rek) => {
        navigator.clipboard.writeText(rek);
        alert(`Nomor Rekening ${rek} berhasil disalin!`);
    }

    return (
        <div className="min-h-screen bg-sand text-gray-700 font-sans selection:bg-masjid-500 selection:text-white">
            <Head title="Infaq & Shodaqoh - Nurul Ilmi" />

            {/* NAVBAR */}
            <nav className="fixed w-full z-50 bg-sand/80 backdrop-blur-md border-b border-masjid-100">
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
                    <Link href="/" className="text-xl font-bold text-masjid-800 flex items-center gap-2">
                         <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-white text-xs">☪</div> Nurul Ilmi
                    </Link>
                    <div className="hidden md:flex space-x-8 text-sm font-medium text-masjid-800">
                        <Link href="/jadwal" className="hover:text-masjid-500 transition">Jadwal</Link>
                        <Link href="/program" className="hover:text-masjid-500 transition">Program</Link>
                        <Link href="/galeri" className="hover:text-masjid-500 transition">Galeri</Link>
                        <Link href="/donasi" className="text-masjid-500 font-bold">Donasi</Link>
                    </div>
                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-masjid-800"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg></button>
                </div>
                {isOpen && (
                     <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full px-4 py-4 space-y-2">
                        <Link href="/jadwal" className="block px-3 py-2 hover:bg-masjid-50">Jadwal</Link>
                        <Link href="/program" className="block px-3 py-2 hover:bg-masjid-50">Program</Link>
                        <Link href="/galeri" className="block px-3 py-2 hover:bg-masjid-50">Galeri</Link>
                        <Link href="/donasi" className="block px-3 py-2 bg-masjid-50 text-masjid-500 font-bold">Donasi</Link>
                    </div>
                )}
            </nav>

            {/* CONTENT */}
            <div className="pt-32 pb-20 px-4 md:px-8 max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <span className="bg-masjid-100 text-masjid-600 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">Ladang Pahala</span>
                    <h1 className="text-3xl md:text-5xl font-extrabold text-masjid-900 mb-6">Investasi Akhirat Terbaik</h1>
                    <p className="text-gray-600 leading-relaxed">
                        "Perumpamaan orang yang menginfakkan hartanya di jalan Allah seperti sebutir biji yang menumbuhkan tujuh tangkai, pada setiap tangkai ada seratus biji." (QS. Al-Baqarah: 261)
                    </p>
                </div>

                {/* Card Pilihan Donasi */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {/* Bank 1 */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] px-3 py-1 rounded-bl-xl font-bold">BSI</div>
                        <div className="mb-4">
                            <p className="text-gray-400 text-sm">Operasional Masjid</p>
                            <h3 className="text-2xl font-bold text-gray-800 font-mono tracking-wider mt-1">7123 4567 8900</h3>
                            <p className="text-xs text-gray-500 mt-1">a.n DKM Nurul Ilmi</p>
                        </div>
                        <button onClick={() => copyRek('712345678900')} className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-semibold transition text-sm">
                            Salin Nomor Rekening
                        </button>
                    </div>

                    {/* Bank 2 */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-lg relative overflow-hidden group">
                        <div className="absolute top-0 right-0 bg-green-600 text-white text-[10px] px-3 py-1 rounded-bl-xl font-bold">BRI</div>
                        <div className="mb-4">
                            <p className="text-gray-400 text-sm">Santunan Yatim & Dhuafa</p>
                            <h3 className="text-2xl font-bold text-gray-800 font-mono tracking-wider mt-1">1234 0100 5678 500</h3>
                            <p className="text-xs text-gray-500 mt-1">a.n Yayasan Nurul Ilmi</p>
                        </div>
                        <button onClick={() => copyRek('123401005678500')} className="w-full py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 font-semibold transition text-sm">
                            Salin Nomor Rekening
                        </button>
                    </div>
                </div>

                {/* QRIS Section */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl text-center max-w-sm mx-auto">
                    <p className="font-bold text-gray-800 mb-4">Scan QRIS (Semua E-Wallet)</p>
                    <div className="bg-gray-100 w-48 h-48 mx-auto rounded-xl flex items-center justify-center text-gray-400 mb-4 border-2 border-dashed border-gray-300">
                        {/* Ganti dengan gambar QRIS asli nanti */}
                        <span className="text-xs">Letakkan Gambar QRIS Disini</span>
                    </div>
                    <p className="text-xs text-gray-400">Gopay, OVO, Dana, ShopeePay, LinkAja</p>
                </div>

                {/* Konfirmasi WA */}
                <div className="mt-12 text-center">
                    <p className="text-gray-500 text-sm mb-4">Sudah transfer? Mohon konfirmasi agar tercatat.</p>
                    <a href="https://wa.me/6281234567890?text=Assalamualaikum,%20saya%20sudah%20transfer%20donasi%20sebesar..." target="_blank" className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-3 rounded-full font-bold hover:bg-green-600 transition shadow-lg shadow-green-500/30">
                        <span>📱</span> Konfirmasi via WhatsApp
                    </a>
                </div>

            </div>
             <footer className="bg-masjid-900 text-center py-8 text-masjid-200 text-sm">&copy; 2026 Majelis Nurul Ilmi.</footer>
        </div>
    );
}