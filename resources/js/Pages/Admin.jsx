import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Admin({ schedules, users, infaqs, stats, logs }) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); // 'jadwal' atau 'infaq'

    // Form Jadwal
    const { data: dataJadwal, setData: setDataJadwal, post: postJadwal, reset: resetJadwal } = useForm({
        title: '', ustadz: '', date: '', time: '', location: 'Masjid Utama', category: 'Umum', type: 'Offline',
    });

    // Form Infaq
    const { data: dataInfaq, setData: setDataInfaq, post: postInfaq, reset: resetInfaq } = useForm({
        name: 'Hamba Allah', amount: '', type: 'Cash',
    });

    const handleSubmitJadwal = (e) => {
        e.preventDefault();
        postJadwal(route('admin.store'), { onSuccess: () => { setIsModalOpen(false); resetJadwal(); } });
    };

    const handleSubmitInfaq = (e) => {
        e.preventDefault();
        postInfaq(route('admin.infaq.store'), { onSuccess: () => { setIsModalOpen(false); resetInfaq(); } });
    };

    return (
        <div className="min-h-screen bg-sand font-sans text-gray-700 flex">
            <Head title="Admin Panel" />

            {/* SIDEBAR */}
            <aside className="w-64 bg-masjid-900 text-white hidden md:flex flex-col fixed h-full z-10 shadow-2xl">
                <div className="p-6 text-2xl font-bold flex items-center gap-3 border-b border-masjid-800">
                    <div className="w-8 h-8 bg-masjid-500 rounded-full flex items-center justify-center text-xs animate-spin-slow">☪</div>
                    Admin
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <SidebarBtn label="Dashboard" icon="📊" active={activeTab==='dashboard'} onClick={()=>setActiveTab('dashboard')} />
                    <SidebarBtn label="Atur Jadwal" icon="📅" active={activeTab==='jadwal'} onClick={()=>setActiveTab('jadwal')} />
                    <SidebarBtn label="Keuangan" icon="💰" active={activeTab==='keuangan'} onClick={()=>setActiveTab('keuangan')} />
                    <SidebarBtn label="Data Jamaah" icon="👥" active={activeTab==='jamaah'} onClick={()=>setActiveTab('jamaah')} />
                </nav>
                <div className="p-4 border-t border-masjid-800">
                    <a href="/dashboard" className="block text-center py-2 bg-masjid-800 hover:bg-masjid-700 rounded-lg text-sm text-masjid-200 transition">Kembali ke Web</a>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 md:ml-64 p-6 md:p-8 overflow-y-auto">
                
                {/* Mobile Header */}
                <div className="md:hidden mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
                    <span className="font-bold text-masjid-900">Menu Admin</span>
                    <div className="flex gap-1">
                        <button onClick={()=>setActiveTab('dashboard')} className="p-2 bg-gray-100 rounded">📊</button>
                        <button onClick={()=>setActiveTab('jadwal')} className="p-2 bg-gray-100 rounded">📅</button>
                        <button onClick={()=>setActiveTab('keuangan')} className="p-2 bg-gray-100 rounded">💰</button>
                        <button onClick={()=>setActiveTab('jamaah')} className="p-2 bg-gray-100 rounded">👥</button>
                    </div>
                </div>

                {/* === TAB 1: DASHBOARD === */}
                {activeTab === 'dashboard' && (
                    <div className="space-y-8 animate-fade-in-up">
                        <h1 className="text-3xl font-bold text-masjid-900">Ringkasan Aktivitas</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard title="Total Jamaah" value={stats.total_jamaah} icon="👥" color="blue" />
                            <StatCard title="Total Jadwal" value={stats.total_jadwal} icon="📅" color="purple" />
                            <StatCard title="Total Infaq" value={stats.total_infaq} icon="💰" color="green" />
                            <StatCard title="Pengunjung" value={stats.pengunjung_hari_ini} icon="👀" color="orange" />
                        </div>
                        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden p-6">
                            <h3 className="font-bold text-lg mb-4">Log Aktivitas Terbaru</h3>
                            <div className="divide-y divide-gray-50">
                                {logs.map((log, idx) => (
                                    <div key={idx} className="py-3 flex items-center gap-3 text-sm">
                                        <span className="font-bold text-masjid-600">{log.user}</span>
                                        <span className="text-gray-500">{log.action}</span>
                                        <span className="text-gray-300 ml-auto text-xs">{log.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* === TAB 2: JADWAL === */}
                {activeTab === 'jadwal' && (
                    <div className="space-y-6 animate-fade-in-up">
                        <div className="flex justify-between items-center">
                            <h1 className="text-3xl font-bold text-masjid-900">Kelola Jadwal</h1>
                            <button onClick={() => { setModalType('jadwal'); setIsModalOpen(true); }} className="bg-masjid-500 hover:bg-masjid-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg flex items-center gap-2"><span>+</span> Tambah</button>
                        </div>
                        <Table headers={['Tanggal', 'Kajian', 'Ustadz', 'Aksi']}>
                            {schedules.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-100">
                                    <td className="p-4">{item.date}</td>
                                    <td className="p-4 font-bold">{item.title}<br/><span className="text-xs font-normal text-gray-400">{item.time}</span></td>
                                    <td className="p-4">{item.ustadz}</td>
                                    <td className="p-4"><DeleteBtn url={route('admin.delete', item.id)} /></td>
                                </tr>
                            ))}
                        </Table>
                    </div>
                )}

                {/* === TAB 3: KEUANGAN (INFAQ) === */}
                {activeTab === 'keuangan' && (
                    <div className="space-y-6 animate-fade-in-up">
                        <div className="flex justify-between items-center">
                            <h1 className="text-3xl font-bold text-masjid-900">Data Keuangan</h1>
                            <button onClick={() => { setModalType('infaq'); setIsModalOpen(true); }} className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl font-bold shadow-lg flex items-center gap-2"><span>+</span> Catat Infaq</button>
                        </div>
                        <Table headers={['Tanggal', 'Donatur', 'Jumlah', 'Tipe', 'Aksi']}>
                            {infaqs.map(item => (
                                <tr key={item.id} className="hover:bg-gray-50 border-b border-gray-100">
                                    <td className="p-4 text-xs text-gray-500">{new Date(item.created_at).toLocaleDateString()}</td>
                                    <td className="p-4 font-bold">{item.name}</td>
                                    <td className="p-4 text-green-600 font-mono font-bold">Rp {parseInt(item.amount).toLocaleString()}</td>
                                    <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">{item.type}</span></td>
                                    <td className="p-4"><DeleteBtn url={route('admin.infaq.delete', item.id)} /></td>
                                </tr>
                            ))}
                        </Table>
                    </div>
                )}

                {/* === TAB 4: JAMAAH (USER) === */}
                {activeTab === 'jamaah' && (
                    <div className="space-y-6 animate-fade-in-up">
                        <h1 className="text-3xl font-bold text-masjid-900">Data Jamaah Terdaftar</h1>
                        <Table headers={['Nama', 'Email', 'Bergabung', 'Aksi']}>
                            {users.map(u => (
                                <tr key={u.id} className="hover:bg-gray-50 border-b border-gray-100">
                                    <td className="p-4 font-bold flex items-center gap-2">
                                        <div className="w-8 h-8 bg-masjid-100 rounded-full flex items-center justify-center text-xs text-masjid-600">👤</div>
                                        {u.name}
                                    </td>
                                    <td className="p-4 text-gray-500">{u.email}</td>
                                    <td className="p-4 text-xs text-gray-400">{new Date(u.created_at).toLocaleDateString()}</td>
                                    <td className="p-4">
                                        {u.email !== 'admin@nurulilmi.id' && <DeleteBtn url={route('admin.user.delete', u.id)} />}
                                    </td>
                                </tr>
                            ))}
                        </Table>
                    </div>
                )}

            </main>

            {/* MODAL UNIVERSAL */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">
                        <div className="flex justify-between mb-6">
                            <h2 className="text-2xl font-bold">{modalType === 'jadwal' ? 'Tambah Jadwal' : 'Catat Pemasukan'}</h2>
                            <button onClick={() => setIsModalOpen(false)}>✕</button>
                        </div>
                        
                        {modalType === 'jadwal' ? (
                            <form onSubmit={handleSubmitJadwal} className="space-y-4">
                                <input placeholder="Judul" className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('title',e.target.value)} required/>
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Ustadz" className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('ustadz',e.target.value)} required/>
                                    <input type="date" className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('date',e.target.value)} required/>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Jam (18:30 WIB)" className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('time',e.target.value)} required/>
                                    <input placeholder="Lokasi" className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('location',e.target.value)} required/>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <select className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('category',e.target.value)}><option>Umum</option><option>Ikhwan</option><option>Akhwat</option></select>
                                    <select className="w-full rounded-xl border-gray-300" onChange={e=>setDataJadwal('type',e.target.value)}><option>Offline</option><option>Online</option></select>
                                </div>
                                <button className="w-full bg-masjid-500 text-white py-3 rounded-xl font-bold mt-4">Simpan Jadwal</button>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmitInfaq} className="space-y-4">
                                <div><label className="text-sm font-bold">Nama Donatur</label><input placeholder="Hamba Allah" className="w-full rounded-xl border-gray-300" onChange={e=>setDataInfaq('name',e.target.value)} required/></div>
                                <div><label className="text-sm font-bold">Jumlah (Rp)</label><input type="number" placeholder="50000" className="w-full rounded-xl border-gray-300" onChange={e=>setDataInfaq('amount',e.target.value)} required/></div>
                                <div><label className="text-sm font-bold">Tipe</label><select className="w-full rounded-xl border-gray-300" onChange={e=>setDataInfaq('type',e.target.value)}><option>Cash</option><option>Transfer</option><option>QRIS</option></select></div>
                                <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold mt-4">Simpan Pemasukan</button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// Components Kecil Biar Rapi
const SidebarBtn = ({ label, icon, active, onClick }) => (
    <button onClick={onClick} className={`w-full text-left px-4 py-3 rounded-xl transition flex items-center gap-3 ${active ? 'bg-masjid-700 text-white shadow-lg' : 'text-masjid-300 hover:bg-masjid-800'}`}>
        <span>{icon}</span> {label}
    </button>
);

const StatCard = ({ title, value, icon, color }) => {
    const colors = { blue: 'text-blue-600 bg-blue-100', purple: 'text-purple-600 bg-purple-100', green: 'text-green-600 bg-green-100', orange: 'text-orange-600 bg-orange-100' };
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${colors[color]}`}>{icon}</div>
            <div><p className="text-sm text-gray-400">{title}</p><p className="text-2xl font-bold text-gray-800">{value}</p></div>
        </div>
    );
};

const Table = ({ headers, children }) => (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-masjid-50 text-masjid-800 font-bold"><tr>{headers.map((h, i)=><th key={i} className="p-4">{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>
    </div>
);

const DeleteBtn = ({ url }) => (
    <button onClick={() => confirm('Yakin hapus?') && router.delete(url)} className="text-red-500 hover:bg-red-50 px-3 py-1 rounded-lg font-bold text-xs">Hapus</button>
);