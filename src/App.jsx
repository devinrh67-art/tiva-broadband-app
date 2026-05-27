```react
import React, { useState, useEffect } from 'react';
import { 
  Home, Users, CreditCard, FileText, Settings, LogOut, 
  Plus, Edit, Trash2, MapPin, Camera, DollarSign, Send, 
  Wifi, Search, X, Activity, CheckCircle, AlertTriangle,
  Menu, ShoppingBag, BarChart2, UserPlus, PieChart, Globe
} from 'lucide-react';

import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, updateDoc } from 'firebase/firestore';

// === FIREBASE INITIALIZATION ===
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {
  // Masukkan config Firebase Anda jika copy-paste ke localhost
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'tiva-network-adminlte';

// === UTILITIES ===
const generateId = () => Math.random().toString(36).substr(2, 9);
const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);

const calculateProrata = (joinDateStr, price) => {
  if (!joinDateStr || !price) return 0;
  const date = new Date(joinDateStr);
  const totalDaysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const remainingDays = totalDaysInMonth - date.getDate() + 1; 
  return Math.round((remainingDays / totalDaysInMonth) * price);
};

const resizeImage = (file, maxWidth = 800) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scaleSize = maxWidth / img.width;
        if (scaleSize < 1) {
          canvas.width = maxWidth;
          canvas.height = img.height * scaleSize;
        } else {
          canvas.width = img.width;
          canvas.height = img.height;
        }
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.7)); 
      };
    };
  });
};

// === MAIN COMPONENT ===
export default function App() {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [appUser, setAppUser] = useState(null); 
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [appUsers, setAppUsers] = useState([]);
  
  const packages = [
    { id: '1', speed: '5Mbps', price: 125000 },
    { id: '2', speed: '10Mbps', price: 160000 },
    { id: '3', speed: '15Mbps', price: 190000 },
  ];

  // Auth & Database Setup
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (error) { console.error("Auth Error:", error); }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setFirebaseUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!firebaseUser) return;
    const basePath = `artifacts/${appId}/users/${firebaseUser.uid}`;

    const unsubUsers = onSnapshot(collection(db, basePath, 'appUsers'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAppUsers(data);
      if (data.length === 0) setDoc(doc(collection(db, basePath, 'appUsers'), 'admin_default'), { username: 'admin', password: '123', role: 'Administrator' });
    });

    const unsubCust = onSnapshot(collection(db, basePath, 'customers'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCustomers(data.sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate)));
    });

    const unsubTrans = onSnapshot(collection(db, basePath, 'transactions'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTransactions(data.sort((a, b) => new Date(b.date) - new Date(a.date)));
      setLoading(false);
    });

    return () => { unsubUsers(); unsubCust(); unsubTrans(); };
  }, [firebaseUser]);

  const handleLogin = (username, password) => {
    const user = appUsers.find(u => u.username === username && u.password === password);
    if (user) setAppUser(user);
    else alert("Username atau Password salah!");
  };

  if (loading) return <div className="flex h-screen items-center justify-center bg-[#ecf0f5]">Memuat Tiva Network...</div>;
  if (!appUser) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div className="flex h-screen overflow-hidden bg-[#ecf0f5] font-sans text-[14px]">
      {/* SIDEBAR */}
      <div className={`${sidebarOpen ? 'w-[230px]' : 'w-0'} bg-[#222d32] text-[#b8c7ce] flex flex-col flex-shrink-0 transition-all duration-300 z-20 overflow-hidden`}>
        <div className="h-[50px] bg-[#367fa9] text-white flex items-center justify-center font-bold text-[20px] flex-shrink-0">
          Tiva Network
        </div>
        
        {/* User Panel */}
        <div className="p-4 flex items-center gap-3 border-b border-[#1a2226]">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">
            {appUser.username.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-white font-bold truncate">{appUser.username}</p>
            <p className="text-[11px] flex items-center gap-1 text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span> Online
            </p>
          </div>
        </div>

        {/* Sidebar Menu */}
        <div className="flex-1 overflow-y-auto">
          <p className="px-4 py-3 text-[12px] bg-[#1a2226] text-[#4b646f] uppercase font-bold tracking-wider">Navigasi Utama</p>
          <ul className="flex flex-col">
            <MenuItem icon={<Home size={16}/>} label="Beranda" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <MenuItem icon={<Users size={16}/>} label="Kontak Member" active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
            <MenuItem icon={<CreditCard size={16}/>} label="Billing / Keuangan" active={activeTab === 'finance'} onClick={() => setActiveTab('finance')} />
            <MenuItem icon={<BarChart2 size={16}/>} label="Laporan" active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} />
            <MenuItem icon={<Globe size={16}/>} label="Network" active={activeTab === 'network'} onClick={() => setActiveTab('network')} />
            <MenuItem icon={<Settings size={16}/>} label="Pengaturan" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </ul>
        </div>
      </div>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP NAVBAR */}
        <header className="h-[50px] bg-[#3c8dbc] flex items-center justify-between px-4 text-white flex-shrink-0 z-10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hover:bg-[#367fa9] p-2 rounded transition-colors">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-[#367fa9] px-3 py-1.5 rounded transition-colors">
               <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs">A</div>
               <span className="hidden md:inline-block font-medium">{appUser.username}</span>
            </div>
            <button onClick={() => setAppUser(null)} title="Logout" className="hover:text-red-200">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* CONTENT AREA */}
        <main className="flex-1 overflow-y-auto relative">
           <div className="p-4 md:p-6">
             {/* Title Breadcrumb */}
             <div className="mb-4 flex items-center justify-between">
                <h1 className="text-[24px] font-light text-[#333]">
                   {activeTab === 'dashboard' && 'Beranda'}
                   {activeTab === 'customers' && 'Kontak Member'}
                   {activeTab === 'finance' && 'Billing System'}
                   {activeTab === 'reports' && 'Laporan'}
                   {activeTab === 'settings' && 'Pengaturan'}
                   {activeTab === 'network' && 'Network'}
                </h1>
             </div>

             {/* Tab Contents */}
             {activeTab === 'dashboard' && <Dashboard customers={customers} transactions={transactions} packages={packages} />}
             {activeTab === 'customers' && <CustomerManager customers={customers} packages={packages} firebaseUser={firebaseUser} appId={appId} />}
             {activeTab === 'finance' && <FinanceManager customers={customers} transactions={transactions} firebaseUser={firebaseUser} packages={packages} appId={appId} />}
             {activeTab === 'reports' && <Reports transactions={transactions} />}
             {activeTab === 'settings' && <SettingsManager appUsers={appUsers} firebaseUser={firebaseUser} packages={packages} appId={appId} />}
             {activeTab === 'network' && <NetworkDummy />}
           </div>
           
           {/* AdminLTE Footer */}
           <footer className="border-t border-gray-300 bg-white p-3 text-xs text-gray-500 flex justify-between absolute bottom-0 w-full mt-auto">
             <div>Tiva Network Billing System. Theme by <b>AdminLTE</b></div>
             <div>Versi 1.0.0</div>
           </footer>
        </main>
      </div>
    </div>
  );
}

// === ADMINLTE SIDEBAR ITEM ===
const MenuItem = ({ icon, label, active, onClick }) => (
  <li>
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-3 border-l-4 transition-colors ${
        active 
        ? 'border-[#3c8dbc] bg-[#1e282c] text-white' 
        : 'border-transparent text-[#b8c7ce] hover:bg-[#1e282c] hover:text-white'
      }`}
    >
      {icon} 
      <span>{label}</span>
    </button>
  </li>
);

// === ADMINLTE STAT BOX ===
const StatBox = ({ title, value, bgColor, icon, linkText }) => (
  <div className={`relative rounded-sm text-white shadow-sm overflow-hidden ${bgColor}`}>
    <div className="p-4">
      <h3 className="text-3xl font-bold mb-1">{value}</h3>
      <p className="text-[15px]">{title}</p>
    </div>
    <div className="absolute top-4 right-4 text-black/20 transform scale-[1.5] origin-top-right">
      {icon}
    </div>
    <button className="w-full bg-black/10 text-center p-1.5 text-sm hover:bg-black/20 flex items-center justify-center gap-1 transition-colors">
      {linkText} <span className="text-[10px] ml-1">➔</span>
    </button>
  </div>
);

// === ADMINLTE BOX COMPONENT ===
const Box = ({ title, children, borderColor, bodyClass="p-0" }) => (
  <div className={`bg-white rounded-sm shadow-sm mb-5 border-t-[3px] ${borderColor}`}>
    <div className="border-b border-[#f4f4f4] px-3 py-2.5">
      <h3 className="text-[18px] text-[#444] font-normal">{title}</h3>
    </div>
    <div className={bodyClass}>
      {children}
    </div>
  </div>
);

// === DASHBOARD (BERANDA) ===
const Dashboard = ({ customers, transactions, packages }) => {
  const activeCount = customers.filter(c => c.status === 'Aktif').length;
  
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const incomeToday = transactions.filter(t => t.type === 'income' && t.date.startsWith(todayStr)).reduce((s, t) => s + t.amount, 0);
  const incomeMonth = transactions.filter(t => {
    const d = new Date(t.date);
    return t.type === 'income' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  }).reduce((s, t) => s + t.amount, 0);

  // Members expired logic (Dummy: who joined exactly today last months)
  const expiringMembers = customers.filter(c => c.status === 'Aktif').slice(0, 3); 

  return (
    <div className="space-y-4 pb-12">
      {/* 4 Colored Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBox bgColor="bg-[#00c0ef]" value={`Rp. ${incomeToday.toLocaleString('id-ID')}`} title="Pendapatan Hari Ini" icon={<ShoppingBag size={64}/>} linkText="Lihat Laporan" />
        <StatBox bgColor="bg-[#00a65a]" value={`Rp. ${incomeMonth.toLocaleString('id-ID')}`} title="Pendapatan Bulan Ini" icon={<BarChart2 size={64}/>} linkText="Lihat Laporan" />
        <StatBox bgColor="bg-[#f39c12]" value={activeCount} title="Member Aktif" icon={<UserPlus size={64}/>} linkText="Lihat Semua" />
        <StatBox bgColor="bg-[#dd4b39]" value={customers.length} title="Total Member" icon={<PieChart size={64}/>} linkText="Lihat Semua" />
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          {/* Vouchers Stock -> Daftar Paket */}
          <Box title="Vouchers Stock / Daftar Paket" borderColor="border-[#3c8dbc]">
            <table className="w-full text-left text-sm">
              <thead className="border-b">
                <tr><th className="p-2.5 w-1/3">Nama Paket</th><th className="p-2.5">Harga</th><th className="p-2.5">Digunakan</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {packages.map(pkg => {
                  const used = customers.filter(c => c.packageId === pkg.id).length;
                  return (
                    <tr key={pkg.id}>
                      <td className="p-2.5 font-bold">{pkg.speed}</td>
                      <td className="p-2.5">{formatRupiah(pkg.price)}</td>
                      <td className="p-2.5">{used} Member</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </Box>

          {/* Member Expire */}
          <Box title="Member Expire / Jatuh Tempo Hari Ini" borderColor="border-[#f39c12]">
            <table className="w-full text-left text-sm">
              <thead className="border-b">
                <tr><th className="p-2.5">Id</th><th className="p-2.5">Username</th><th className="p-2.5">Tanggal Aktif</th><th className="p-2.5">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {expiringMembers.map((m, i) => (
                  <tr key={m.id}>
                    <td className="p-2.5">{i+1}</td>
                    <td className="p-2.5">{m.name}</td>
                    <td className="p-2.5">{new Date(m.joinDate).toLocaleDateString('id-ID')}</td>
                    <td className="p-2.5 text-orange-600 font-bold">Harus Bayar</td>
                  </tr>
                ))}
                {expiringMembers.length === 0 && <tr><td colSpan="4" className="p-4 text-center text-gray-500">Tidak ada data.</td></tr>}
              </tbody>
            </table>
          </Box>
        </div>

        <div className="space-y-5">
          {/* Payment Gateway Box */}
          <Box title="Payment Gateway" borderColor="border-[#00a65a]" bodyClass="p-4">
            <div className="bg-green-50 text-green-700 p-3 rounded text-sm border border-green-200">
              Modul Payment Gateway belum diaktifkan. Gunakan modul keuangan manual.
            </div>
          </Box>

          {/* Aktifitas Log */}
          <Box title="Aktifitas Log" borderColor="border-[#00c0ef]">
            <div className="divide-y divide-gray-100 max-h-[250px] overflow-y-auto">
              {transactions.slice(0, 5).map(t => (
                <div key={t.id} className="p-3 text-[13px]">
                  <p className="text-gray-500 mb-0.5">{new Date(t.date).toLocaleString('id-ID')}</p>
                  <p className="font-medium text-gray-700">{t.note} <span className={t.type === 'income' ? 'text-green-600' : 'text-red-600'}>({t.type === 'income' ? '+' : '-'}{formatRupiah(t.amount)})</span></p>
                </div>
              ))}
              {transactions.length === 0 && <p className="p-4 text-gray-500 text-sm">Tidak ada aktifitas.</p>}
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
};


// === CUSTOMER MANAGER ===
const CustomerManager = ({ customers, packages, firebaseUser, appId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleSave = async (data) => {
    const custRef = collection(db, `artifacts/${appId}/users/${firebaseUser.uid}/customers`);
    if (editData) await updateDoc(doc(custRef, editData.id), data);
    else await setDoc(doc(custRef, generateId()), { ...data, joinDate: new Date().toISOString() });
    setIsModalOpen(false);
  };

  const handleDelete = async (id) => {
    if(window.confirm('Hapus pelanggan ini?')) await deleteDoc(doc(db, `artifacts/${appId}/users/${firebaseUser.uid}/customers`, id));
  };

  return (
    <div className="pb-12">
      <div className="mb-4 flex gap-2">
        <button onClick={() => { setEditData(null); setIsModalOpen(true); }} className="bg-[#3c8dbc] hover:bg-[#367fa9] text-white px-3 py-1.5 rounded text-sm flex items-center gap-1 shadow-sm">
          <Plus size={16}/> Tambah Member
        </button>
      </div>

      <Box title="Daftar Member (Kontak)" borderColor="border-[#3c8dbc]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[14px]">
            <thead className="bg-[#f4f4f4] border-b">
              <tr>
                <th className="p-2.5">Nama & ODP</th>
                <th className="p-2.5">No WhatsApp</th>
                <th className="p-2.5">Paket</th>
                <th className="p-2.5">Status</th>
                <th className="p-2.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {customers.map(c => {
                const pkg = packages.find(p => p.id === c.packageId);
                return (
                  <tr key={c.id} className="hover:bg-gray-50">
                    <td className="p-2.5">
                      <b>{c.name}</b><br/>
                      <span className="text-xs text-gray-500">ODP: {c.odp || '-'}</span>
                    </td>
                    <td className="p-2.5">{c.phone}</td>
                    <td className="p-2.5">{pkg ? pkg.speed : '-'}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 text-xs text-white rounded-sm ${c.status === 'Aktif' ? 'bg-[#00a65a]' : c.status === 'Putus' ? 'bg-[#dd4b39]' : 'bg-[#f39c12]'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-center">
                      <button onClick={() => { setEditData(c); setIsModalOpen(true); }} className="bg-[#f39c12] text-white p-1 rounded hover:bg-[#e08e0b] mx-0.5"><Edit size={14}/></button>
                      <button onClick={() => handleDelete(c.id)} className="bg-[#dd4b39] text-white p-1 rounded hover:bg-[#d73925] mx-0.5"><Trash2 size={14}/></button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Box>

      {isModalOpen && <CustomerFormModal data={editData} packages={packages} onClose={() => setIsModalOpen(false)} onSave={handleSave} />}
    </div>
  );
};

const CustomerFormModal = ({ data, packages, onClose, onSave }) => {
  const [formData, setFormData] = useState(data || { name: '', phone: '', address: '', packageId: packages[0]?.id || '', status: 'Aktif', odp: '', lat: '', lng: '', photoKTP: null, photoRumah: null });

  const getLocation = () => navigator.geolocation && navigator.geolocation.getCurrentPosition(pos => setFormData({...formData, lat: pos.coords.latitude, lng: pos.coords.longitude}));
  const handlePhoto = async (e, type) => e.target.files[0] && setFormData({...formData, [type]: await resizeImage(e.target.files[0], 600)});

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center pt-10 px-4">
      <div className="bg-white w-full max-w-2xl rounded-sm shadow-xl h-fit max-h-[90vh] flex flex-col">
        <div className="bg-[#3c8dbc] text-white p-3 flex justify-between rounded-t-sm">
          <h4 className="text-lg m-0">{data ? 'Edit Member' : 'Tambah Member'}</h4>
          <button onClick={onClose}><X size={20}/></button>
        </div>
        <div className="p-4 overflow-y-auto space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="font-bold">Nama</label><input type="text" value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} className="w-full border p-1.5 focus:border-[#3c8dbc] outline-none" required/></div>
            <div><label className="font-bold">WhatsApp</label><input type="text" value={formData.phone} onChange={e=>setFormData({...formData, phone:e.target.value})} className="w-full border p-1.5 focus:border-[#3c8dbc] outline-none" required/></div>
            <div>
              <label className="font-bold">Paket</label>
              <select value={formData.packageId} onChange={e=>setFormData({...formData, packageId:e.target.value})} className="w-full border p-1.5">
                {packages.map(p => <option key={p.id} value={p.id}>{p.speed} - {formatRupiah(p.price)}</option>)}
              </select>
            </div>
            <div><label className="font-bold">Kode ODP</label><input type="text" value={formData.odp} onChange={e=>setFormData({...formData, odp:e.target.value})} className="w-full border p-1.5 focus:border-[#3c8dbc] outline-none"/></div>
            <div>
              <label className="font-bold">Status</label>
              <select value={formData.status} onChange={e=>setFormData({...formData, status:e.target.value})} className="w-full border p-1.5">
                <option value="Aktif">Aktif</option><option value="Isolir">Isolir</option><option value="Putus">Putus</option>
              </select>
            </div>
            <div><label className="font-bold">GPS</label><button type="button" onClick={getLocation} className="w-full bg-gray-200 border p-1.5 hover:bg-gray-300">Set Lokasi Otomatis</button><span className="text-xs text-green-600 block mt-1">{formData.lat ? `Lat: ${formData.lat}` : ''}</span></div>
          </div>
          <div><label className="font-bold">Alamat</label><textarea value={formData.address} onChange={e=>setFormData({...formData, address:e.target.value})} className="w-full border p-1.5 outline-none" rows="2"></textarea></div>
          <div className="grid grid-cols-2 gap-4 mt-2">
             <div className="border border-dashed p-2 text-center">
               <label className="cursor-pointer text-xs font-bold block text-gray-500 mb-1"><Camera size={20} className="mx-auto"/> Upload KTP<input type="file" className="hidden" onChange={e=>handlePhoto(e, 'photoKTP')}/></label>
               {formData.photoKTP && <img src={formData.photoKTP} className="h-20 mx-auto" alt="ktp"/>}
             </div>
             <div className="border border-dashed p-2 text-center">
               <label className="cursor-pointer text-xs font-bold block text-gray-500 mb-1"><Home size={20} className="mx-auto"/> Upload Rumah<input type="file" className="hidden" onChange={e=>handlePhoto(e, 'photoRumah')}/></label>
               {formData.photoRumah && <img src={formData.photoRumah} className="h-20 mx-auto" alt="rumah"/>}
             </div>
          </div>
        </div>
        <div className="p-3 border-t bg-[#f4f4f4] flex justify-end gap-2 rounded-b-sm">
           <button onClick={onClose} className="px-4 py-1.5 bg-gray-300 hover:bg-gray-400 rounded-sm">Batal</button>
           <button onClick={() => { if(formData.name && formData.phone) onSave(formData); }} className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded-sm">Simpan</button>
        </div>
      </div>
    </div>
  )
};

// === FINANCE / BILLING MANAGER ===
const FinanceManager = ({ customers, transactions, packages, firebaseUser, appId }) => {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [type, setType] = useState('income');
  const [selectedCust, setSelectedCust] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    await setDoc(doc(db, `artifacts/${appId}/users/${firebaseUser.uid}/transactions`, generateId()), { type, amount: Number(amount), note, customerId: selectedCust || null, date: new Date().toISOString() });
    setAmount(''); setNote(''); setSelectedCust(''); alert('Tersimpan!');
  };

  const calculateFirstMonth = () => {
    const c = customers.find(x => x.id === selectedCust);
    const p = packages.find(x => x.id === c?.packageId);
    if(c && p) {
      setAmount(calculateProrata(c.joinDate, p.price));
      setNote(`Prorata tgl 1 - ${c.name}`);
    }
  };

  const sendInvoice = (c) => {
    const p = packages.find(x => x.id === c.packageId);
    const text = `Tagihan Tiva Network\n\nNama: ${c.name}\nPaket: ${p?.speed}\nTotal: ${p ? formatRupiah(p.price) : '-'}\n\nMohon segera dibayar.`;
    window.open(`https://wa.me/${c.phone.replace(/^0/,'62')}?text=${encodeURIComponent(text)}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pb-12">
      <div className="lg:col-span-1">
        <Box title="Input Transaksi" borderColor="border-[#00a65a]" bodyClass="p-4 text-sm">
           <form onSubmit={handleSave} className="space-y-3">
             <div className="flex gap-2">
               <label className="flex items-center gap-1"><input type="radio" checked={type==='income'} onChange={()=>setType('income')}/> Pemasukan</label>
               <label className="flex items-center gap-1"><input type="radio" checked={type==='expense'} onChange={()=>setType('expense')}/> Pengeluaran</label>
             </div>
             {type === 'income' && (
               <div>
                 <label className="block font-bold mb-1">Pilih Member (Tagihan)</label>
                 <select value={selectedCust} onChange={e=>setSelectedCust(e.target.value)} className="w-full border p-1.5 outline-none">
                   <option value="">Lainnya</option>
                   {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                 </select>
                 {selectedCust && <button type="button" onClick={calculateFirstMonth} className="mt-1 text-xs bg-[#f39c12] text-white px-2 py-1 rounded">Hitung Prorata Tgl 1</button>}
               </div>
             )}
             <div><label className="block font-bold mb-1">Jumlah (Rp)</label><input type="number" required value={amount} onChange={e=>setAmount(e.target.value)} className="w-full border p-1.5 outline-none"/></div>
             <div><label className="block font-bold mb-1">Keterangan</label><textarea required value={note} onChange={e=>setNote(e.target.value)} className="w-full border p-1.5 outline-none" rows="2"></textarea></div>
             <button type="submit" className="w-full bg-[#00a65a] hover:bg-[#008d4c] text-white py-1.5 rounded-sm font-bold">Simpan Data</button>
           </form>
        </Box>
      </div>

      <div className="lg:col-span-2">
        <Box title="Kirim Tagihan Cepat" borderColor="border-[#3c8dbc]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f4f4f4] border-b"><tr><th className="p-2.5">Member</th><th className="p-2.5">Tagihan</th><th className="p-2.5 text-center">Aksi</th></tr></thead>
            <tbody>
              {customers.filter(c=>c.status==='Aktif').map(c => {
                const p = packages.find(x => x.id === c.packageId);
                return (
                  <tr key={c.id} className="border-b hover:bg-gray-50">
                    <td className="p-2.5"><b>{c.name}</b></td>
                    <td className="p-2.5">{p ? formatRupiah(p.price) : '-'}</td>
                    <td className="p-2.5 text-center"><button onClick={()=>sendInvoice(c)} className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 text-xs rounded shadow-sm flex items-center justify-center gap-1 mx-auto"><Send size={12}/> Kirim WA</button></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Box>
      </div>
    </div>
  );
};

// === REPORTS ===
const Reports = ({ transactions }) => {
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const y = new Date().getFullYear().toString();
  const report = months.map((m, i) => {
    const tx = transactions.filter(t => new Date(t.date).getMonth() === i && t.date.startsWith(y));
    const inc = tx.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
    const exp = tx.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
    return { month: m, inc, exp, net: inc - exp };
  });

  return (
    <div className="pb-12">
      <Box title={`Laporan Keuangan Tahun ${y}`} borderColor="border-[#3c8dbc]">
         <table className="w-full text-left text-sm border-b">
           <thead className="bg-[#f4f4f4] border-b"><tr><th className="p-2.5">Bulan</th><th className="p-2.5 text-right">Pemasukan</th><th className="p-2.5 text-right">Pengeluaran</th><th className="p-2.5 text-right">Laba</th></tr></thead>
           <tbody>
             {report.map(r => (
               <tr key={r.month} className="border-b hover:bg-gray-50">
                 <td className="p-2.5 font-bold">{r.month}</td>
                 <td className="p-2.5 text-right text-green-600">{formatRupiah(r.inc)}</td>
                 <td className="p-2.5 text-right text-red-600">{formatRupiah(r.exp)}</td>
                 <td className="p-2.5 text-right font-bold">{formatRupiah(r.net)}</td>
               </tr>
             ))}
           </tbody>
         </table>
      </Box>
    </div>
  )
};

// === NETWORK DUMMY ===
const NetworkDummy = () => (
  <div className="pb-12">
    <Box title="Status Network Node" borderColor="border-[#00c0ef]" bodyClass="p-4">
       <p className="text-gray-500 text-sm">Pemantauan OLT dan Node belum diaktifkan pada lisensi ini.</p>
    </Box>
  </div>
);

// === SETTINGS ===
const SettingsManager = ({ appUsers, firebaseUser, packages, appId }) => {
  const [u, setU] = useState(''); const [p, setP] = useState('');
  const addAcc = async (e) => {
    e.preventDefault();
    await setDoc(doc(db, `artifacts/${appId}/users/${firebaseUser.uid}/appUsers`, generateId()), { username: u, password: p, role: 'Admin' });
    setU(''); setP('');
  };
  const delAcc = async (id) => window.confirm('Hapus?') && await deleteDoc(doc(db, `artifacts/${appId}/users/${firebaseUser.uid}/appUsers`, id));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-12">
      <Box title="Pengaturan Administrator" borderColor="border-[#f39c12]" bodyClass="p-4 text-sm">
        <form onSubmit={addAcc} className="flex gap-2 mb-4">
          <input type="text" value={u} onChange={e=>setU(e.target.value)} placeholder="Username" className="border p-1.5 flex-1 outline-none" required/>
          <input type="text" value={p} onChange={e=>setP(e.target.value)} placeholder="Password" className="border p-1.5 flex-1 outline-none" required/>
          <button className="bg-[#f39c12] text-white px-3 py-1.5 rounded-sm">Tambah</button>
        </form>
        <table className="w-full text-left">
          <thead className="bg-[#f4f4f4] border-b"><tr><th className="p-2">User</th><th className="p-2">Role</th><th className="p-2 text-center">Aksi</th></tr></thead>
          <tbody>
            {appUsers.map(x => (
              <tr key={x.id} className="border-b">
                <td className="p-2 font-bold">{x.username}</td><td className="p-2">{x.role}</td>
                <td className="p-2 text-center">{x.username !== 'admin' && <button onClick={()=>delAcc(x.id)} className="bg-[#dd4b39] text-white px-2 py-0.5 rounded text-xs">Hapus</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Box title="Integrasi MikroTik" borderColor="border-[#00a65a]" bodyClass="p-4 text-sm">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div><label className="font-bold">IP Router</label><input type="text" className="w-full border p-1.5 mt-1"/></div>
          <div><label className="font-bold">API Port</label><input type="text" className="w-full border p-1.5 mt-1" placeholder="8728"/></div>
          <div><label className="font-bold">API User</label><input type="text" className="w-full border p-1.5 mt-1"/></div>
          <div><label className="font-bold">API Pass</label><input type="password" className="w-full border p-1.5 mt-1"/></div>
        </div>
        <button onClick={()=>alert('Butuh server backend Node/PHP untuk konek langsung ke RouterOS via browser.')} className="bg-[#00a65a] hover:bg-[#008d4c] text-white w-full py-1.5 rounded-sm">Test Koneksi</button>
      </Box>
    </div>
  )
};

// === LOGIN SCREEN ===
const LoginScreen = ({ onLogin }) => {
  const [u, setU] = useState(''); const [p, setP] = useState('');
  return (
    <div className="h-screen flex items-center justify-center bg-[#d2d6de]">
      <div className="w-[360px] bg-white rounded-sm shadow-md overflow-hidden">
        <div className="bg-[#3c8dbc] text-white p-4 text-center font-bold text-2xl">
          Tiva Network
        </div>
        <div className="p-6 space-y-4 text-sm">
          <p className="text-center text-gray-500 mb-2">Sign in to start your session</p>
          <input type="text" value={u} onChange={e=>setU(e.target.value)} className="w-full border p-2 focus:border-[#3c8dbc] outline-none" placeholder="Username"/>
          <input type="password" value={p} onChange={e=>setP(e.target.value)} className="w-full border p-2 focus:border-[#3c8dbc] outline-none" placeholder="Password"/>
          <button onClick={() => onLogin(u,p)} className="w-full bg-[#3c8dbc] hover:bg-[#367fa9] text-white font-bold p-2 transition-colors">Sign In</button>
        </div>
      </div>
    </div>
  )
};


```
