```react
import React, { useState, useEffect } from 'react';
import { 
  Wifi, Users, DollarSign, FileText, Send, Settings, Database, Plus, Trash2, 
  Edit3, Trash, UserCheck, UserX, AlertTriangle, Key, LogOut, Search, MapPin, 
  Upload, CheckCircle, ArrowUpRight, ArrowDownRight, RefreshCw, BarChart2, Check, ExternalLink
} from 'lucide-react';

export default function App() {
  // --- STATE OTENTIKASI & USER SISTEM ---
  const [currentUser, setCurrentUser] = useState(null);
  const [systemUsers, setSystemUsers] = useState([
    { username: 'admin', role: 'Super Admin', pass: 'admin123' },
    { username: 'operator', role: 'Operator', pass: 'op123' }
  ]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  
  // Input untuk manajemen user baru
  const [newUserForm, setNewUserForm] = useState({ username: '', password: '', role: 'Operator' });

  // --- STATE MENU UTAMA ---
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- STATE DAFTAR PAKET (SEKARANG DINAMIS) ---
  const [packages, setPackages] = useState([
    { id: 'p1', speed: '5 Mbps', price: 125000 },
    { id: 'p2', speed: '10 Mbps', price: 160000 },
    { id: 'p3', speed: '15 Mbps', price: 190000 }
  ]);

  // Form input/edit Paket
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [packageForm, setPackageForm] = useState({ speed: '', price: '' });

  // --- STATE PELANGGAN ---
  const [customers, setCustomers] = useState([
    {
      id: 'TIV-001',
      name: 'Budi Santoso',
      phone: '081234567890',
      address: 'Jl. Merdeka No. 45, Jakarta',
      packageId: 'p2', // 10 Mbps - 160rb
      status: 'Aktif', // Aktif, Putus, Isolir
      odpCode: 'ODP-TIV-A01',
      latitude: '-6.2088',
      longitude: '106.8456',
      ktpPhoto: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=150', // placeholder
      homePhoto: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=150', // placeholder
      joinDate: '2026-05-01',
      lastPaidDate: '2026-05-01'
    },
    {
      id: 'TIV-002',
      name: 'Siti Rahma',
      phone: '089876543210',
      address: 'Perum Indah B7, Depok',
      packageId: 'p1', // 5 Mbps - 125rb
      status: 'Isolir',
      odpCode: 'ODP-TIV-B12',
      latitude: '-6.4025',
      longitude: '106.7942',
      ktpPhoto: '',
      homePhoto: '',
      joinDate: '2026-04-15',
      lastPaidDate: '2026-04-15'
    }
  ]);

  // Form input/edit Pelanggan
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    name: '', phone: '', address: '', packageId: 'p1', status: 'Aktif',
    odpCode: '', latitude: '', longitude: '', ktpPhoto: '', homePhoto: ''
  });

  // --- STATE PEMBUKUAN & TRANSAKSI ---
  const [transactions, setTransactions] = useState([
    { id: 'T-101', type: 'Pendapatan', category: 'Bulanan Wifi', amount: 160000, date: '2026-05-27', desc: 'Pembayaran Budi Santoso (TIV-001)' },
    { id: 'T-102', type: 'Pengeluaran', category: 'Pembelian Kabel', amount: 350000, date: '2026-05-25', desc: 'Beli Fiber Optic 1 Roll' },
    { id: 'T-103', type: 'Pendapatan', category: 'Pemasangan Baru', amount: 250000, date: '2026-05-26', desc: 'Biaya Pasang Pelanggan Baru' }
  ]);
  
  // Form Transaksi
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [txForm, setTxForm] = useState({
    type: 'Pendapatan', category: 'Bulanan Wifi', amount: '', date: new Date().toISOString().split('T')[0], desc: ''
  });

  // --- STATE PENGATURAN MIKROTIK ---
  const [mikrotikConfig, setMikrotikConfig] = useState({
    host: '192.168.88.1',
    user: 'admin',
    pass: 'tivanet123',
    port: '8728',
    isConnected: false
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [mikrotikLogs, setMikrotikLogs] = useState([
    'System: Booting MikroTik simulator...',
    'API: Port 8728 listening.'
  ]);

  // --- LOG NOTIFIKASI ---
  const [notification, setNotification] = useState(null);

  const triggerNotification = (text, type = 'success') => {
    setNotification({ text, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // ==========================================
  // LOGIC SISTEM OTENTIKASI & MANAJEMEN USER
  // ==========================================
  const handleLogin = (e) => {
    e.preventDefault();
    const user = systemUsers.find(u => u.username === loginForm.username && u.pass === loginForm.password);
    if (user) {
      setCurrentUser(user);
      setLoginError('');
      triggerNotification(`Selamat datang kembali, ${user.username}!`, 'success');
    } else {
      setLoginError('Username atau Password salah!');
    }
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserForm.username || !newUserForm.password) {
      triggerNotification('Harap isi semua kolom user baru!', 'error');
      return;
    }
    if (systemUsers.some(u => u.username === newUserForm.username)) {
      triggerNotification('Username sudah terdaftar!', 'error');
      return;
    }
    setSystemUsers([...systemUsers, { ...newUserForm, pass: newUserForm.password }]);
    setNewUserForm({ username: '', password: '', role: 'Operator' });
    triggerNotification('Akun baru berhasil didaftarkan!', 'success');
  };

  const handleDeleteUser = (username) => {
    if (username === 'admin') {
      triggerNotification('Super Admin utama tidak bisa dihapus!', 'error');
      return;
    }
    setSystemUsers(systemUsers.filter(u => u.username !== username));
    triggerNotification(`Akun ${username} telah dihapus!`, 'warning');
  };

  // ==========================================
  // LOGIC MANAJEMEN DAFTAR PAKET (CRUD)
  // ==========================================
  const handleOpenPackageModal = (pkg = null) => {
    if (pkg) {
      setEditingPackage(pkg);
      setPackageForm({ speed: pkg.speed, price: pkg.price });
    } else {
      setEditingPackage(null);
      setPackageForm({ speed: '', price: '' });
    }
    setIsPackageModalOpen(true);
  };

  const handleSavePackage = (e) => {
    e.preventDefault();
    if (!packageForm.speed || !packageForm.price || isNaN(packageForm.price)) {
      triggerNotification('Mohon masukkan nama paket dan harga yang valid!', 'error');
      return;
    }

    if (editingPackage) {
      // Edit paket
      setPackages(packages.map(p => p.id === editingPackage.id ? { ...p, speed: packageForm.speed, price: Number(packageForm.price) } : p));
      triggerNotification('Paket internet berhasil diperbarui!');
    } else {
      // Tambah paket baru
      const newId = `p${Date.now().toString().slice(-4)}`;
      setPackages([...packages, { id: newId, speed: packageForm.speed, price: Number(packageForm.price) }]);
      triggerNotification('Paket internet baru berhasil ditambahkan!');
    }
    setIsPackageModalOpen(false);
  };

  const handleDeletePackage = (id) => {
    const isUsed = customers.some(c => c.packageId === id);
    if (isUsed) {
      triggerNotification('Paket tidak bisa dihapus karena masih digunakan oleh pelanggan!', 'error');
      return;
    }

    if (window.confirm('Apakah Anda yakin ingin menghapus paket ini?')) {
      setPackages(packages.filter(p => p.id !== id));
      triggerNotification('Paket berhasil dihapus!', 'warning');
    }
  };

  // ==========================================
  // UTILITY HITUNG PRORATA DI TANGGAL 1
  // ==========================================
  const calculateProrata = (packagePrice) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    
    const nextMonthFirstDay = new Date(currentYear, currentMonth + 1, 1);
    const totalDaysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    const timeDiff = nextMonthFirstDay.getTime() - today.getTime();
    const remainingDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    const pricePerDay = packagePrice / totalDaysInMonth;
    const prorataValue = Math.round(pricePerDay * remainingDays);
    
    return {
      remainingDays,
      totalDays: totalDaysInMonth,
      prorataValue: prorataValue > packagePrice ? packagePrice : prorataValue
    };
  };

  // ==========================================
  // LOGIC MANAJEMEN PELANGGAN
  // ==========================================
  const handleOpenCustomerModal = (customer = null) => {
    if (customer) {
      setEditingCustomer(customer);
      setCustomerForm({ ...customer });
    } else {
      // Set default packageId ke paket pertama yang tersedia
      const defaultPkgId = packages.length > 0 ? packages[0].id : '';
      setEditingCustomer(null);
      setCustomerForm({
        name: '', phone: '', address: '', packageId: defaultPkgId, status: 'Aktif',
        odpCode: '', latitude: '', longitude: '', ktpPhoto: '', homePhoto: ''
      });
    }
    setIsCustomerModalOpen(true);
  };

  const handleSaveCustomer = (e) => {
    e.preventDefault();
    if (!customerForm.name || !customerForm.phone) {
      triggerNotification('Nama dan Nomor HP wajib diisi!', 'error');
      return;
    }

    if (editingCustomer) {
      setCustomers(customers.map(c => c.id === editingCustomer.id ? { ...c, ...customerForm } : c));
      triggerNotification('Data pelanggan berhasil diupdate!');
    } else {
      const newId = `TIV-${String(customers.length + 1).padStart(3, '0')}`;
      const selectedPkg = packages.find(p => p.id === customerForm.packageId);
      
      if (!selectedPkg) {
        triggerNotification('Pilihan paket tidak valid!', 'error');
        return;
      }

      const prorata = calculateProrata(selectedPkg.price);

      const newCust = {
        ...customerForm,
        id: newId,
        joinDate: new Date().toISOString().split('T')[0],
        lastPaidDate: 'Belum Bayar (Menunggu Prorata)'
      };

      setCustomers([...customers, newCust]);

      setTransactions([
        ...transactions,
        {
          id: `T-${Date.now().toString().slice(-4)}`,
          type: 'Pendapatan',
          category: 'Prorata Registrasi',
          amount: prorata.prorataValue,
          date: new Date().toISOString().split('T')[0],
          desc: `Tagihan Prorata ${newCust.name} (${prorata.remainingDays} hari s/d Tgl 1)`
        }
      ]);

      triggerNotification(`Pelanggan baru terdaftar! Prorata tagihan: Rp ${prorata.prorataValue.toLocaleString()}`);
    }
    setIsCustomerModalOpen(false);
  };

  const handleDeleteCustomer = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus pelanggan ini?')) {
      setCustomers(customers.filter(c => c.id !== id));
      triggerNotification('Pelanggan berhasil dihapus!', 'warning');
    }
  };

  const handlePhotoUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomerForm({ ...customerForm, [field]: reader.result });
        triggerNotification(`Foto ${field === 'ktpPhoto' ? 'KTP' : 'Rumah'} berhasil diunggah!`);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCustomerForm({
            ...customerForm,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          });
          triggerNotification('Titik koordinat berhasil dikunci!');
        },
        () => {
          triggerNotification('Gagal mendapatkan lokasi. Pastikan izin GPS aktif.', 'error');
        }
      );
    } else {
      triggerNotification('Browser tidak mendukung Geolocation.', 'error');
    }
  };

  // ==========================================
  // LOGIC TRANSAKSI & PEMBUKUAN
  // ==========================================
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!txForm.amount || isNaN(txForm.amount)) {
      triggerNotification('Masukkan nominal uang yang valid!', 'error');
      return;
    }
    const newTx = {
      id: `T-${Date.now().toString().slice(-4)}`,
      type: txForm.type,
      category: txForm.category,
      amount: parseFloat(txForm.amount),
      date: txForm.date,
      desc: txForm.desc || 'Tanpa keterangan'
    };

    setTransactions([newTx, ...transactions]);
    setIsTxModalOpen(false);
    setTxForm({ type: 'Pendapatan', category: 'Bulanan Wifi', amount: '', date: new Date().toISOString().split('T')[0], desc: '' });
    triggerNotification('Transaksi berhasil dicatat!');
  };

  const handlePayBill = (customer) => {
    const pkg = packages.find(p => p.id === customer.packageId);
    if (!pkg) {
      triggerNotification('Paket tidak ditemukan untuk menghitung tagihan!', 'error');
      return;
    }
    const newTx = {
      id: `T-${Date.now().toString().slice(-4)}`,
      type: 'Pendapatan',
      category: 'Bulanan Wifi',
      amount: pkg.price,
      date: new Date().toISOString().split('T')[0],
      desc: `Pembayaran Bulanan - ${customer.name} (${customer.id})`
    };

    setTransactions([newTx, ...transactions]);
    setCustomers(customers.map(c => c.id === customer.id ? { ...c, lastPaidDate: new Date().toISOString().split('T')[0] } : c));
    triggerNotification(`Pembayaran Rp ${pkg.price.toLocaleString()} untuk ${customer.name} sukses!`);
  };

  // ==========================================
  // KIRIM TAGIHAN VIA WHATSAPP
  // ==========================================
  const handleSendWA = (customer) => {
    const pkg = packages.find(p => p.id === customer.packageId);
    if (!pkg) {
      triggerNotification('Paket tidak ditemukan!', 'error');
      return;
    }
    const message = `Halo Bapak/Ibu *${customer.name}*,\n\nKami dari *TIVA NETWORK* menginformasikan tagihan internet Anda untuk paket *${pkg.speed}* sebesar *Rp ${pkg.price.toLocaleString()}*.\n\nHarap melakukan pembayaran paling lambat tanggal 1 bulan ini agar terhindar dari pemutusan otomatis.\n\n_Abaikan jika sudah melakukan pembayaran._\nTerima kasih.`;
    const encodedText = encodeURIComponent(message);
    const waUrl = `https://wa.me/${customer.phone.replace(/[^0-9]/g, '')}?text=${encodedText}`;
    window.open(waUrl, '_blank');
    triggerNotification(`Membuka WhatsApp untuk ${customer.name}`);
  };

  // ==========================================
  // SIMULASI KONEKSI MIKROTIK
  // ==========================================
  const testMikrotikConnection = () => {
    setIsConnecting(true);
    setMikrotikLogs(prev => [...prev, `Menghubungkan ke ${mikrotikConfig.host}:${mikrotikConfig.port}...`]);
    
    setTimeout(() => {
      setIsConnecting(false);
      setMikrotikConfig(prev => ({ ...prev, isConnected: true }));
      setMikrotikLogs(prev => [
        ...prev,
        'OK: Terhubung ke RouterOS!',
        'System: MikroTik RouterBoard 951Ui-2HnD',
        'Hotspot/PPPoE: Mendeteksi 2 Active Sessions',
        'Traffic: Ether1-Gateway Rx: 4.2Mbps | Tx: 12.8Mbps'
      ]);
      triggerNotification('Koneksi MikroTik Berhasil (Simulasi)!');
    }, 2000);
  };

  const disconnectMikrotik = () => {
    setMikrotikConfig(prev => ({ ...prev, isConnected: false }));
    setMikrotikLogs(prev => [...prev, 'Disconnected: Sesi ditutup oleh pengguna.']);
    triggerNotification('Koneksi MikroTik Terputus', 'warning');
  };

  // ==========================================
  // KALKULASI LAPORAN & STATISTIK
  // ==========================================
  const totalRevenue = transactions
    .filter(t => t.type === 'Pendapatan')
    .reduce((sum, curr) => sum + curr.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'Pengeluaran')
    .reduce((sum, curr) => sum + curr.amount, 0);

  const netProfit = totalRevenue - totalExpense;

  const countCustomersByStatus = (status) => {
    return customers.filter(c => c.status === status).length;
  };

  // RENDER LOGIN SCREEN JIKA BELUM LOGIN
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center px-4 font-sans text-white">
        <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 max-w-md w-full border border-slate-700">
          <div className="flex flex-col items-center mb-6">
            <div className="p-4 bg-teal-500 rounded-full mb-3 text-slate-900 shadow-lg shadow-teal-500/20">
              <Wifi size={38} className="animate-pulse" />
            </div>
            <h1 className="text-2xl font-black tracking-wider text-teal-400">TIVA NETWORK</h1>
            <p className="text-slate-400 text-sm mt-1">Billing & Management ISP System</p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 bg-red-900/50 border border-red-500/40 text-red-200 text-sm rounded-lg flex items-center gap-2">
              <AlertTriangle size={18} />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1">Username</label>
              <input 
                type="text"
                className="w-full bg-slate-750 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-teal-400 transition"
                placeholder="Masukkan username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-1">Password</label>
              <input 
                type="password"
                className="w-full bg-slate-750 border border-slate-600 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-teal-400 transition"
                placeholder="Masukkan password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-teal-500/20 transition-all duration-200 flex justify-center items-center gap-2"
            >
              <Key size={18} />
              Masuk Aplikasi
            </button>
          </form>

          <div className="mt-6 border-t border-slate-700/60 pt-4 text-center text-xs text-slate-400">
            <p>Demo Akun: <span className="text-teal-400">admin / admin123</span> atau <span className="text-teal-400">operator / op123</span></p>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-500">© 2026 Tiva Network. All rights reserved.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col md:flex-row">
      
      {/* NOTIFIKASI TOAST */}
      {notification && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-4 rounded-xl shadow-2xl flex items-center gap-3 transition-transform animate-bounce border ${
          notification.type === 'error' ? 'bg-red-900 border-red-500 text-red-100' :
          notification.type === 'warning' ? 'bg-amber-900 border-amber-500 text-amber-100' :
          'bg-teal-900 border-teal-500 text-teal-100'
        }`}>
          <CheckCircle size={20} />
          <span className="font-semibold text-sm">{notification.text}</span>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-slate-900 flex-shrink-0 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/20 rounded-lg text-teal-400">
              <Wifi size={24} />
            </div>
            <div>
              <h2 className="font-black text-lg tracking-wider text-teal-400 leading-tight">TIVA</h2>
              <p className="text-xs text-slate-400">NETWORK Billing</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Login sebagai:</p>
            <p className="font-bold text-teal-300 text-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {currentUser.username} ({currentUser.role})
            </p>
          </div>
          <button 
            onClick={() => {
              setCurrentUser(null);
              triggerNotification('Anda telah keluar sistem', 'info');
            }}
            className="p-1.5 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-lg transition"
            title="Keluar"
          >
            <LogOut size={16} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'dashboard' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <BarChart2 size={18} />
            Dashboard
          </button>

          <button 
            onClick={() => setActiveTab('customers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'customers' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Users size={18} />
            Pelanggan ({customers.length})
          </button>

          <button 
            onClick={() => setActiveTab('pembukuan')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'pembukuan' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <DollarSign size={18} />
            Pembukuan & Kas
          </button>

          <button 
            onClick={() => setActiveTab('packages')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'packages' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Database size={18} />
            Daftar Paket ({packages.length})
          </button>

          <button 
            onClick={() => setActiveTab('mikrotik')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'mikrotik' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Settings size={18} />
            MikroTik Gateway
          </button>

          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              activeTab === 'users' ? 'bg-teal-500 text-slate-950 font-bold' : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Key size={18} />
            Manajemen Akun
          </button>
        </nav>
        
        <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
          Tiva Network v1.1.0
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        
        {/* ==========================================
            TAB 1: DASHBOARD
            ========================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Dashboard Tiva Network</h1>
                <p className="text-slate-400">Ringkasan kondisi finansial dan operasional ISP hari ini.</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsTxModalOpen(true)}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition text-sm"
                >
                  <Plus size={16} /> Catat Transaksi
                </button>
              </div>
            </div>

            {/* CARD WIDGET OPERASIONAL & KEUANGAN */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Pendapatan</p>
                  <p className="text-2xl font-bold mt-1 text-emerald-400">Rp {totalRevenue.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                  <ArrowUpRight size={24} />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Pengeluaran</p>
                  <p className="text-2xl font-bold mt-1 text-rose-400 font-mono">Rp {totalExpense.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl">
                  <ArrowDownRight size={24} />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Kas Bersih (Profit)</p>
                  <p className="text-2xl font-bold mt-1 text-teal-400">Rp {netProfit.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-teal-500/10 text-teal-400 rounded-xl">
                  <DollarSign size={24} />
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Total Pelanggan</p>
                  <p className="text-2xl font-bold mt-1">{customers.length} User</p>
                </div>
                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                  <Users size={24} />
                </div>
              </div>
            </div>

            {/* DETAIL STATUS PELANGGAN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-emerald-950/30 border border-emerald-500/20 p-5 rounded-2xl flex items-center gap-4">
                <div className="p-3 bg-emerald-500 text-slate-950 rounded-xl">
                  <UserCheck size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Pelanggan Aktif</p>
                  <h3 className="text-3xl font-extrabold text-emerald-400">{countCustomersByStatus('Aktif')}</h3>
                </div>
              </div>

              <div className="bg-amber-950/30 border border-amber-500/20 p-5 rounded-2xl flex items-center gap-4">
                <div className="p-3 bg-amber-500 text-slate-950 rounded-xl">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Pelanggan Diisolir</p>
                  <h3 className="text-3xl font-extrabold text-amber-400">{countCustomersByStatus('Isolir')}</h3>
                </div>
              </div>

              <div className="bg-rose-950/30 border border-rose-500/20 p-5 rounded-2xl flex items-center gap-4">
                <div className="p-3 bg-rose-500 text-slate-950 rounded-xl">
                  <UserX size={24} />
                </div>
                <div>
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Pelanggan Putus</p>
                  <h3 className="text-3xl font-extrabold text-rose-400">{countCustomersByStatus('Putus')}</h3>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-4">
                <div className="p-1.5 bg-yellow-500/10 text-yellow-400 rounded">
                  <AlertTriangle size={18} />
                </div>
                <h3 className="font-bold text-lg text-yellow-300">Sistem Tagihan Prorata Tanggal 1</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Tiva Network menggunakan sistem penagihan prorata otomatis. Pelanggan baru yang mendaftar di tengah bulan akan dikenakan biaya proporsional sesuai jumlah hari tersisa hingga <strong>Tanggal 1</strong> bulan berikutnya. Pada Tanggal 1 berikutnya, tagihan bulanan penuh akan diterbitkan secara otomatis.
              </p>
            </div>

            {/* TRANSAKSI TERAKHIR */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <h3 className="font-bold text-lg">Catatan Kas / Transaksi Terakhir</h3>
                <button 
                  onClick={() => setActiveTab('pembukuan')}
                  className="text-teal-400 hover:text-teal-300 text-sm font-semibold flex items-center gap-1"
                >
                  Lihat Semua <ArrowUpRight size={14} />
                </button>
              </div>
              <div className="divide-y divide-slate-800">
                {transactions.slice(0, 5).map((t) => (
                  <div key={t.id} className="p-4 flex items-center justify-between hover:bg-slate-850 transition">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-lg ${t.type === 'Pendapatan' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {t.type === 'Pendapatan' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{t.desc}</p>
                        <p className="text-xs text-slate-400">{t.category} • {t.date}</p>
                      </div>
                    </div>
                    <p className={`font-mono font-bold ${t.type === 'Pendapatan' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.type === 'Pendapatan' ? '+' : '-'} Rp {t.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 2: DATA PELANGGAN
            ========================================== */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Data Pelanggan Wifi</h1>
                <p className="text-slate-400">Total terdaftar: {customers.length} Pelanggan</p>
              </div>
              <button 
                onClick={() => handleOpenCustomerModal()}
                disabled={packages.length === 0}
                className="bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Plus size={18} /> Daftarkan Pelanggan Baru
              </button>
            </div>

            {packages.length === 0 && (
              <div className="bg-amber-950/40 border border-amber-500/40 p-4 rounded-xl text-amber-200 text-sm">
                ⚠️ Anda harus membuat paket internet terlebih dahulu di menu <strong>Daftar Paket</strong> sebelum bisa menambahkan pelanggan baru!
              </div>
            )}

            {/* TABEL PELANGGAN */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-850 border-b border-slate-800 text-slate-300 text-xs font-semibold tracking-wider uppercase">
                      <th className="p-4">ID / Pelanggan</th>
                      <th className="p-4">Kontak / Alamat</th>
                      <th className="p-4">Paket / ODP</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Pembayaran Terakhir</th>
                      <th className="p-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-sm">
                    {customers.map((c) => {
                      const pkg = packages.find(p => p.id === c.packageId) || { speed: 'Kustom/Terhapus', price: 0 };
                      return (
                        <tr key={c.id} className="hover:bg-slate-850/50 transition">
                          <td className="p-4">
                            <div className="font-bold text-teal-400">{c.id}</div>
                            <div className="font-semibold text-slate-100">{c.name}</div>
                          </td>
                          <td className="p-4">
                            <div>{c.phone}</div>
                            <div className="text-xs text-slate-400 max-w-[200px] truncate">{c.address}</div>
                          </td>
                          <td className="p-4">
                            <div className="font-semibold">{pkg.speed} - Rp {pkg.price.toLocaleString()}</div>
                            <div className="text-xs text-indigo-400 font-mono">{c.odpCode || 'No ODP'}</div>
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              c.status === 'Aktif' ? 'bg-emerald-500/10 text-emerald-400' :
                              c.status === 'Isolir' ? 'bg-amber-500/10 text-amber-400' :
                              'bg-rose-500/10 text-rose-400'
                            }`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="p-4 text-xs">
                            <div className="text-slate-300">{c.lastPaidDate}</div>
                            {c.lastPaidDate.includes('Belum') && (
                              <button 
                                onClick={() => handlePayBill(c)}
                                className="mt-1 text-teal-400 hover:underline font-bold flex items-center gap-1"
                              >
                                Bayar Tagihan Sekarang
                              </button>
                            )}
                          </td>
                          <td className="p-4">
                            <div className="flex items-center justify-center gap-2">
                              <button 
                                onClick={() => handleSendWA(c)}
                                className="p-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 rounded-lg transition"
                                title="Kirim Tagihan WA"
                              >
                                <Send size={16} />
                              </button>
                              <button 
                                onClick={() => handleOpenCustomerModal(c)}
                                className="p-2 bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-slate-300 rounded-lg transition"
                                title="Edit Pelanggan"
                              >
                                <Edit3 size={16} />
                              </button>
                              <button 
                                onClick={() => handleDeleteCustomer(c.id)}
                                className="p-2 bg-slate-800 hover:bg-rose-500 hover:text-white text-slate-300 rounded-lg transition"
                                title="Hapus"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 3: PEMBUKUAN & KAS
            ========================================== */}
        {activeTab === 'pembukuan' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Pembukuan Keuangan</h1>
                <p className="text-slate-400">Arus kas masuk dan keluar operasional Tiva Network</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsTxModalOpen(true)}
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 transition"
                >
                  <Plus size={18} /> Tambah Log Kas
                </button>
              </div>
            </div>

            {/* STATISTIK RINGKAS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <p className="text-sm text-slate-400">Total Pemasukan</p>
                <h2 className="text-2xl font-bold mt-1 text-emerald-400">Rp {totalRevenue.toLocaleString()}</h2>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <p className="text-sm text-slate-400">Total Pengeluaran</p>
                <h2 className="text-2xl font-bold mt-1 text-rose-400">Rp {totalExpense.toLocaleString()}</h2>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
                <p className="text-sm text-slate-400">Saldo Bersih Saat Ini</p>
                <h2 className="text-2xl font-bold mt-1 text-teal-400 font-mono">Rp {netProfit.toLocaleString()}</h2>
              </div>
            </div>

            {/* TABEL MUTASI KAS */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-800">
                <h3 className="font-bold text-lg">Mutasi Rekening & Kas Buku</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-850 border-b border-slate-800 text-slate-300 text-xs font-semibold uppercase">
                      <th className="p-4">Tanggal / ID</th>
                      <th className="p-4">Jenis Transaksi</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Keterangan</th>
                      <th className="p-4 text-right">Nominal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-sm">
                    {transactions.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-850/50 transition">
                        <td className="p-4">
                          <div className="font-bold">{t.date}</div>
                          <div className="text-xs text-slate-400">{t.id}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            t.type === 'Pendapatan' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                          }`}>
                            {t.type}
                          </span>
                        </td>
                        <td className="p-4 font-semibold text-slate-300">{t.category}</td>
                        <td className="p-4 text-slate-400">{t.desc}</td>
                        <td className={`p-4 text-right font-bold font-mono ${
                          t.type === 'Pendapatan' ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          {t.type === 'Pendapatan' ? '+' : '-'} Rp {t.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 4: DAFTAR PAKET (CRUD SEKARANG AKTIF)
            ========================================== */}
        {activeTab === 'packages' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black">Pilihan Paket Tiva Network</h1>
                <p className="text-slate-400">Kelola, tambah, atau perbarui kecepatan internet beserta tarif berlangganan.</p>
              </div>
              <button 
                onClick={() => handleOpenPackageModal()}
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition"
              >
                <Plus size={18} /> Buat Paket Baru
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div key={pkg.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-teal-500 text-slate-950 text-xs uppercase font-extrabold px-3 py-1 rounded-bl-lg">
                    Paket WiFi
                  </div>
                  <div className="space-y-4">
                    <div className="p-3 bg-teal-500/10 text-teal-400 w-fit rounded-xl">
                      <Wifi size={28} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black">{pkg.speed}</h3>
                      <p className="text-slate-400 text-sm">Kecepatan download & upload tanpa batasan kuota.</p>
                    </div>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col gap-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-400">Harga Bulanan</span>
                      <span className="text-xl font-bold text-teal-400 font-mono">Rp {pkg.price.toLocaleString()}/bln</span>
                    </div>
                    <div className="flex gap-2 pt-2 border-t border-slate-800/50">
                      <button
                        onClick={() => handleOpenPackageModal(pkg)}
                        className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                      >
                        <Edit3 size={13} /> Edit
                      </button>
                      <button
                        onClick={() => handleDeletePackage(pkg.id)}
                        className="bg-slate-800 hover:bg-rose-500/20 text-rose-400 py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center transition"
                        title="Hapus Paket"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="font-bold text-lg mb-2">💡 Tips Pengelolaan Paket:</h3>
              <ul className="text-slate-300 text-sm space-y-1.5 list-disc pl-5">
                <li>Mengedit nama atau harga paket akan secara instan mempengaruhi kalkulasi tagihan pelanggan yang sedang terikat paket tersebut.</li>
                <li>Sistem tidak akan mengizinkan Anda menghapus suatu paket apabila paket tersebut masih digunakan secara aktif oleh satu atau lebih pelanggan.</li>
              </ul>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 5: MIKROTIK GATEWAY SIMULATION
            ========================================== */}
        {activeTab === 'mikrotik' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-black">MikroTik Router API Gateway</h1>
              <p className="text-slate-400">Koneksikan Tiva Network dengan sistem billing router untuk isolir pelanggan otomatis.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 h-fit">
                <h3 className="font-bold text-lg">Konfigurasi Koneksi</h3>
                
                <div>
                  <label className="block text-xs text-slate-400 mb-1">IP Address / Host</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                    value={mikrotikConfig.host}
                    onChange={(e) => setMikrotikConfig({ ...mikrotikConfig, host: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Username</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                    value={mikrotikConfig.user}
                    onChange={(e) => setMikrotikConfig({ ...mikrotikConfig, user: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Password API</label>
                  <input 
                    type="password" 
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                    value={mikrotikConfig.pass}
                    onChange={(e) => setMikrotikConfig({ ...mikrotikConfig, pass: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Port</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                      value={mikrotikConfig.port}
                      onChange={(e) => setMikrotikConfig({ ...mikrotikConfig, port: e.target.value })}
                    />
                  </div>
                  <div className="flex items-end">
                    {mikrotikConfig.isConnected ? (
                      <button 
                        onClick={disconnectMikrotik}
                        className="w-full bg-rose-500 hover:bg-rose-400 text-white font-bold py-2 rounded-lg text-xs"
                      >
                        Disconnect
                      </button>
                    ) : (
                      <button 
                        onClick={testMikrotikConnection}
                        disabled={isConnecting}
                        className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2 rounded-lg text-xs flex justify-center items-center gap-1"
                      >
                        {isConnecting ? <RefreshCw className="animate-spin" size={14} /> : 'Connect'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <div className={`w-3.5 h-3.5 rounded-full ${mikrotikConfig.isConnected ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'}`}></div>
                  <span className="text-xs font-semibold">{mikrotikConfig.isConnected ? 'STATUS: TERHUBUNG' : 'STATUS: DISCONNECTED'}</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl col-span-2 overflow-hidden flex flex-col justify-between">
                <div className="bg-slate-850 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-bold tracking-wider uppercase text-slate-400">Terminal Log MikroTik RouterOS</span>
                  <span className="text-xs text-slate-400 font-mono">Tiva Router v6.48</span>
                </div>
                <div className="p-6 font-mono text-xs text-slate-300 space-y-2 bg-slate-950 min-h-[300px]">
                  {mikrotikLogs.map((log, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="text-teal-400">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            TAB 6: MANAJEMEN AKUN
            ========================================== */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-black">Manajemen Akun Operator</h1>
              <p className="text-slate-400">Konfigurasi hak akses login untuk mengoperasikan aplikasi Tiva Network.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
                <h3 className="font-bold text-lg">Buat Akun Akses Baru</h3>
                <form onSubmit={handleCreateUser} className="space-y-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Username Baru</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                      placeholder="Contoh: staff_admin"
                      value={newUserForm.username}
                      onChange={(e) => setNewUserForm({ ...newUserForm, username: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Password</label>
                    <input 
                      type="password" 
                      className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white" 
                      placeholder="Masukkan password kuat"
                      value={newUserForm.password}
                      onChange={(e) => setNewUserForm({ ...newUserForm, password: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Hak Akses Role</label>
                    <select 
                      className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                      value={newUserForm.role}
                      onChange={(e) => setNewUserForm({ ...newUserForm, role: e.target.value })}
                    >
                      <option value="Operator">Operator (Hanya Edit & Tambah)</option>
                      <option value="Super Admin">Super Admin (Akses Penuh)</option>
                    </select>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-2.5 rounded-lg text-sm flex justify-center items-center gap-1 transition mt-4"
                  >
                    <Plus size={16} /> Buat Akun
                  </button>
                </form>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl col-span-2 overflow-hidden">
                <div className="p-6 border-b border-slate-800">
                  <h3 className="font-bold text-lg">Daftar Akun dengan Akses Aktif</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-850 border-b border-slate-800 text-slate-300 text-xs font-semibold uppercase">
                        <th className="p-4">Username</th>
                        <th className="p-4">Peran (Role)</th>
                        <th className="p-4">Password Aktif</th>
                        <th className="p-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-sm">
                      {systemUsers.map((user) => (
                        <tr key={user.username} className="hover:bg-slate-850/50 transition">
                          <td className="p-4 font-bold text-teal-400">{user.username}</td>
                          <td className="p-4">
                            <span className="bg-slate-800 text-slate-300 px-2.5 py-1 rounded text-xs font-semibold">
                              {user.role}
                            </span>
                          </td>
                          <td className="p-4 font-mono text-xs">•••••••• (Terproteksi)</td>
                          <td className="p-4">
                            <div className="flex justify-center">
                              <button 
                                onClick={() => handleDeleteUser(user.username)}
                                className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded transition"
                                title="Hapus Akun"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ==========================================
          MODAL 1: TAMBAH & EDIT PELANGGAN
          ========================================== */}
      {isCustomerModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-black">{editingCustomer ? 'Edit Data Pelanggan' : 'Daftarkan Pelanggan Baru'}</h2>
              <button 
                onClick={() => setIsCustomerModalOpen(false)}
                className="text-slate-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveCustomer} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Nama Lengkap Pelanggan</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                    value={customerForm.name}
                    onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Nomor HP / WhatsApp (Format: 62xx)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: 628123456789"
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                    value={customerForm.phone}
                    onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Alamat Lengkap Rumah</label>
                <textarea 
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  rows="2"
                  value={customerForm.address}
                  onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Pilih Paket</label>
                  <select 
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                    value={customerForm.packageId}
                    onChange={(e) => setCustomerForm({ ...customerForm, packageId: e.target.value })}
                  >
                    {packages.map(p => (
                      <option key={p.id} value={p.id}>{p.speed} - Rp {p.price.toLocaleString()}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Kode ODP</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: ODP-TIV-A01"
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                    value={customerForm.odpCode}
                    onChange={(e) => setCustomerForm({ ...customerForm, odpCode: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Status Langganan</label>
                  <select 
                    className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                    value={customerForm.status}
                    onChange={(e) => setCustomerForm({ ...customerForm, status: e.target.value })}
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Putus">Putus</option>
                    <option value="Isolir">Isolir</option>
                  </select>
                </div>
              </div>

              <div className="border border-slate-800 p-4 rounded-xl bg-slate-850 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-300">Share Lokasi GPS Pelanggan</span>
                  <button 
                    type="button"
                    onClick={handleGetCurrentLocation}
                    className="text-xs bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-2.5 py-1 rounded flex items-center gap-1 transition"
                  >
                    <MapPin size={12} /> Ambil Lokasi Sekarang
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-0.5">Latitude</label>
                    <input 
                      type="text" 
                      placeholder="-6.123456"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                      value={customerForm.latitude}
                      onChange={(e) => setCustomerForm({ ...customerForm, latitude: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-0.5">Longitude</label>
                    <input 
                      type="text" 
                      placeholder="106.123456"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white"
                      value={customerForm.longitude}
                      onChange={(e) => setCustomerForm({ ...customerForm, longitude: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-slate-800 p-4 rounded-xl bg-slate-850 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-300 block mb-2">Upload Foto KTP</span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'ktpPhoto')}
                      className="text-xs text-slate-400 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-teal-500/10 file:text-teal-400 hover:file:bg-teal-500/20"
                    />
                  </div>
                  {customerForm.ktpPhoto && (
                    <div className="mt-3 flex items-center gap-2">
                      <img src={customerForm.ktpPhoto} alt="KTP" className="w-16 h-10 object-cover rounded border border-teal-500" />
                      <span className="text-[10px] text-teal-400">Terunggah ✓</span>
                    </div>
                  )}
                </div>

                <div className="border border-slate-800 p-4 rounded-xl bg-slate-850 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-300 block mb-2">Upload Foto Rumah / ODP</span>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(e, 'homePhoto')}
                      className="text-xs text-slate-400 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-teal-500/10 file:text-teal-400 hover:file:bg-teal-500/20"
                    />
                  </div>
                  {customerForm.homePhoto && (
                    <div className="mt-3 flex items-center gap-2">
                      <img src={customerForm.homePhoto} alt="Rumah" className="w-16 h-10 object-cover rounded border border-teal-500" />
                      <span className="text-[10px] text-teal-400">Terunggah ✓</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsCustomerModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2 rounded-lg text-sm transition"
                >
                  Simpan Pelanggan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: EDIT / TAMBAH PAKET INTERNET (BARU)
          ========================================== */}
      {isPackageModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-black">{editingPackage ? 'Edit Paket Internet' : 'Buat Paket Baru'}</h2>
              <button 
                onClick={() => setIsPackageModalOpen(false)}
                className="text-slate-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSavePackage} className="p-6 space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Nama / Kecepatan Paket</label>
                <input 
                  type="text" 
                  required
                  placeholder="Contoh: 20 Mbps"
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={packageForm.speed}
                  onChange={(e) => setPackageForm({ ...packageForm, speed: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Harga Bulanan (Rp)</label>
                <input 
                  type="number" 
                  required
                  placeholder="Contoh: 220000"
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={packageForm.price}
                  onChange={(e) => setPackageForm({ ...packageForm, price: e.target.value })}
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsPackageModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2 rounded-lg text-sm transition"
                >
                  Simpan Paket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 3: CATAT TRANSAKSI KAS BARU
          ========================================== */}
      {isTxModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h2 className="text-xl font-black">Catat Log Kas Manual</h2>
              <button 
                onClick={() => setIsTxModalOpen(false)}
                className="text-slate-400 hover:text-white text-xl font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="p-6 space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Jenis Log Kas</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    type="button"
                    onClick={() => setTxForm({ ...txForm, type: 'Pendapatan' })}
                    className={`py-2 px-4 rounded-lg text-sm font-bold border transition ${
                      txForm.type === 'Pendapatan' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-850 border-slate-750 text-slate-400'
                    }`}
                  >
                    Pemasukan (+)
                  </button>
                  <button 
                    type="button"
                    onClick={() => setTxForm({ ...txForm, type: 'Pengeluaran' })}
                    className={`py-2 px-4 rounded-lg text-sm font-bold border transition ${
                      txForm.type === 'Pengeluaran' ? 'bg-rose-500/20 border-rose-500 text-rose-400' : 'bg-slate-850 border-slate-750 text-slate-400'
                    }`}
                  >
                    Pengeluaran (-)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Nominal (Rupiah)</label>
                <input 
                  type="number" 
                  required
                  placeholder="Contoh: 150000"
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={txForm.amount}
                  onChange={(e) => setTxForm({ ...txForm, amount: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Kategori</label>
                <select 
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={txForm.category}
                  onChange={(e) => setTxForm({ ...txForm, category: e.target.value })}
                >
                  <option value="Bulanan Wifi">Bulanan Wifi (Langganan)</option>
                  <option value="Prorata Registrasi">Prorata Registrasi</option>
                  <option value="Pembelian Kabel">Pembelian Alat / Kabel</option>
                  <option value="Listrik / O&M">Operasional / Listrik / O&M</option>
                  <option value="Lain-lain">Lain-lain</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Tanggal Transaksi</label>
                <input 
                  type="date" 
                  required
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={txForm.date}
                  onChange={(e) => setTxForm({ ...txForm, date: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Keterangan Tambahan</label>
                <input 
                  type="text" 
                  placeholder="Keterangan transaksi..."
                  className="w-full bg-slate-850 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-teal-400"
                  value={txForm.desc}
                  onChange={(e) => setTxForm({ ...txForm, desc: e.target.value })}
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsTxModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2 rounded-lg text-sm transition"
                >
                  Simpan Kas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

```
