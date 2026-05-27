```react
import React, { useState, useEffect } from 'react';

// --- DATABASE DEFAULT CADANGAN ---
const defaultAccounts = [
  { id: 'ACC-01', name: 'Devin Admin', username: 'admin', password: '123', role: 'Admin' },
  { id: 'ACC-02', name: 'Staff Lapangan', username: 'staff', password: '123', role: 'Staff' }
];

const defaultPackages = [
  { id: 'PKT-05', name: 'Tiva Lite 5 Mbps', speed: '5 Mbps', price: 125000 },
  { id: 'PKT-10', name: 'Tiva Medium 10 Mbps', speed: '10 Mbps', price: 160000 },
  { id: 'PKT-15', name: 'Tiva Premium 15 Mbps', speed: '15 Mbps', price: 190000 }
];

const defaultCustomers = [
  { 
    id: 'TIV-001', 
    name: 'Ahmad Subarjo', 
    phone: '081234567890', 
    address: 'Jl. Margonda Raya No. 12, Depok', 
    packageId: 'PKT-10', 
    packageName: 'Tiva Medium 10 Mbps', 
    price: 160000, 
    status: 'Aktif', 
    odpCode: 'ODP-MGD-01',
    gps: '-6.3728, 106.8271',
    ktpPhoto: '',
    housePhoto: '',
    joinDate: '2026-05-01'
  },
  { 
    id: 'TIV-002', 
    name: 'Siti Rahmawati', 
    phone: '085777888999', 
    address: 'Perum Gading Indah Blok C3, Depok', 
    packageId: 'PKT-05', 
    packageName: 'Tiva Lite 5 Mbps', 
    price: 125000, 
    status: 'Isolir', 
    odpCode: 'ODP-GDI-04',
    gps: '-6.3811, 106.8329',
    ktpPhoto: '',
    housePhoto: '',
    joinDate: '2026-05-15'
  }
];

const defaultInvoices = [
  { id: 'INV-202605-001', customerId: 'TIV-001', customerName: 'Ahmad Subarjo', month: 'Mei 2026', amount: 160000, status: 'Lunas', payDate: '2026-05-01' },
  { id: 'INV-202605-002', customerId: 'TIV-002', customerName: 'Siti Rahmawati', month: 'Mei 2026', amount: 125000, status: 'Belum Bayar', payDate: '' }
];

const defaultCashflow = [
  { id: 'CSH-01', type: 'Pemasukan', item: 'Pembayaran INV-202605-001 Ahmad Subarjo', category: 'Layanan Internet', amount: 160000, date: '2026-05-01', executor: 'admin' },
  { id: 'CSH-02', type: 'Pengeluaran', item: 'Beli Kabel Dropcore 1 Roll', category: 'Alat & Bahan', amount: 350000, date: '2026-05-10', executor: 'admin' }
];

const defaultMikrotikConfig = {
  ip: '192.168.88.1',
  user: 'admin',
  pass: 'tivanet123',
  port: '8728',
  status: 'Disconnected'
};

export default function App() {
  // --- PERSISTENSI STATE DENGAN LOCALSTORAGE ---
  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem('tivanet_accounts');
    return saved ? JSON.parse(saved) : defaultAccounts;
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('tivanet_customers');
    return saved ? JSON.parse(saved) : defaultCustomers;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('tivanet_invoices');
    return saved ? JSON.parse(saved) : defaultInvoices;
  });

  const [cashflow, setCashflow] = useState(() => {
    const saved = localStorage.getItem('tivanet_cashflow');
    return saved ? JSON.parse(saved) : defaultCashflow;
  });

  const [mikrotik, setMikrotik] = useState(() => {
    const saved = localStorage.getItem('tivanet_mikrotik');
    return saved ? JSON.parse(saved) : defaultMikrotikConfig;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('tivanet_isLoggedIn');
    return saved ? JSON.parse(saved) === true : false;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('tivanet_currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // --- LOCAL STORAGE SYNC EFFECTS ---
  useEffect(() => { localStorage.setItem('tivanet_accounts', JSON.stringify(accounts)); }, [accounts]);
  useEffect(() => { localStorage.setItem('tivanet_customers', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('tivanet_invoices', JSON.stringify(invoices)); }, [invoices]);
  useEffect(() => { localStorage.setItem('tivanet_cashflow', JSON.stringify(cashflow)); }, [cashflow]);
  useEffect(() => { localStorage.setItem('tivanet_mikrotik', JSON.stringify(mikrotik)); }, [mikrotik]);
  useEffect(() => { localStorage.setItem('tivanet_isLoggedIn', JSON.stringify(isLoggedIn)); }, [isLoggedIn]);
  useEffect(() => { localStorage.setItem('tivanet_currentUser', JSON.stringify(currentUser)); }, [currentUser]);

  // --- UI STATES ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [toast, setToast] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Form Pelanggan Baru & Edit
  const [customerForm, setCustomerForm] = useState({
    id: '',
    name: '',
    phone: '',
    address: '',
    packageId: 'PKT-10',
    status: 'Aktif',
    odpCode: '',
    gps: '',
    ktpPhoto: '',
    housePhoto: '',
    prorataActive: false
  });
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);

  // Form Transaksi Baru (Kas)
  const [cashForm, setCashForm] = useState({
    type: 'Pengeluaran',
    item: '',
    category: 'Alat & Bahan',
    amount: ''
  });

  // Form Akun Baru
  const [accountForm, setAccountForm] = useState({
    name: '',
    username: '',
    password: '',
    role: 'Staff'
  });

  // Mikrotik Log Console Simulator
  const [mikrotikLogs, setMikrotikLogs] = useState([
    'System Tiva Network initialized.',
    'Mikrotik connector ready.'
  ]);
  const [isConnectingMikrotik, setIsConnectingMikrotik] = useState(false);

  // --- NOTIFIKASI TOAST ---
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3500);
  };

  // --- HANDLER LOGIN & LOGOUT ---
  const handleLogin = (e) => {
    e.preventDefault();
    const found = accounts.find(acc => acc.username === loginForm.username && acc.password === loginForm.password);
    if (found) {
      setCurrentUser(found);
      setIsLoggedIn(true);
      showToast('Selamat datang kembali, ' + found.name + '!');
    } else {
      showToast('Username atau password salah!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginForm({ username: '', password: '' });
    showToast('Berhasil logout dari sistem.');
  };

  // --- HAK AKSES PENGGUNA (TAMBAH / HAPUS AKUN) ---
  const handleAddAccount = (e) => {
    e.preventDefault();
    if (!accountForm.name || !accountForm.username || !accountForm.password) {
      showToast('Harap lengkapi formulir pendaftaran akun!');
      return;
    }
    const exists = accounts.find(acc => acc.username.toLowerCase() === accountForm.username.toLowerCase());
    if (exists) {
      showToast('Username sudah terdaftar!');
      return;
    }
    const newAcc = {
      id: 'ACC-' + Date.now(),
      name: accountForm.name,
      username: accountForm.username.toLowerCase(),
      password: accountForm.password,
      role: accountForm.role
    };
    setAccounts([...accounts, newAcc]);
    setAccountForm({ name: '', username: '', password: '', role: 'Staff' });
    showToast('Akun ' + newAcc.name + ' berhasil dibuat.');
  };

  const handleDeleteAccount = (id) => {
    if (id === 'ACC-01') {
      showToast('Admin utama bawaan tidak dapat dihapus!');
      return;
    }
    if (currentUser && currentUser.id === id) {
      showToast('Anda tidak dapat menghapus akun Anda sendiri saat sedang masuk!');
      return;
    }
    setAccounts(accounts.filter(acc => acc.id !== id));
    showToast('Akun berhasil dihapus.');
  };

  // --- HITUNGAN PRORATA OTOMATIS KE TANGGAL 1 ---
  const calculateProrata = (packagePrice) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    
    // Total hari di bulan saat ini
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    // Sisa hari menuju tanggal 1 bulan berikutnya (termasuk hari ini)
    const remainingDays = totalDays - today.getDate() + 1;
    
    // Hitungan harga prorata harian
    const dailyPrice = packagePrice / totalDays;
    const proratedPrice = Math.round(dailyPrice * remainingDays);
    
    return {
      remainingDays: remainingDays,
      totalDays: totalDays,
      proratedPrice: proratedPrice
    };
  };

  // --- FUNGSI GPS DAN FILE READER (KTP/RUMAH) ---
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(6);
          const lng = position.coords.longitude.toFixed(6);
          setCustomerForm({ ...customerForm, gps: lat + ', ' + lng });
          showToast('GPS Lokasi berhasil didapatkan!');
        },
        () => {
          showToast('Gagal melacak GPS, harap aktifkan izin lokasi.');
        }
      );
    } else {
      showToast('Browser atau HP Anda tidak mendukung modul Geolocation.');
    }
  };

  const handlePhotoUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      // Batasi ukuran file agar tidak melebihi kuota LocalStorage (Maksimal 1.5MB per gambar)
      if (file.size > 1500000) {
        showToast('File terlalu besar! Batas maksimal ukuran foto adalah 1.5 MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomerForm(prev => ({ ...prev, [field]: reader.result }));
        showToast('Foto berhasil diunggah.');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- MANAJEMEN PELANGGAN (TAMBAH, EDIT, UPDATE STATUS, HAPUS) ---
  const handleSaveCustomer = (e) => {
    e.preventDefault();
    if (!customerForm.name || !customerForm.phone) {
      showToast('Nama pelanggan dan nomor WhatsApp wajib diisi!');
      return;
    }

    const selectedPkg = defaultPackages.find(p => p.id === customerForm.packageId);
    const pkgPrice = selectedPkg ? selectedPkg.price : 0;
    const pkgName = selectedPkg ? selectedPkg.name : '';

    if (isEditingCustomer) {
      // PROSES UPDATE DATA
      setCustomers(customers.map(c => {
        if (c.id === customerForm.id) {
          return {
            ...c,
            name: customerForm.name,
            phone: customerForm.phone,
            address: customerForm.address,
            packageId: customerForm.packageId,
            packageName: pkgName,
            price: pkgPrice,
            status: customerForm.status,
            odpCode: customerForm.odpCode,
            gps: customerForm.gps,
            ktpPhoto: customerForm.ktpPhoto,
            housePhoto: customerForm.housePhoto
          };
        }
        return c;
      }));
      showToast('Data pelanggan ' + customerForm.name + ' berhasil diperbarui.');
      setIsEditingCustomer(false);
    } else {
      // PROSES DAFTAR BARU
      const newCustId = 'TIV-' + String(customers.length + 1).padStart(3, '0');
      let finalPrice = pkgPrice;
      let billNotes = 'Layanan Penuh';

      // Cek apakah mendaftar prorata menuju tanggal 1
      if (customerForm.prorataActive) {
        const prorataResult = calculateProrata(pkgPrice);
        finalPrice = prorataResult.proratedPrice;
        billNotes = 'Prorata (' + prorataResult.remainingDays + ' hari)';
      }

      const newCust = {
        id: newCustId,
        name: customerForm.name,
        phone: customerForm.phone,
        address: customerForm.address,
        packageId: customerForm.packageId,
        packageName: pkgName,
        price: pkgPrice,
        status: customerForm.status,
        odpCode: customerForm.odpCode,
        gps: customerForm.gps,
        ktpPhoto: customerForm.ktpPhoto,
        housePhoto: customerForm.housePhoto,
        joinDate: new Date().toISOString().split('T')[0]
      };

      setCustomers([newCust, ...customers]);

      // Buat invoice pertama otomatis
      const newInv = {
        id: 'INV-' + Date.now(),
        customerId: newCustId,
        customerName: newCust.name,
        month: 'Pertama (' + billNotes + ')',
        amount: finalPrice,
        status: 'Belum Bayar',
        payDate: ''
      };
      setInvoices([newInv, ...invoices]);

      showToast('Pelanggan baru ' + newCust.name + ' sukses terdaftar.');
    }

    // Reset Form
    setCustomerForm({
      id: '',
      name: '',
      phone: '',
      address: '',
      packageId: 'PKT-10',
      status: 'Aktif',
      odpCode: '',
      gps: '',
      ktpPhoto: '',
      housePhoto: '',
      prorataActive: false
    });
  };

  const handleStartEdit = (cust) => {
    setCustomerForm({
      id: cust.id,
      name: cust.name,
      phone: cust.phone,
      address: cust.address,
      packageId: cust.packageId,
      status: cust.status,
      odpCode: cust.odpCode || '',
      gps: cust.gps || '',
      ktpPhoto: cust.ktpPhoto || '',
      housePhoto: cust.housePhoto || '',
      prorataActive: false
    });
    setIsEditingCustomer(true);
    setActiveTab('form-pelanggan');
  };

  const handleDeleteCustomer = (id) => {
    setCustomers(customers.filter(c => c.id !== id));
    showToast('Data pelanggan berhasil dihapus dari database.');
  };

  // --- PEMBAYARAN & GENERATE INVOICE BULANAN ---
  const handleProcessPayment = (invoiceId) => {
    let customerName = '';
    let billingAmount = 0;

    setInvoices(invoices.map(inv => {
      if (inv.id === invoiceId) {
        customerName = inv.customerName;
        billingAmount = inv.amount;
        return { ...inv, status: 'Lunas', payDate: new Date().toISOString().split('T')[0] };
      }
      return inv;
    }));

    // Otomatis catat di pembukuan kas masuk
    const newCash = {
      id: 'CSH-' + Date.now(),
      type: 'Pemasukan',
      item: 'Pembayaran ' + invoiceId + ' an ' + customerName,
      category: 'Layanan Internet',
      amount: billingAmount,
      date: new Date().toISOString().split('T')[0],
      executor: currentUser ? currentUser.username : 'system'
    };
    setCashflow([newCash, ...cashflow]);
    showToast('Pembayaran tagihan ' + invoiceId + ' berhasil diproses.');
  };

  const generateBulkInvoices = () => {
    // Generate tagihan tanggal 1 baru untuk pelanggan aktif & isolir
    const activeAndIsolated = customers.filter(c => c.status === 'Aktif' || c.status === 'Isolir');
    if (activeAndIsolated.length === 0) {
      showToast('Tidak ada pelanggan aktif atau isolir untuk ditagih.');
      return;
    }

    const nextMonth = 'Juni 2026'; // Simulasi bulan penagihan berikutnya
    const newInvs = activeAndIsolated.map((c, idx) => ({
      id: 'INV-' + Date.now() + '-' + idx,
      customerId: c.id,
      customerName: c.name,
      month: nextMonth,
      amount: c.price,
      status: 'Belum Bayar',
      payDate: ''
    }));

    setInvoices([...newInvs, ...invoices]);
    showToast('Berhasil menerbitkan ' + newInvs.length + ' tagihan bulanan baru.');
  };

  // --- KIRIM TAGIHAN KE WHATSAPP PELANGGAN ---
  const handleSendBillWhatsApp = (inv) => {
    const cust = customers.find(c => c.id === inv.customerId);
    if (!cust) {
      showToast('Detail data pelanggan tidak ditemukan!');
      return;
    }

    const cleanPhone = cust.phone.replace(/[^0-9]/g, '');
    const messageText = 
      'Yth. Bapak/Ibu ' + inv.customerName + ',\n\n' +
      'Kami dari *Tiva Network* menginfokan tagihan WiFi Anda untuk periode *' + inv.month + '*.\n' +
      '• ID Pelanggan: ' + inv.customerId + '\n' +
      '• Kode ODP: ' + (cust.odpCode || '-') + '\n' +
      '• Paket: ' + cust.packageName + '\n' +
      '• Jumlah Tagihan: *Rp ' + inv.amount.toLocaleString('id-ID') + '*\n' +
      '• Status: *' + inv.status + '*\n\n' +
      'Pembayaran mohon ditransfer sebelum jatuh tempo. Jika sudah membayar, abaikan pesan ini. Terima kasih.';

    const waUrl = 'https://api.whatsapp.com/send?phone=' + cleanPhone + '&text=' + encodeURIComponent(messageText);
    window.open(waUrl, '_blank');
    showToast('Mengalihkan ke WhatsApp Web/App...');
  };

  // --- PEMBUKUAN (PENGELUARAN & PEMASUKAN MANUAL) ---
  const handleAddCashflow = (e) => {
    e.preventDefault();
    if (!cashForm.item || !cashForm.amount) {
      showToast('Deskripsi dan nominal kas wajib diisi!');
      return;
    }

    const newCash = {
      id: 'CSH-' + Date.now(),
      type: cashForm.type,
      item: cashForm.item,
      category: cashForm.category,
      amount: parseInt(cashForm.amount),
      date: new Date().toISOString().split('T')[0],
      executor: currentUser ? currentUser.username : 'admin'
    };

    setCashflow([newCash, ...cashflow]);
    setCashForm({ type: 'Pengeluaran', item: '', category: 'Alat & Bahan', amount: '' });
    showToast('Transaksi pembukuan berhasil disimpan.');
  };

  const handleDeleteCashflow = (id) => {
    setCashflow(cashflow.filter(c => c.id !== id));
    showToast('Data pembukuan dihapus.');
  };

  // --- INTEGRASI & DIAGNOSTIK MIKROTIK (SIMULASI API/CONNECTOR) ---
  const handleConnectMikrotik = () => {
    setIsConnectingMikrotik(true);
    setMikrotikLogs(prev => [...prev, 'Attempting connections to ' + mikrotik.ip + ' port ' + mikrotik.port + '...']);
    
    setTimeout(() => {
      setIsConnectingMikrotik(false);
      setMikrotik({ ...mikrotik, status: 'Connected' });
      setMikrotikLogs(prev => [
        ...prev,
        'Successfully authenticated using user: ' + mikrotik.user,
        'Active Mikrotik OS v7.14 detected.',
        'PPPoE Server database synchronized.'
      ]);
      showToast('Koneksi Mikrotik berhasil terhubung!');
    }, 2000);
  };

  const handleSyncPPPoESecrets = () => {
    setMikrotikLogs(prev => [...prev, 'Triggering PPPoE Secret state synchronization...']);
    setTimeout(() => {
      // Sinkronkan status pelanggan aktif/isolir ke Mikrotik profile / static queue
      customers.forEach(c => {
        setMikrotikLogs(prev => [
          ...prev,
          'User: ' + c.name.toLowerCase().replace(/\s+/g, '') + ' | Profile: ' + c.packageName + ' | Status: ' + c.status
        ]);
      });
      setMikrotikLogs(prev => [...prev, 'Synchronization complete. Total ' + customers.length + ' clients updated.']);
      showToast('Sinkronisasi status pelanggan ke Mikrotik sukses!');
    }, 1500);
  };

  // --- STATISTIK & METRIK KEUANGAN ---
  const totalCustomers = customers.length;
  const activeCount = customers.filter(c => c.status === 'Aktif').length;
  const disconnectedCount = customers.filter(c => c.status === 'Putus').length;
  const isolatedCount = customers.filter(c => c.status === 'Isolir').length;

  const totalIncomes = cashflow.filter(c => c.type === 'Pemasukan').reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = cashflow.filter(c => c.type === 'Pengeluaran').reduce((sum, item) => sum + item.amount, 0);
  const netEarnings = totalIncomes - totalExpenses;

  const unpaidInvoicesAmount = invoices.filter(i => i.status === 'Belum Bayar').reduce((sum, item) => sum + item.amount, 0);

  // --- FILTER PELANGGAN ---
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    (c.odpCode && c.odpCode.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // --- LOGIN PANEL TAMPILAN ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 font-sans text-slate-100">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
          <div className="text-center">
            <span className="bg-indigo-600 text-white font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              Billing System
            </span>
            <h1 className="text-3xl font-black tracking-tight mt-2 text-white">Tiva Network</h1>
            <p className="text-slate-400 text-xs mt-1">Sistem Manajemen Pelanggan, Lokasi, ODP & Mikrotik</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Username Login</label>
              <input 
                type="text"
                placeholder="Masukkan username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Password</label>
              <input 
                type="password"
                placeholder="Masukkan password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                required
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg text-sm transition-colors shadow-lg shadow-indigo-600/20">
              Masuk Dashboard
            </button>
          </form>

          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-xs text-slate-400 space-y-1">
            <p className="font-bold text-slate-300">💡 Demo Credentials:</p>
            <p>Admin: <span className="font-mono text-indigo-400">admin</span> / password: <span className="font-mono text-indigo-400">123</span></p>
            <p>Staff: <span className="font-mono text-indigo-400">staff</span> / password: <span className="font-mono text-indigo-400">123</span></p>
          </div>
        </div>
      </div>
    );
  }

  // --- DASHBOARD ADMIN/STAFF PANEL ---
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Toast Notifikasi */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border border-indigo-500 text-slate-100 px-5 py-3 rounded-xl shadow-2xl text-sm flex items-center space-x-2">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></span>
          <span>{toast}</span>
        </div>
      )}

      {/* Header Utama */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 text-white font-black px-3 py-1.5 rounded-lg text-lg">TN</div>
          <div>
            <h1 className="text-xl font-extrabold text-white">Tiva Network</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">ISP Billing & Management</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-xs">
            <span className={`w-2 h-2 rounded-full ${mikrotik.status === 'Connected' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
            <span>Mikrotik: {mikrotik.status}</span>
          </div>

          <div className="text-right text-xs">
            <p className="font-bold text-slate-200">{currentUser?.name}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold">{currentUser?.role}</p>
          </div>

          <button 
            onClick={handleLogout}
            className="bg-slate-950 hover:bg-rose-950 hover:text-rose-400 border border-slate-800 p-2 rounded-lg text-xs transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Navigasi Menu Samping & Konten Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
          <div className="py-4 space-y-1">
            {[
              { id: 'dashboard', label: 'Monitor', icon: '📊' },
              { id: 'pelanggan', label: 'Pelanggan', icon: '👥' },
              { id: 'form-pelanggan', label: 'Daftar Baru', icon: '📝' },
              { id: 'tagihan', label: 'Tagihan WA', icon: '💵' },
              { id: 'pembukuan', label: 'Buku Kas', icon: '📔' },
              { id: 'laporan', label: 'Statistik', icon: '📈' },
              { id: 'mikrotik', label: 'Mikrotik', icon: '⚡' },
              { id: 'pengguna', label: 'Hak Akses', icon: '⚙️' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'form-pelanggan') {
                    setIsEditingCustomer(false);
                  }
                }}
                className={`w-full text-left flex flex-col md:flex-row items-center md:space-x-3 px-4 py-3 text-xs md:text-sm font-semibold border-l-4 transition-all ${
                  activeTab === tab.id
                    ? 'bg-slate-950 border-indigo-600 text-indigo-400'
                    : 'border-transparent text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                }`}
              >
                <span className="text-lg mb-1 md:mb-0">{tab.icon}</span>
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-slate-800 text-center hidden md:block">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-wide">Tiva Net Engine v2.0</p>
          </div>
        </aside>

        {/* Konten Utama Area */}
        <main className="flex-1 p-6 overflow-y-auto">

          {/* TAB 1: MONITOR & OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pelanggan Aktif</span>
                  <div className="flex items-baseline space-x-2 mt-4">
                    <span className="text-3xl font-black text-white">{activeCount}</span>
                    <span className="text-xs text-slate-500">dari {totalCustomers} total</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Isolir / Blokir</span>
                  <div className="flex items-baseline space-x-2 mt-4">
                    <span className="text-3xl font-black text-rose-500">{isolatedCount}</span>
                    <span className="text-xs text-slate-500">butuh bayar</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Saldo Kas Bersih</span>
                  <div className="mt-4">
                    <span className="text-2xl font-black text-emerald-500">Rp {netEarnings.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-col justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Piutang Belum Bayar</span>
                  <div className="mt-4">
                    <span className="text-2xl font-black text-amber-500">Rp {unpaidInvoicesAmount.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>

              {/* Status Section Detail */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 lg:col-span-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Informasi Paket WiFi Terdaftar</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {defaultPackages.map(pkg => {
                      const count = customers.filter(c => c.packageId === pkg.id).length;
                      return (
                        <div key={pkg.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
                          <p className="text-xs font-bold text-indigo-400">{pkg.name}</p>
                          <p className="text-lg font-black mt-1">Rp {pkg.price.toLocaleString('id-ID')}</p>
                          <span className="inline-block mt-3 bg-slate-900 text-[10px] font-bold text-slate-400 px-3 py-1 rounded-full">
                            {count} Pelanggan
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Metrik Status Pelanggan</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-850">
                      <span className="text-xs text-slate-300">Aktif Lancar</span>
                      <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-md font-bold">{activeCount} Rumah</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-850">
                      <span className="text-xs text-slate-300">Terisolir Tunggakan</span>
                      <span className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-md font-bold">{isolatedCount} Rumah</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 bg-slate-950 rounded-lg border border-slate-850">
                      <span className="text-xs text-slate-300">Putus Berlangganan</span>
                      <span className="text-xs bg-rose-500/10 text-rose-400 px-2.5 py-1 rounded-md font-bold">{disconnectedCount} Rumah</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DATA PELANGGAN */}
          {activeTab === 'pelanggan' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Data & Manajemen Pelanggan</h2>
                <div className="relative w-full sm:w-80">
                  <input 
                    type="text"
                    placeholder="Cari Nama, HP, ODP..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                  <span className="absolute left-3 top-2.5 text-slate-500 text-xs">🔍</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-bold">
                        <th className="p-4">Pelanggan</th>
                        <th className="p-4">Kontak & Alamat</th>
                        <th className="p-4">Paket & ODP</th>
                        <th className="p-4">Attachment / Maps</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {filteredCustomers.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="p-8 text-center text-slate-500 font-semibold">
                            Tidak ada data pelanggan ditemukan.
                          </td>
                        </tr>
                      ) : (
                        filteredCustomers.map(cust => (
                          <tr key={cust.id} className="hover:bg-slate-900/50">
                            <td className="p-4">
                              <p className="font-extrabold text-white text-sm">{cust.name}</p>
                              <p className="text-[10px] text-slate-500 font-mono">ID: {cust.id}</p>
                              <p className="text-[10px] text-slate-400 mt-1">Gabung: {cust.joinDate}</p>
                            </td>
                            <td className="p-4">
                              <p className="text-indigo-400 font-bold">{cust.phone}</p>
                              <p className="text-slate-400 text-xs mt-1 max-w-xs">{cust.address}</p>
                            </td>
                            <td className="p-4">
                              <p className="font-bold text-white">{cust.packageName}</p>
                              <p className="text-slate-400">Rp {cust.price.toLocaleString('id-ID')}/bln</p>
                              <span className="inline-block mt-1 bg-slate-950 text-[10px] font-mono font-bold text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                                ODP: {cust.odpCode || '-'}
                              </span>
                            </td>
                            <td className="p-4 space-y-2">
                              {cust.gps ? (
                                <a 
                                  href={'https://www.google.com/maps/search/?api=1&query=' + cust.gps} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center space-x-1 text-[10px] bg-indigo-600/20 text-indigo-400 border border-indigo-600/30 px-2 py-1 rounded hover:bg-indigo-600/30 transition-colors"
                                >
                                  📍 <span>Buka Peta</span>
                                </a>
                              ) : (
                                <span className="text-[10px] text-slate-600 block">Tidak ada GPS</span>
                              )}
                              
                              <div className="flex space-x-1">
                                {cust.ktpPhoto ? (
                                  <button 
                                    onClick={() => {
                                      const win = window.open();
                                      win.document.write('<img src="' + cust.ktpPhoto + '" style="max-width:100%"/>');
                                    }}
                                    className="text-[9px] bg-slate-950 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded hover:bg-slate-800"
                                  >
                                    📄 KTP
                                  </button>
                                ) : (
                                  <span className="text-[9px] text-slate-600">No KTP</span>
                                )}
                                {cust.housePhoto ? (
                                  <button 
                                    onClick={() => {
                                      const win = window.open();
                                      win.document.write('<img src="' + cust.housePhoto + '" style="max-width:100%"/>');
                                    }}
                                    className="text-[9px] bg-slate-950 text-slate-400 border border-slate-800 px-1.5 py-0.5 rounded hover:bg-slate-800"
                                  >
                                    🏠 Rumah
                                  </button>
                                ) : (
                                  <span className="text-[9px] text-slate-600">No Rumah</span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                cust.status === 'Aktif' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                                cust.status === 'Isolir' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                                'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                              }`}>
                                {cust.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-center space-x-2">
                                <button 
                                  onClick={() => handleStartEdit(cust)}
                                  className="bg-indigo-650/20 text-indigo-400 hover:bg-indigo-600 hover:text-white px-2.5 py-1.5 rounded transition-colors text-xs font-bold"
                                >
                                  Edit
                                </button>
                                <button 
                                  onClick={() => handleDeleteCustomer(cust.id)}
                                  className="bg-rose-950/40 text-rose-400 hover:bg-rose-600 hover:text-white p-1.5 rounded transition-all text-xs"
                                >
                                  Hapus
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: FORM REGISTRASI / EDIT PELANGGAN BARU */}
          {activeTab === 'form-pelanggan' && (
            <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">{isEditingCustomer ? 'Edit Data Pelanggan' : 'Pemasangan & Registrasi Baru'}</h2>
                <p className="text-xs text-slate-400 mt-1">Isi formulir lengkap untuk mendaftarkan jaringan baru atau memodifikasi pelanggan.</p>
              </div>

              <form onSubmit={handleSaveCustomer} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nama Lengkap</label>
                    <input 
                      type="text"
                      placeholder="Contoh: Budi Santoso"
                      value={customerForm.name}
                      onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">No WhatsApp (Gunakan Kode Negara)</label>
                    <input 
                      type="text"
                      placeholder="Contoh: 0812345678"
                      value={customerForm.phone}
                      onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Alamat Instalasi Rumah</label>
                  <textarea 
                    placeholder="Masukkan alamat pemasangan lengkap"
                    value={customerForm.address}
                    onChange={(e) => setCustomerForm({ ...customerForm, address: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600 h-20 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Pilih Paket Speed</label>
                    <select
                      value={customerForm.packageId}
                      onChange={(e) => setCustomerForm({ ...customerForm, packageId: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      {defaultPackages.map(p => (
                        <option key={p.id} value={p.id}>{p.name} (Rp {p.price.toLocaleString('id-ID')})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Kode ODP BOX</label>
                    <input 
                      type="text"
                      placeholder="Contoh: ODP-MGD-01"
                      value={customerForm.odpCode}
                      onChange={(e) => setCustomerForm({ ...customerForm, odpCode: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Status Koneksi</label>
                    <select
                      value={customerForm.status}
                      onChange={(e) => setCustomerForm({ ...customerForm, status: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Isolir">Isolir</option>
                      <option value="Putus">Putus</option>
                    </select>
                  </div>
                </div>

                {/* Bagian Lokasi & File Attachment */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-300 uppercase">Share GPS Lokasi Jaringan</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Tekan tombol pelacak untuk mencatat koordinat lokasi rumah.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGetLocation}
                      className="bg-indigo-600 text-white font-bold px-4 py-2 rounded text-xs hover:bg-indigo-700 transition-colors"
                    >
                      📍 Dapatkan Lokasi GPS
                    </button>
                  </div>
                  <input 
                    type="text"
                    placeholder="Koordinat Latitude, Longitude (contoh: -6.214, 106.845)"
                    value={customerForm.gps}
                    onChange={(e) => setCustomerForm({ ...customerForm, gps: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none font-mono text-xs"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Foto Kartu KTP Pelanggan</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(e, 'ktpPhoto')}
                        className="block w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-indigo-400 hover:file:bg-slate-800"
                      />
                      {customerForm.ktpPhoto && (
                        <div className="mt-2 text-[10px] text-emerald-400 font-semibold">✓ Gambar KTP siap diunggah</div>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Foto Depan Rumah Pelanggan</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handlePhotoUpload(e, 'housePhoto')}
                        className="block w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-indigo-400 hover:file:bg-slate-800"
                      />
                      {customerForm.housePhoto && (
                        <div className="mt-2 text-[10px] text-emerald-400 font-semibold">✓ Gambar Rumah siap diunggah</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Prorata Checkbox (Hanya untuk pendaftaran baru) */}
                {!isEditingCustomer && (
                  <div className="flex items-start space-x-3 p-3 bg-slate-950 rounded-lg border border-slate-850">
                    <input 
                      type="checkbox"
                      id="prorata"
                      checked={customerForm.prorataActive}
                      onChange={(e) => setCustomerForm({ ...customerForm, prorataActive: e.target.checked })}
                      className="mt-1 accent-indigo-600 rounded"
                    />
                    <div className="text-xs">
                      <label htmlFor="prorata" className="font-bold text-slate-200">Aktifkan Pembayaran Prorata Tanggal 1</label>
                      <p className="text-[10px] text-slate-500 mt-0.5">Sistem akan menghitung nominal sisa hari bulan ini otomatis sebagai tagihan pertama.</p>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3 pt-2">
                  <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg text-xs transition-colors">
                    {isEditingCustomer ? 'Simpan Perubahan Data' : 'Konfirmasi Pemasangan Baru'}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setActiveTab('pelanggan');
                      setIsEditingCustomer(false);
                    }}
                    className="bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-400 px-6 py-3 rounded-lg text-xs"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: TAGIHAN & PEMBAYARAN */}
          {activeTab === 'tagihan' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">Billing System & Invoice</h2>
                  <p className="text-xs text-slate-400 mt-1">Kelola data tagihan, catat pembayaran lunas, dan kirim pesan tagihan WhatsApp.</p>
                </div>

                <button
                  onClick={generateBulkInvoices}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors"
                >
                  ⚙️ Terbitkan Tagihan Massal (Tgl 1)
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="p-4 bg-slate-950 border-b border-slate-800">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Antrean Invoice Tagihan</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 border-b border-slate-850 font-bold">
                        <th className="p-4">No. Invoice</th>
                        <th className="p-4">Nama Pelanggan</th>
                        <th className="p-4">Periode</th>
                        <th className="p-4 text-right">Nominal</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-center">Aksi / Kirim Tagihan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {invoices.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="p-8 text-center text-slate-500 font-semibold">
                            Belum ada invoice tagihan yang terbit.
                          </td>
                        </tr>
                      ) : (
                        invoices.map(inv => (
                          <tr key={inv.id} className="hover:bg-slate-900/50">
                            <td className="p-4 font-mono text-xs font-bold text-slate-400">{inv.id}</td>
                            <td className="p-4">
                              <p className="font-bold text-white">{inv.customerName}</p>
                              <p className="text-[10px] text-slate-500">ID Pelanggan: {inv.customerId}</p>
                            </td>
                            <td className="p-4 text-slate-300">{inv.month}</td>
                            <td className="p-4 text-right font-black text-white">Rp {inv.amount.toLocaleString('id-ID')}</td>
                            <td className="p-4 text-center">
                              <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold ${
                                inv.status === 'Lunas' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}>
                                {inv.status}
                              </span>
                              {inv.payDate && <p className="text-[9px] text-slate-500 mt-0.5">{inv.payDate}</p>}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-center space-x-2">
                                {inv.status === 'Belum Bayar' && (
                                  <button
                                    onClick={() => handleProcessPayment(inv.id)}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded transition-all"
                                  >
                                    Terima Lunas
                                  </button>
                                )}
                                <button
                                  onClick={() => handleSendBillWhatsApp(inv)}
                                  className="bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs px-2.5 py-1.5 rounded transition-all flex items-center space-x-1"
                                >
                                  <span>💬 WA Tagihan</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PEMBUKUAN KAS (PEMASUKAN & PENGELUARAN) */}
          {activeTab === 'pembukuan' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">Pembukuan Kas (Cashflow)</h2>
                  <p className="text-xs text-slate-400 mt-1">Kelola pencatatan pemasukan layanan wifi dan pengeluaran operasional.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form Pencatatan Kas Baru */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Catat Transaksi Baru</h3>
                  <form onSubmit={handleAddCashflow} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Jenis Kas</label>
                      <select
                        value={cashForm.type}
                        onChange={(e) => setCashForm({ ...cashForm, type: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      >
                        <option value="Pengeluaran">Operasional NOC (Pengeluaran)</option>
                        <option value="Pemasukan">Pemasukan Manual (Luar Tagihan)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nama Barang / Deskripsi</label>
                      <input 
                        type="text"
                        placeholder="Contoh: Beli Patchcore & Isolasi"
                        value={cashForm.item}
                        onChange={(e) => setCashForm({ ...cashForm, item: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Kategori Biaya</label>
                      <select
                        value={cashForm.category}
                        onChange={(e) => setCashForm({ ...cashForm, category: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      >
                        <option value="Alat & Bahan">Alat & Bahan</option>
                        <option value="Sewa Bandwidth">Sewa Bandwidth Utama</option>
                        <option value="Transportasi">Transportasi Lapangan</option>
                        <option value="Pemasangan Baru">Biaya Pemasangan</option>
                        <option value="Lain-lain">Kebutuhan Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nominal Rupiah</label>
                      <input 
                        type="number"
                        placeholder="Contoh: 150000"
                        value={cashForm.amount}
                        onChange={(e) => setCashForm({ ...cashForm, amount: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      />
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-xs transition-colors">
                      Simpan Transaksi Kas
                    </button>
                  </form>
                </div>

                {/* Histori Mutasi Kas */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden lg:col-span-2">
                  <div className="p-4 bg-slate-950 border-b border-slate-800">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Arsip Mutasi Kas Tiva Net</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs md:text-sm">
                      <thead>
                        <tr className="bg-slate-950 text-slate-400 border-b border-slate-850 font-bold">
                          <th className="p-4">Tanggal / PIC</th>
                          <th className="p-4">Rincian Transaksi</th>
                          <th className="p-4">Kategori</th>
                          <th className="p-4 text-right">Nominal</th>
                          <th className="p-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850">
                        {cashflow.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="p-8 text-center text-slate-500 font-semibold">
                              Belum ada mutasi keuangan tercatat.
                            </td>
                          </tr>
                        ) : (
                          cashflow.map(mut => (
                            <tr key={mut.id} className="hover:bg-slate-900/50">
                              <td className="p-4">
                                <p className="font-bold text-white">{mut.date}</p>
                                <p className="text-[10px] text-slate-500">PIC: @{mut.executor}</p>
                              </td>
                              <td className="p-4 text-slate-300 font-semibold">{mut.item}</td>
                              <td className="p-4">
                                <span className="bg-slate-950 text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded border border-slate-850">
                                  {mut.category}
                                </span>
                              </td>
                              <td className="p-4 text-right font-black">
                                <span className={mut.type === 'Pemasukan' ? 'text-emerald-400' : 'text-rose-400'}>
                                  {mut.type === 'Pemasukan' ? '+' : '-'} Rp {mut.amount.toLocaleString('id-ID')}
                                </span>
                              </td>
                              <td className="p-4 text-center">
                                <button
                                  onClick={() => handleDeleteCashflow(mut.id)}
                                  className="text-xs text-rose-500 hover:text-rose-400 font-bold"
                                >
                                  Hapus
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: LAPORAN BULANAN & TAHUNAN */}
          {activeTab === 'laporan' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold">Laporan Ringkasan Tahunan & Bulanan</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Kas Masuk</h4>
                  <p className="text-2xl font-black text-emerald-400 mt-2">Rp {totalIncomes.toLocaleString('id-ID')}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Kas Keluar</h4>
                  <p className="text-2xl font-black text-rose-400 mt-2">Rp {totalExpenses.toLocaleString('id-ID')}</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-center">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Selisih Keuntungan Bersih</h4>
                  <p className="text-2xl font-black text-indigo-400 mt-2">Rp {netEarnings.toLocaleString('id-ID')}</p>
                </div>
              </div>

              {/* Simulasi Grafik Laporan Bulanan */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-6">Analisis Arus Kas Bulanan 2026 (Simulasi)</h3>
                
                <div className="space-y-5">
                  {[
                    { month: 'Januari 2026', income: 450000, expense: 120000 },
                    { month: 'Februari 2026', income: 520000, expense: 80000 },
                    { month: 'Maret 2026', income: 610000, expense: 250000 },
                    { month: 'April 2026', income: 750000, expense: 300000 },
                    { month: 'Mei 2026', income: totalIncomes, expense: totalExpenses }
                  ].map((data, index) => {
                    const maxVal = 1000000;
                    const incomeWidth = Math.min((data.income / maxVal) * 100, 100);
                    const expenseWidth = Math.min((data.expense / maxVal) * 100, 100);

                    return (
                      <div key={index} className="space-y-1.5 border-b border-slate-850 pb-4 last:border-0 last:pb-0">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-300">{data.month}</span>
                          <span className="text-slate-400">
                            Masuk: <strong className="text-emerald-400">Rp {data.income.toLocaleString('id-ID')}</strong> | 
                            Keluar: <strong className="text-rose-400">Rp {data.expense.toLocaleString('id-ID')}</strong>
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-emerald-500 h-full rounded-full transition-all"
                              style={{ width: incomeWidth + '%' }}
                            ></div>
                          </div>
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-rose-500 h-full rounded-full transition-all"
                              style={{ width: expenseWidth + '%' }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: INTEGRASI & DIAGNOSTIK MIKROTIK */}
          {activeTab === 'mikrotik' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">Koneksi & Modul Mikrotik</h2>
                  <p className="text-xs text-slate-400 mt-1">Kelola IP Router Mikrotik, port API, serta sinkronkan database PPPoE Secret.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form Konfigurasi Router */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">RouterOS API Connection</h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Host IP Router</label>
                      <input 
                        type="text"
                        value={mikrotik.ip}
                        onChange={(e) => setMikrotik({ ...mikrotik, ip: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">API Port</label>
                      <input 
                        type="text"
                        value={mikrotik.port}
                        onChange={(e) => setMikrotik({ ...mikrotik, port: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Username RouterOS</label>
                      <input 
                        type="text"
                        value={mikrotik.user}
                        onChange={(e) => setMikrotik({ ...mikrotik, user: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Password</label>
                      <input 
                        type="password"
                        value={mikrotik.pass}
                        onChange={(e) => setMikrotik({ ...mikrotik, pass: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button 
                      onClick={handleConnectMikrotik}
                      disabled={isConnectingMikrotik}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded text-xs transition-colors"
                    >
                      {isConnectingMikrotik ? 'Menghubungkan...' : 'Simpan & Tes Koneksi Router'}
                    </button>
                    {mikrotik.status === 'Connected' && (
                      <button 
                        onClick={handleSyncPPPoESecrets}
                        className="w-full bg-slate-950 border border-slate-800 text-indigo-400 font-bold py-2.5 rounded text-xs hover:bg-slate-800 transition-colors"
                      >
                        ⚡ Sinkronisasi PPPoE Secrets
                      </button>
                    )}
                  </div>
                </div>

                {/* Log Terminal Simulator */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden lg:col-span-2 flex flex-col h-96">
                  <div className="px-4 py-3 bg-slate-950 border-b border-slate-850 flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-400">Terminal Log Console</span>
                    <button 
                      onClick={() => setMikrotikLogs(['System Tiva Network initialized.'])}
                      className="text-slate-500 hover:text-slate-400 font-bold"
                    >
                      Clear Log
                    </button>
                  </div>
                  <div className="flex-1 p-4 bg-black font-mono text-xs text-emerald-400 overflow-y-auto space-y-1.5 select-text">
                    {mikrotikLogs.map((log, index) => (
                      <p key={index}>
                        <span className="text-slate-500">tiva_net_engine@router:~$</span> {log}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: MANAJEMEN HAK AKSES PENGGUNA */}
          {activeTab === 'pengguna' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold">Hak Akses & Manajemen User Aplikasi</h2>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-fit">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4">Buat Akses Akun Baru</h3>
                  <form onSubmit={handleAddAccount} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-400 uppercase mb-1">Nama Lengkap PIC</label>
                      <input 
                        type="text"
                        placeholder="Contoh: Muhammad Reza"
                        value={accountForm.name}
                        onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 uppercase mb-1">Username Login</label>
                      <input 
                        type="text"
                        placeholder="Contoh: reza_noc"
                        value={accountForm.username}
                        onChange={(e) => setAccountForm({ ...accountForm, username: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 uppercase mb-1">Sandi Login (Password)</label>
                      <input 
                        type="password"
                        placeholder="Masukkan password"
                        value={accountForm.password}
                        onChange={(e) => setAccountForm({ ...accountForm, password: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-400 uppercase mb-1">Tingkatan Role</label>
                      <select
                        value={accountForm.role}
                        onChange={(e) => setAccountForm({ ...accountForm, role: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none"
                      >
                        <option value="Staff">Staff Lapangan / Teknisi NOC</option>
                        <option value="Admin">Administrator Utama</option>
                      </select>
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded text-xs transition-colors">
                      Daftarkan Akses Akun
                    </button>
                  </form>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden lg:col-span-2">
                  <div className="p-4 bg-slate-950 border-b border-slate-800">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">User yang Memiliki Akses Aplikasi</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs md:text-sm">
                      <thead>
                        <tr className="bg-slate-950 text-slate-400 border-b border-slate-850 font-bold">
                          <th className="p-4">ID User</th>
                          <th className="p-4">Nama Lengkap</th>
                          <th className="p-4">Username</th>
                          <th className="p-4">Role Hak Akses</th>
                          <th className="p-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850">
                        {accounts.map(acc => (
                          <tr key={acc.id} className="hover:bg-slate-900/50">
                            <td className="p-4 font-mono font-bold text-slate-500">{acc.id}</td>
                            <td className="p-4 font-bold text-white">{acc.name}</td>
                            <td className="p-4 font-mono text-indigo-400">@{acc.username}</td>
                            <td className="p-4">
                              <span className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-[10px] font-bold text-slate-400">
                                {acc.role}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => handleDeleteAccount(acc.id)}
                                className="text-xs text-rose-500 hover:text-rose-400 font-bold"
                              >
                                Hapus Akun
                              </button>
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
      </div>

      {/* Footer Utama */}
      <footer className="bg-slate-900 border-t border-slate-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 shrink-0 gap-2">
        <p>Copyright &copy; 2026 <strong>Tiva Network Broadband</strong>. Hak cipta dilindungi.</p>
        <p className="font-semibold text-slate-400">Engine v2.0 | Mobile Friendly Dashboard</p>
      </footer>
    </div>
  );
}

```
