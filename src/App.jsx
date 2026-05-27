```react
import React, { useState, useEffect } from 'react';

// --- Ikon SVG Kustom untuk Navigasi & Aksi ---
const Icons = {
  Dashboard: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>
  ),
  Users: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  ),
  Invoice: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  ),
  Layanan: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  ),
  Laporan: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
  ),
  Network: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" /></svg>
  ),
  Setting: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
  Payment: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
  ),
  Staff: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
  ),
  Plus: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
  ),
  Search: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
  ),
  Check: () => (
    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
  ),
  Trash: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
  ),
  Edit: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
  ),
  UserCircle: () => (
    <svg className="w-8 h-8 text-gray-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" /></svg>
  ),
  Whatsapp: () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.135-3.693c1.649.978 3.26 1.488 4.957 1.489 5.483 0 9.943-4.461 9.947-9.948.002-2.659-1.032-5.159-2.91-7.04C16.36 2.925 13.864 1.89 11.998 1.89c-5.485 0-9.947 4.46-9.951 9.948-.001 1.802.49 3.561 1.42 5.125l-1.005 3.676 3.774-.989zm12.352-7.053c-.33-.165-1.951-.963-2.251-1.073-.3-.11-.518-.165-.736.165-.218.33-.842 1.073-1.032 1.293-.19.22-.38.247-.71.083-.33-.165-1.393-.513-2.654-1.637-.98-.874-1.642-1.953-1.834-2.282-.19-.33-.02-.508.145-.672.148-.148.33-.385.495-.578.165-.192.22-.33.33-.55.11-.22.055-.413-.028-.578-.083-.165-.736-1.774-1.008-2.434-.266-.64-.538-.553-.736-.563-.19-.01-.409-.012-.627-.012-.218 0-.573.082-.872.407-.3.33-1.144 1.117-1.144 2.723 0 1.605 1.171 3.159 1.334 3.379.165.22 2.305 3.518 5.584 4.931.78.336 1.39.537 1.865.688.784.249 1.498.214 2.062.13.629-.094 1.952-.798 2.224-1.57.272-.77.272-1.43.19-1.567-.082-.138-.3-.22-.63-.385z"/></svg>
  ),
  Power: () => (
    <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
  )
};

// --- DATA INITIAL MOCK SEBAGAI CADANGAN ---
const defaultStaff = [
  { id: 'STF-01', name: 'Tiva Admin Utama', username: 'admin', password: '123', role: 'Admin', status: 'Aktif' },
  { id: 'STF-02', name: 'Rian Kurniawan', username: 'rian_noc', password: '123', role: 'Staff', status: 'Aktif' },
  { id: 'STF-03', name: 'Siti Aminah', username: 'siti_billing', password: '123', role: 'Staff', status: 'Non-Aktif' },
];

const defaultLayanan = [
  { id: 'LAY-10', nama: 'Paket Home 10 Mbps', speed: '10 Mbps', harga: 150000, tipe: 'PPPoE' },
  { id: 'LAY-20', nama: 'Paket Family 20 Mbps', speed: '20 Mbps', harga: 220000, tipe: 'PPPoE' },
  { id: 'LAY-50', nama: 'Paket Gamer 50 Mbps', speed: '50 Mbps', harga: 350000, tipe: 'PPPoE' },
  { id: 'LAY-100', nama: 'Paket Ultimate 100 Mbps', speed: '100 Mbps', harga: 600000, tipe: 'PPPoE' },
];

const defaultPelanggan = [
  { id: 'TIVA-W01', name: 'Budi Santoso', address: 'Perumahan Griya Asri Blok A1/12, Depok', phone: '081234567890', username: 'budi_griyahome', status: 'Aktif', tglJatuhTempo: '10', paket: 'Paket Home 10 Mbps', billing: 150000 },
  { id: 'TIVA-W02', name: 'Dewi Lestari', address: 'Jl. Melati No. 45, Pancoran Mas, Depok', phone: '085712345678', username: 'dewi_lestari', status: 'Aktif', tglJatuhTempo: '15', paket: 'Paket Family 20 Mbps', billing: 220000 },
  { id: 'TIVA-W03', name: 'Heri Kiswanto', address: 'Kampung Baru RT 03/RW 05, Citayam', phone: '089987654321', username: 'heri_citayam', status: 'Terisolir', tglJatuhTempo: '05', paket: 'Paket Home 10 Mbps', billing: 150000 },
  { id: 'TIVA-W04', name: 'Rina Herawati', address: 'Cluster Jasmine Regency Blok C/05, Depok', phone: '081399887766', username: 'rina_jasmine', status: 'Aktif', tglJatuhTempo: '20', paket: 'Paket Gamer 50 Mbps', billing: 350000 },
  { id: 'TIVA-W05', name: 'Eko Prasetyo', address: 'Perum Permata RT 02/10 No. 12B, Bojonggede', phone: '085211223344', username: 'eko_permata', status: 'Aktif', tglJatuhTempo: '25', paket: 'Paket Family 20 Mbps', billing: 220000 },
];

const defaultInvoices = [
  { id: 'INV-0501', pId: 'TIVA-W03', name: 'Heri Kiswanto', bulan: 'Mei 2026', nominal: 150000, status: 'Belum Bayar', tglKirim: '2026-05-01' },
  { id: 'INV-0502', pId: 'TIVA-W01', name: 'Budi Santoso', bulan: 'Mei 2026', nominal: 150000, status: 'Lunas', tglKirim: '2026-05-05' },
  { id: 'INV-0503', pId: 'TIVA-W02', name: 'Dewi Lestari', bulan: 'Mei 2026', nominal: 220000, status: 'Lunas', tglKirim: '2026-05-10' },
  { id: 'INV-0504', pId: 'TIVA-W04', name: 'Rina Herawati', bulan: 'Mei 2026', nominal: 350000, status: 'Lunas', tglKirim: '2026-05-15' },
  { id: 'INV-0505', pId: 'TIVA-W05', name: 'Eko Prasetyo', bulan: 'Mei 2026', nominal: 220000, status: 'Belum Bayar', tglKirim: '2026-05-20' },
];

const defaultExpenses = [
  { id: 'EXP-01', item: 'Pembelian Kabel Dropcore 1 Roll', kategori: 'Kabel & Hardware', nominal: 320000, tgl: '2026-05-10', pic: 'rian_noc' },
  { id: 'EXP-02', item: 'Sewa Tangga & Akses Tiang Telkom', kategori: 'Operasional', nominal: 150000, tgl: '2026-05-18', pic: 'rian_noc' },
];

const defaultSettings = {
  appName: 'Tiva Network',
  routerIp: '192.168.100.1',
  mikrotikUser: 'admin_tiva_broadband',
  mikrotikPass: 'tiva123',
  port: '8728',
  paymentActive: 'QRIS Gopay, OVO, ShopeePay, Bank Mandiri, BCA',
  address: 'Ruko Tiva Jaya No. 7, Margonda, Depok',
  contact: '0812-9900-1122',
  oltIp: '10.10.20.2',
  oltType: 'HIOSO EPON 4-Port',
  oltLaserTarget: '-21.0 dBm',
  oltSlotActive: 'PON-1, PON-2'
};

const defaultLogs = [
  { id: 1, time: '2 menit yang lalu', text: 'Sistem mengirimkan invoice tagihan otomatis ke WhatsApp @budi_griyahome' },
  { id: 2, time: '1 jam yang lalu', text: 'Koneksi Router Mikrotik melakukan sinkronisasi otomatis 5 PPPoE Secret' },
  { id: 3, time: '3 jam yang lalu', text: 'Pelanggan @heri_citayam diisolir oleh sistem karena keterlambatan pembayaran' },
  { id: 4, time: '1 hari yang lalu', text: 'Pemasangan baru WiFi Rumahan atas nama Rina Herawati Sukses' },
];

export default function App() {
  // --- STATE PERSISTENSI DENGAN LOCALSTORAGE ---
  const [staff, setStaff] = useState(() => {
    const saved = localStorage.getItem('tiva_staff');
    return saved ? JSON.parse(saved) : defaultStaff;
  });

  const [layanan, setLayanan] = useState(() => {
    const saved = localStorage.getItem('tiva_layanan');
    return saved ? JSON.parse(saved) : defaultLayanan;
  });

  const [pelanggan, setPelanggan] = useState(() => {
    const saved = localStorage.getItem('tiva_pelanggan');
    return saved ? JSON.parse(saved) : defaultPelanggan;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('tiva_invoices');
    return saved ? JSON.parse(saved) : defaultInvoices;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('tiva_expenses');
    return saved ? JSON.parse(saved) : defaultExpenses;
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('tiva_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('tiva_logs');
    return saved ? JSON.parse(saved) : defaultLogs;
  });

  // --- STATE AUTH & TAB MENU ---
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('tiva_isLoggedIn');
    return saved ? JSON.parse(saved) === true : false;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('tiva_currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showNotification, setShowNotification] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --- EFFECT UNTUK MENYIMPAN SETIAP PERUBAHAN KE LOCALSTORAGE ---
  useEffect(() => {
    localStorage.setItem('tiva_staff', JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem('tiva_layanan', JSON.stringify(layanan));
  }, [layanan]);

  useEffect(() => {
    localStorage.setItem('tiva_pelanggan', JSON.stringify(pelanggan));
  }, [pelanggan]);

  useEffect(() => {
    localStorage.setItem('tiva_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('tiva_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('tiva_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('tiva_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('tiva_isLoggedIn', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('tiva_currentUser', JSON.stringify(currentUser));
  }, [currentUser]);

  // --- FORM STATES ---
  const [newPelanggan, setNewPelanggan] = useState({ name: '', address: '', phone: '', username: '', paket: 'Paket Home 10 Mbps', tglJatuhTempo: '10' });
  const [newStaff, setNewStaff] = useState({ name: '', username: '', password: '', role: 'Staff' });
  
  // Custom transaction form states (Laporan)
  const [manualTx, setManualTx] = useState({ type: 'Pemasukan', item: '', kategori: 'Biaya Instalasi', nominal: '', pic: 'admin' });
  const [editingExpenseId, setEditingExpenseId] = useState(null);

  // Layanan Package Edit state
  const [editingPackageId, setEditingPackageId] = useState(null);
  const [packageForm, setPackageForm] = useState({ nama: '', speed: '', harga: '', tipe: 'PPPoE' });
  const [showAddPackageForm, setShowAddPackageForm] = useState(false);

  // Invoice Edit state
  const [editingInvoiceId, setEditingInvoiceId] = useState(null);
  const [invoiceForm, setInvoiceForm] = useState({ bulan: '', nominal: '', status: 'Belum Bayar' });

  // --- TESTING SIMULATION STATE ---
  const [isTestingMikrotik, setIsTestingMikrotik] = useState(false);
  const [isTestingOlt, setIsTestingOlt] = useState(false);

  // --- STATS / METRICS CALCULATION ---
  const countAktif = pelanggan.filter(p => p.status === 'Aktif').length;
  const countIsolir = pelanggan.filter(p => p.status === 'Terisolir').length;
  
  const tagihanTertunggak = invoices.filter(i => i.status === 'Belum Bayar').reduce((sum, current) => sum + current.nominal, 0);
  const tagihanLunas = invoices.filter(i => i.status === 'Lunas').reduce((sum, current) => sum + current.nominal, 0);
  const totalPengeluaran = expenses.reduce((sum, current) => sum + current.nominal, 0);
  const omzetBersih = tagihanLunas - totalPengeluaran;

  // Trigger Notification helper
  const triggerNotification = (message) => {
    setShowNotification(message);
    setTimeout(() => {
      setShowNotification(null);
    }, 3500);
  };

  // --- LOGIN HANDLER ---
    const handleLogin = (e) => {
    e.preventDefault();
    const matchedUser = staff.find(u => u.username === loginForm.username && u.password === loginForm.password);
    
    if (matchedUser) {
      if (matchedUser.status === 'Non-Aktif') {
        triggerNotification('Akun Anda dinonaktifkan! Hubungi Administrator utama.');
        return;
      }
      setCurrentUser(matchedUser);
      setIsLoggedIn(true);
      
      const newLogs = [
        { 
          id: Date.now(), 
          time: 'Baru saja', 
          text: 'Staff ' + matchedUser.name + ' (' + matchedUser.role + ') berhasil login masuk ke panel.' 
        }, 
        ...logs
      ];
      setLogs(newLogs);
      triggerNotification('Selamat datang kembali, ' + matchedUser.name + '!');
    } else {
      triggerNotification('Username atau password salah!');
    }
  };

      setCurrentUser(matchedUser);
      setIsLoggedIn(true);
      
      const newLogs = [
        { 
          id: Date.now(), 
          time: 'Baru saja', 
          text: `Staff ${matchedUser.name} (${matchedUser.role}) berhasil login masuk ke panel.` 
        }, 
        ...logs
      ];
      setLogs(newLogs);
      triggerNotification(`Selamat datang kembali, ${matchedUser.name}!`);
    } else {
      triggerNotification('Username atau password salah!');
    }
  };

    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginForm({ username: '', password: '' });
    setActiveTab('dashboard'); // Kembalikan default tab ke beranda
    triggerNotification('Berhasil keluar sistem.');
  };

  // --- STAFF ACTIONS ---
  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!newStaff.name || !newStaff.username || !newStaff.password) {
      triggerNotification('Mohon isi semua data Staff!');
      return;
    }

    const checkExist = staff.find(s => s.username === newStaff.username);
    if (checkExist) {
      triggerNotification('Username sudah digunakan!');
      return;
    }

    const added = {
      id: `STF-0${staff.length + 1}`,
      name: newStaff.name,
      username: newStaff.username.toLowerCase().replace(/\s+/g, '_'),
      password: newStaff.password,
      role: newStaff.role,
      status: 'Aktif'
    };

    setStaff([...staff, added]);
    setNewStaff({ name: '', username: '', password: '', role: 'Staff' });
    triggerNotification(`Staff ${added.name} berhasil didaftarkan.`);
    setLogs([{ id: Date.now(), time: 'Baru saja', text: `Admin menambahkan staff baru: ${added.name}.` }, ...logs]);
  };

  const handleToggleStaffStatus = (id) => {
    setStaff(staff.map(s => {
      if (s.id === id) {
        if (s.id === 'STF-01') {
          triggerNotification('Admin Utama tidak dapat dinonaktifkan!');
          return s;
        }
        const nextStatus = s.status === 'Aktif' ? 'Non-Aktif' : 'Aktif';
        triggerNotification(`Staff ${s.name} sekarang ${nextStatus}.`);
        return { ...s, status: nextStatus };
      }
      return s;
    }));
  };

  const handleDeleteStaff = (id) => {
    if (id === 'STF-01') {
      triggerNotification('Admin Utama tidak dapat dihapus!');
      return;
    }
    const filtered = staff.filter(s => s.id !== id);
    setStaff(filtered);
    triggerNotification('Staff berhasil dihapus.');
  };

  // --- LAYANAN / PAKET INTERNET CRUD ---
  const handleSavePackage = (e) => {
    e.preventDefault();
    if (!packageForm.nama || !packageForm.speed || !packageForm.harga) {
      triggerNotification('Harap isi semua kolom Paket!');
      return;
    }

    if (editingPackageId) {
      setLayanan(layanan.map(l => {
        if (l.id === editingPackageId) {
          return { ...l, ...packageForm, harga: parseInt(packageForm.harga) };
        }
        return l;
      }));
      triggerNotification(`Paket berhasil diperbarui.`);
      setEditingPackageId(null);
    } else {
      const newId = `LAY-${Math.floor(Math.random() * 900) + 100}`;
      const newPack = {
        id: newId,
        nama: packageForm.nama,
        speed: packageForm.speed,
        harga: parseInt(packageForm.harga),
        tipe: packageForm.tipe
      };
      setLayanan([...layanan, newPack]);
      triggerNotification(`Paket ${packageForm.nama} berhasil dibuat.`);
      setShowAddPackageForm(false);
    }

    setPackageForm({ nama: '', speed: '', harga: '', tipe: 'PPPoE' });
  };

  const handleStartEditPackage = (pkg) => {
    setEditingPackageId(pkg.id);
    setPackageForm({ nama: pkg.nama, speed: pkg.speed, harga: pkg.harga, tipe: pkg.tipe });
    setShowAddPackageForm(true);
  };

  const handleDeletePackage = (id) => {
    setLayanan(layanan.filter(l => l.id !== id));
    triggerNotification('Paket berhasil dihapus.');
  };

  // --- INVOICE EDIT & SEND ACTIONS ---
  const handleStartEditInvoice = (inv) => {
    setEditingInvoiceId(inv.id);
    setInvoiceForm({ bulan: inv.bulan, nominal: inv.nominal, status: inv.status });
  };

  const handleSaveInvoice = (e) => {
    e.preventDefault();
    setInvoices(invoices.map(inv => {
      if (inv.id === editingInvoiceId) {
        if (invoiceForm.status === 'Lunas' && inv.status !== 'Lunas') {
          setPelanggan(pelanggan.map(p => {
            if (p.id === inv.pId) return { ...p, status: 'Aktif' };
            return p;
          }));
        }
        return { ...inv, bulan: invoiceForm.bulan, nominal: parseInt(invoiceForm.nominal), status: invoiceForm.status };
      }
      return inv;
    }));
    triggerNotification(`Invoice ${editingInvoiceId} berhasil disimpan.`);
    setEditingInvoiceId(null);
  };

  const handleSetLunas = (id) => {
    let pIdTemp = '';
    setInvoices(invoices.map(inv => {
      if (inv.id === id) {
        pIdTemp = inv.pId;
        return { ...inv, status: 'Lunas' };
      }
      return inv;
    }));

    if (pIdTemp) {
      setPelanggan(pelanggan.map(p => {
        if (p.id === pIdTemp) {
          return { ...p, status: 'Aktif' };
        }
        return p;
      }));
    }

    setLogs([
      { id: Date.now(), time: 'Baru saja', text: `Invoice ${id} telah dibayar lunas. Status internet pelanggan diaktifkan.` },
      ...logs
    ]);
    triggerNotification(`Invoice ${id} berhasil diperbarui menjadi LUNAS.`);
  };

  const handleDeleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
    triggerNotification(`Invoice ${id} berhasil dihapus.`);
  };

  const handleSendInvoiceSmsOrWa = (inv, channel = 'WhatsApp') => {
    const cust = pelanggan.find(p => p.id === inv.pId);
    const noHp = cust ? cust.phone : '081234567890';
    const cleanNoHp = noHp.replace(/[^0-9]/g, '');
    
    const message = `Yth. Pelanggan Tiva Network\nNama: ${inv.name}\nID Pelanggan: ${inv.pId}\n\nInvoice: *${inv.id}*\nPeriode Layanan: *${inv.bulan}*\nSebesar: *Rp ${inv.nominal.toLocaleString('id-ID')}*\nStatus: *${inv.status}*\n\nHarap lakukan pembayaran via QRIS atau Transfer Bank. Abaikan jika sudah melakukan pembayaran. Terima kasih.`;
    
    if (channel === 'WhatsApp') {
      window.open(`https://api.whatsapp.com/send?phone=${cleanNoHp}&text=${encodeURIComponent(message)}`, '_blank');
      setLogs([{ id: Date.now(), time: 'Baru saja', text: `Invoice ${inv.id} dikirim ke nomor WA pelanggan ${inv.name} (${noHp}).` }, ...logs]);
      triggerNotification(`Mengalihkan ke WhatsApp pengiriman invoice ${inv.id}`);
    } else {
      setLogs([{ id: Date.now(), time: 'Baru saja', text: `Sistem secara otomatis membroadcast tagihan ${inv.id} via SMS Server.` }, ...logs]);
      triggerNotification(`Invoice ${inv.id} berhasil dibroadcast via SMS.`);
    }
  };

  // --- FINANCIAL/LAPORAN INTERACTIVE ACTIONS ---
  const handleStartEditExpense = (exp) => {
    setEditingExpenseId(exp.id);
    setManualTx({
      type: 'Pengeluaran',
      item: exp.item,
      kategori: exp.kategori,
      nominal: exp.nominal.toString(),
      pic: exp.pic
    });
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
    triggerNotification('Pengeluaran berhasil dihapus.');
  };

  const handleAddManualTransaction = (e) => {
    e.preventDefault();
    if (!manualTx.item || !manualTx.nominal) {
      triggerNotification('Harap masukkan rincian item & nominal rupiah!');
      return;
    }

    const value = parseInt(manualTx.nominal);
    
    if (manualTx.type === 'Pemasukan') {
      const newInv = {
        id: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
        pId: 'MANUAL',
        name: manualTx.item,
        bulan: 'Mei 2026',
        nominal: value,
        status: 'Lunas',
        tglKirim: '2026-05-27'
      };
      setInvoices([newInv, ...invoices]);
      triggerNotification('Pemasukan baru berhasil dicatat & masuk kas.');
    } else {
      if (editingExpenseId) {
        setExpenses(expenses.map(exp => {
          if (exp.id === editingExpenseId) {
            return { ...exp, item: manualTx.item, kategori: manualTx.kategori, nominal: value };
          }
          return exp;
        }));
        triggerNotification('Pengeluaran berhasil diperbarui.');
        setEditingExpenseId(null);
      } else {
        const newExp = {
          id: `EXP-0${expenses.length + 1}`,
          item: manualTx.item,
          kategori: manualTx.kategori,
          nominal: value,
          tgl: '2026-05-27',
          pic: currentUser?.name || 'admin'
        };
        setExpenses([newExp, ...expenses]);
        triggerNotification('Pengeluaran berhasil dicatat.');
      }
    }

    setManualTx({ type: 'Pemasukan', item: '', kategori: 'Biaya Instalasi', nominal: '', pic: 'admin' });
  };

  // --- SINKRONISASI & PENGUJIAN KONEKSI (Mikrotik & OLT) ---
  const handleTestMikrotikConnection = () => {
    setIsTestingMikrotik(true);
    setTimeout(() => {
      setIsTestingMikrotik(false);
      triggerNotification('Koneksi Mikrotik Sukses! API Responsive & Latency 4ms.');
      setLogs([{ id: Date.now(), time: 'Baru saja', text: `Verifikasi manual Mikrotik IP ${settings.routerIp} berhasil.` }, ...logs]);
    }, 2000);
  };

  const handleTestOltConnection = () => {
    setIsTestingOlt(true);
    setTimeout(() => {
      setIsTestingOlt(false);
      triggerNotification('Koneksi OLT Sukses! Semua PON module berstatus stabil.');
      setLogs([{ id: Date.now(), time: 'Baru saja', text: `Verifikasi manual OLT IP ${settings.oltIp} berhasil.` }, ...logs]);
    }, 2000);
  };

  // --- PELANGGAN ACTIONS ---
  const handleAddPelanggan = (e) => {
    e.preventDefault();
    if (!newPelanggan.name || !newPelanggan.phone || !newPelanggan.username) {
      triggerNotification('Mohon lengkapi Nama, No HP, dan PPPoE Username!');
      return;
    }
    const selectedPaket = layanan.find(l => l.nama === newPelanggan.paket);
    const harga = selectedPaket ? selectedPaket.harga : 150000;

    const added = {
      id: `TIVA-W${String(pelanggan.length + 1).padStart(2, '0')}`,
      name: newPelanggan.name,
      address: newPelanggan.address || 'Alamat Belum Diisi',
      phone: newPelanggan.phone,
      username: newPelanggan.username.toLowerCase().replace(/\s+/g, '_'),
      status: 'Aktif',
      tglJatuhTempo: newPelanggan.tglJatuhTempo,
      paket: newPelanggan.paket,
      billing: harga
    };

    setPelanggan([added, ...pelanggan]);
    setLogs([
      { id: Date.now(), time: 'Baru saja', text: `Pelanggan baru ${added.name} (${added.username}) berhasil ditambahkan ke database.` },
      ...logs
    ]);
    
    const autoInv = {
      id: `INV-05${String(invoices.length + 1).padStart(2, '0')}`,
      pId: added.id,
      name: added.name,
      bulan: 'Mei 2026',
      nominal: added.billing,
      status: 'Belum Bayar',
      tglKirim: '2026-05-27'
    };
    setInvoices([autoInv, ...invoices]);

    setNewPelanggan({ name: '', address: '', phone: '', username: '', paket: 'Paket Home 10 Mbps', tglJatuhTempo: '10' });
    triggerNotification(`Sukses menambah pelanggan ${added.name}!`);
  };

  const handleToggleIsolir = (id) => {
    setPelanggan(pelanggan.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === 'Aktif' ? 'Terisolir' : 'Aktif';
        setLogs([
          { id: Date.now(), time: 'Baru saja', text: `Pelanggan ${p.name} dialihkan statusnya menjadi ${nextStatus} di Mikrotik PPPoE.` },
          ...logs
        ]);
        triggerNotification(`Pelanggan ${p.name} di-${nextStatus === 'Aktif' ? 'Buka Isolir' : 'Isolir'}.`);
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const handleDeletePelanggan = (id) => {
    const p = pelanggan.find(item => item.id === id);
    if (p) {
      setPelanggan(pelanggan.filter(item => item.id !== id));
      setLogs([{ id: Date.now(), time: 'Baru saja', text: `Menghapus pelanggan ${p.name} dari sistem database.` }, ...logs]);
      triggerNotification(`Pelanggan ${p.name} berhasil dihapus.`);
    }
  };

  // Filter Pelanggan berdasarkan pencarian
  const filteredPelanggan = pelanggan.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- RENDER LOGIN VIEW ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-indigo-950 flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-850 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-900 rounded-full blur-3xl opacity-30"></div>
        
        <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-md rounded-2xl border border-indigo-500/30 p-8 shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <div className="inline-block bg-indigo-600 text-white font-black px-4 py-2 rounded-xl text-3xl shadow-lg shadow-indigo-500/30 mb-3">
              TIVA
            </div>
            <h2 className="text-2xl font-black text-white tracking-wide">Tiva Broadband Manager</h2>
            <p className="text-indigo-200/60 text-xs mt-1">Sistem Otomatisasi WiFi Rumahan & Mikrotik PPPoE</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-indigo-300 uppercase mb-2">Username Administrator / Staff</label>
              <input 
                type="text"
                placeholder="Masukkan username"
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-indigo-300 uppercase mb-2">Password Akun</label>
              <input 
                type="password"
                placeholder="Masukkan sandi rahasia"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white text-sm"
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 text-sm mt-4">
              Masuk Dashboard
            </button>
          </form>

          <div className="mt-8 bg-indigo-950/40 border border-indigo-800/40 rounded-xl p-4 text-xs text-indigo-200 space-y-2">
            <p className="font-bold text-indigo-300">💡 Akun Demo:</p>
            <div className="flex justify-between">
              <span>Admin: <strong>admin</strong> / <strong>123</strong></span>
              <span>Staff: <strong>rian_noc</strong> / <strong>123</strong></span>
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-500 mt-6 relative z-10">
          Tiva Network FTTH Management System &copy; 2026. Hak Cipta Dilindungi.
        </p>
      </div>
    );
  }

  // --- RENDER DASHBOARD UTAMA ---
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-800 animate-fadeIn">
      
      {/* --- NOTIFICATION TOAST --- */}
      {showNotification && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 border border-indigo-500">
          <div className="bg-indigo-600 p-1 rounded-full animate-pulse">
            <Icons.Check />
          </div>
          <span className="font-semibold text-sm">{showNotification}</span>
        </div>
      )}

      {/* --- HEADER --- */}
      <header className="bg-indigo-950 text-white shadow-md flex items-center justify-between px-6 py-4 z-20">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="hover:bg-indigo-900 p-2 rounded-lg transition-colors focus:outline-none"
            aria-label="Toggle Sidebar"
          >
            <Icons.Menu />
          </button>
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 text-white font-extrabold px-3 py-1 rounded-lg shadow-md">TV</div>
            <span className="text-xl font-bold tracking-wider">{settings.appName} <span className="text-xs text-indigo-300 font-normal">WiFi Rumahan</span></span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-indigo-900 px-3 py-1.5 rounded-lg border border-indigo-800/50">
            <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-xs font-semibold text-indigo-100">PPPoE Server: Online</span>
          </div>

          <div className="flex items-center space-x-3 border-l border-indigo-800/80 pl-4">
            <Icons.UserCircle />
            <div className="hidden md:block text-left">
              <p className="text-xs text-indigo-300">{currentUser?.role || 'Staff'}</p>
              <p className="text-sm font-semibold">{currentUser?.name || 'User'}</p>
            </div>
            {/* Tombol Logout */}
            <button 
              onClick={handleLogout} 
              className="bg-indigo-900 hover:bg-rose-950 hover:text-rose-400 p-2 rounded-lg border border-indigo-800/80 transition-all ml-1 flex items-center justify-center"
              title="Keluar dari Panel"
            >
              <Icons.Power />
            </button>
          </div>
        </div>
      </header>

      {/* --- WRAPPER UTAMA --- */}
      <div className="flex flex-1 relative">
        
        {/* --- SIDEBAR --- */}
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-0 -translate-x-full md:w-20 md:translate-x-0'} bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col z-10 border-r border-slate-800 shrink-0`}>
          <div className="p-4 border-b border-slate-800/80 flex items-center justify-center">
            {isSidebarOpen ? (
              <div className="bg-slate-800/60 p-3 rounded-lg w-full text-center">
                <p className="text-xs text-slate-400">Portal ISP / Fiber</p>
                <p className="text-sm font-bold text-white tracking-wide">{settings.appName} Broadband</p>
              </div>
            ) : (
              <span className="font-bold text-xl text-indigo-400">TV</span>
            )}
          </div>

          <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: <Icons.Dashboard />, roles: ['Admin', 'Staff'] },
              { id: 'members', name: 'Pelanggan WiFi', icon: <Icons.Users />, roles: ['Admin', 'Staff'] },
              { id: 'invoices', name: 'Tagihan / Invoice', icon: <Icons.Invoice />, roles: ['Admin', 'Staff'] },
              { id: 'layanan', name: 'Daftar Paket Internet', icon: <Icons.Layanan />, roles: ['Admin', 'Staff'] },
              { id: 'laporan', name: 'Laporan Keuangan', icon: <Icons.Laporan />, roles: ['Admin', 'Staff'] },
              { id: 'network', name: 'Koneksi OLT & Mikrotik', icon: <Icons.Network />, roles: ['Admin'] },
              { id: 'staff', name: 'Manajemen Staff', icon: <Icons.Staff />, roles: ['Admin'] },
              { id: 'settings', name: 'Setting Profil ISP', icon: <Icons.Setting />, roles: ['Admin'] },
              { id: 'payment', name: 'Payment Gateway', icon: <Icons.Payment />, roles: ['Admin'] },
            ].filter(tab => tab.roles.includes(currentUser?.role)).map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3.5 text-sm transition-all border-l-4 ${
                  activeTab === item.id
                    ? 'bg-indigo-650/20 border-indigo-500 text-white font-medium'
                    : 'border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <div className={activeTab === item.id ? 'text-indigo-400' : 'text-slate-500'}>
                  {item.icon}
                </div>
                {isSidebarOpen && <span>{item.name}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-800 text-center">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
              {isSidebarOpen ? 'FTTH Edition v2.6' : 'FTTH'}
            </p>
          </div>
        </aside>

        {/* --- AREA KONTEN UTAMA --- */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          
          {/* --- VIEW: DASHBOARD / BERANDA --- */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Dashboard Monitor WiFi Rumahan</h1>
                  <p className="text-slate-500 text-sm">Dashboard portal manajemen pelanggan home broadband Tiva Network.</p>
                </div>
                <div className="bg-white shadow-sm rounded-lg px-4 py-2 border border-slate-200/80 flex items-center space-x-2 text-sm font-semibold text-slate-600">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></span>
                  <span>Hari Ini: 27 Mei 2026</span>
                </div>
              </div>

              {/* --- KARTU METRIK UTAMA --- */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-xl shadow-lg p-5 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
                  <div>
                    <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Pelanggan WiFi</p>
                    <h3 className="text-3xl font-extrabold mt-2">{countAktif} Rumah</h3>
                  </div>
                  <button onClick={() => setActiveTab('members')} className="text-xs text-white/90 hover:text-white mt-4 font-semibold flex items-center space-x-1.5 hover:underline">
                    <span>Lihat Kontak</span> <span>&rarr;</span>
                  </button>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-xl shadow-lg p-5 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
                  <div>
                    <p className="text-emerald-100 text-xs font-bold uppercase tracking-wider">Tagihan Lunas Bulan Ini</p>
                    <h3 className="text-3xl font-extrabold mt-2">Rp {tagihanLunas.toLocaleString('id-ID')}</h3>
                  </div>
                  <button onClick={() => setActiveTab('invoices')} className="text-xs text-white/90 hover:text-white mt-4 font-semibold flex items-center space-x-1.5 hover:underline">
                    <span>Cek Riwayat Lunas</span> <span>&rarr;</span>
                  </button>
                </div>

                <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-xl shadow-lg p-5 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
                  <div>
                    <p className="text-amber-100 text-xs font-bold uppercase tracking-wider">Piutang / Belum Bayar</p>
                    <h3 className="text-3xl font-extrabold mt-2">Rp {tagihanTertunggak.toLocaleString('id-ID')}</h3>
                  </div>
                  <button onClick={() => setActiveTab('invoices')} className="text-xs text-white/90 hover:text-white mt-4 font-semibold flex items-center space-x-1.5 hover:underline">
                    <span>Koleksi Tagihan</span> <span>&rarr;</span>
                  </button>
                </div>

                <div className="bg-gradient-to-br from-rose-500 to-red-600 text-white rounded-xl shadow-lg p-5 flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-shadow">
                  <div>
                    <p className="text-rose-100 text-xs font-bold uppercase tracking-wider">PPPoE Terisolir</p>
                    <h3 className="text-3xl font-extrabold mt-2">{countIsolir} Pelanggan</h3>
                  </div>
                  <span className="text-xs text-rose-100 mt-4 font-medium flex items-center">
                    Butuh pembayaran tagihan segera
                  </span>
                </div>
              </div>

              {/* --- BAGIAN DATA & AKTIVITAS SINKRONISASI --- */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 lg:col-span-2 overflow-hidden flex flex-col">
                  <div className="bg-indigo-950 px-5 py-4 flex items-center justify-between text-white">
                    <h3 className="font-bold text-sm tracking-wide">DISTRIBUSI PAKET WIFI AKTIF</h3>
                    <button onClick={() => setActiveTab('layanan')} className="text-xs bg-indigo-900 hover:bg-indigo-800 px-3 py-1.5 rounded-md font-semibold border border-indigo-700/60 transition-colors">
                      Atur Paket Speed
                    </button>
                  </div>
                  <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                          <th className="p-4">Nama Paket Wifi</th>
                          <th className="p-4 text-center">Kecepatan</th>
                          <th className="p-4 text-center">Jumlah Pelanggan</th>
                          <th className="p-4 text-right">Potensi Bulanan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {layanan.map((lay) => {
                          const count = pelanggan.filter(p => p.paket === lay.nama).length;
                          const totalCost = count * lay.harga;
                          return (
                            <tr key={lay.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="p-4 font-semibold text-slate-700">{lay.nama}</td>
                              <td className="p-4 text-center text-slate-500 font-bold">{lay.speed}</td>
                              <td className="p-4 text-center">
                                <span className="inline-block bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold px-3 py-0.5 rounded-full text-xs">
                                  {count} Rumah
                                </span>
                              </td>
                              <td className="p-4 text-right font-bold text-slate-900">Rp {totalCost.toLocaleString('id-ID')}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3">Integrasi OLT / GPON</h3>
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-semibold text-slate-700">Laser PON Power RX</span>
                        <span className="text-emerald-600 font-bold">{settings.oltLaserTarget} (Optimal)</span>
                      </div>
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-semibold text-slate-700">Total ONT Online</span>
                        <span className="text-indigo-600 font-bold">{countAktif} ONT Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider mb-3">Log Sistem</h3>
                    <div className="space-y-4">
                      {logs.slice(0, 3).map((log) => (
                        <div key={log.id} className="flex flex-col space-y-1 border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                          <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider">{log.time}</span>
                          <p className="text-xs text-slate-700 leading-relaxed">{log.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* --- TABEL PELANGGAN JATUH TEMPO TERDEKAT --- */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-amber-600 px-5 py-4 text-white">
                  <h3 className="font-bold text-sm tracking-wide">PELANGGAN BELUM MEMBAYAR BULAN MEI</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                        <th className="p-4">Nama Pelanggan</th>
                        <th className="p-4">Alamat Rumah</th>
                        <th className="p-4">No WhatsApp</th>
                        <th className="p-4">Paket WiFi</th>
                        <th className="p-4 text-center">Jatuh Tempo</th>
                        <th className="p-4 text-right">Nominal Tagihan</th>
                        <th className="p-4 text-center">Kirim Tagihan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.filter(i => i.status === 'Belum Bayar').map((inv) => {
                        const cust = pelanggan.find(p => p.id === inv.pId);
                        return (
                          <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4">
                              <p className="font-bold text-slate-800">{inv.name}</p>
                              <p className="text-xs text-slate-500">ID: {inv.pId}</p>
                            </td>
                            <td className="p-4 text-xs max-w-xs truncate text-slate-600">{cust?.address}</td>
                            <td className="p-4 text-indigo-600 font-medium">{cust?.phone}</td>
                            <td className="p-4 text-slate-600">{inv.paket || cust?.paket}</td>
                            <td className="p-4 text-center font-bold text-rose-600">Tanggal {cust?.tglJatuhTempo}</td>
                            <td className="p-4 text-right font-black text-slate-900">Rp {inv.nominal.toLocaleString('id-ID')}</td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center space-x-1.5">
                                <button 
                                  onClick={() => handleSendInvoiceSmsOrWa(inv, 'WhatsApp')}
                                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1"
                                >
                                  <Icons.Whatsapp />
                                  <span>WhatsApp</span>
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

          {/* --- VIEW: MANAJEMEN PELANGGAN --- */}
          {activeTab === 'members' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Pelanggan WiFi Rumahan</h1>
                  <p className="text-slate-500 text-sm">Kelola data pelanggan fiber broadband, parameter PPPoE, alamat rumah, serta nomor koordinasi.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
                  <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center space-x-2">
                    <span className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg"><Icons.Plus /></span>
                    <span>Registrasi WiFi Baru</span>
                  </h3>
                  <form onSubmit={handleAddPelanggan} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nama Lengkap Pelanggan</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Budi Santoso" 
                        value={newPelanggan.name}
                        onChange={(e) => setNewPelanggan({...newPelanggan, name: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Alamat Lengkap Rumah</label>
                      <textarea 
                        placeholder="Contoh: Jl. Anggrek No. 12, Cluster Sakura Blok B, Depok" 
                        value={newPelanggan.address}
                        onChange={(e) => setNewPelanggan({...newPelanggan, address: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm h-20 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">No WhatsApp</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: 0812xxxxxxxx" 
                        value={newPelanggan.phone}
                        onChange={(e) => setNewPelanggan({...newPelanggan, phone: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">PPPoE Secret User</label>
                        <input 
                          type="text" 
                          placeholder="budi_home" 
                          value={newPelanggan.username}
                          onChange={(e) => setNewPelanggan({...newPelanggan, username: e.target.value})}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Tanggal Tagih</label>
                        <select 
                          value={newPelanggan.tglJatuhTempo}
                          onChange={(e) => setNewPelanggan({...newPelanggan, tglJatuhTempo: e.target.value})}
                          className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm bg-white"
                        >
                          <option value="05">Tanggal 5</option>
                          <option value="10">Tanggal 10</option>
                          <option value="15">Tanggal 15</option>
                          <option value="20">Tanggal 20</option>
                          <option value="25">Tanggal 25</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Paket Speed Wifi</label>
                      <select 
                        value={newPelanggan.paket}
                        onChange={(e) => setNewPelanggan({...newPelanggan, paket: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm bg-white"
                      >
                        {layanan.map((l) => (
                          <option key={l.id} value={l.nama}>{l.nama} (Rp {l.harga.toLocaleString('id-ID')})</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-indigo-500/25 transition-all text-sm mt-2 flex items-center justify-center space-x-2">
                      <Icons.Plus />
                      <span>Aktifkan Pelanggan</span>
                    </button>
                  </form>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 lg:col-span-2 overflow-hidden flex flex-col">
                  <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="font-bold text-sm text-slate-700 uppercase tracking-wider">Kontak Pelanggan WiFi ({pelanggan.length})</span>
                    <div className="relative w-full sm:w-64">
                      <input 
                        type="text" 
                        placeholder="Cari pelanggan..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                      />
                      <div className="absolute left-3 top-2.5 text-slate-400">
                        <Icons.Search />
                      </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                          <th className="p-4">Nama & Rumah</th>
                          <th className="p-4">PPPoE Account</th>
                          <th className="p-4">Paket & Billing</th>
                          <th className="p-4 text-center">Status Mikrotik</th>
                          <th className="p-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPelanggan.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-4">
                              <p className="font-bold text-slate-800">{p.name}</p>
                              <p className="text-[11px] text-slate-500 leading-tight max-w-xs">{p.address}</p>
                              <p className="text-xs text-indigo-600 mt-1 font-semibold">{p.phone}</p>
                            </td>
                            <td className="p-4">
                              <span className="font-mono bg-slate-100 px-2 py-1 rounded text-xs text-slate-700">user: {p.username}</span>
                              <p className="text-[10px] text-slate-400 mt-1">Jatuh Tempo: Tgl {p.tglJatuhTempo}</p>
                            </td>
                            <td className="p-4">
                              <span className="text-xs font-semibold text-slate-600 block">{p.paket}</span>
                              <span className="font-bold text-slate-900 text-xs">Rp {p.billing.toLocaleString('id-ID')}/bln</span>
                            </td>
                            <td className="p-4 text-center">
                              {p.status === 'Aktif' ? (
                                <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                  Aktif (Online)
                                </span>
                              ) : (
                                <span className="inline-block bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full text-xs font-bold">
                                  Terisolir (OFF)
                                </span>
                              )}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center justify-center space-x-2">
                                <button 
                                  onClick={() => handleToggleIsolir(p.id)}
                                  className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors ${
                                    p.status === 'Aktif' 
                                      ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                                      : 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
                                  }`}
                                  title={p.status === 'Aktif' ? "Blokir / Isolir" : "Buka Isolir"}
                                >
                                  {p.status === 'Aktif' ? 'Isolir' : 'Buka'}
                                </button>
                                <button 
                                  onClick={() => handleDeletePelanggan(p.id)}
                                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 rounded-lg border border-rose-200 transition-colors"
                                >
                                  <Icons.Trash />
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

          {/* --- VIEW: TAGIHAN / INVOICE --- */}
          {activeTab === 'invoices' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Manajemen Tagihan Bulanan</h1>
                  <p className="text-slate-500 text-sm">Pembuatan invoice pelanggan bulanan, pelunasan pembayaran, edit detail, serta kirim ke WhatsApp pelanggan.</p>
                </div>
                <button 
                  onClick={() => {
                    const newInvs = pelanggan.map((p, index) => ({
                      id: `INV-05${String(invoices.length + index + 1).padStart(2, '0')}`,
                      pId: p.id,
                      name: p.name,
                      bulan: 'Mei 2026',
                      nominal: p.billing,
                      status: p.status === 'Aktif' ? 'Lunas' : 'Belum Bayar',
                      tglKirim: '2026-05-27'
                    }));
                    setInvoices([...newInvs, ...invoices]);
                    triggerNotification("Sukses menggenerasi invoice baru untuk seluruh pelanggan aktif.");
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-lg text-sm flex items-center space-x-1"
                >
                  <Icons.Plus />
                  <span>Generate Tagihan Massal</span>
                </button>
              </div>

              {editingInvoiceId && (
                <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center space-x-2">
                    <span className="bg-indigo-100 text-indigo-600 p-1 rounded-md"><Icons.Edit /></span>
                    <span>Edit Invoice #{editingInvoiceId}</span>
                  </h3>
                  <form onSubmit={handleSaveInvoice} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Bulan Periode</label>
                      <input 
                        type="text" 
                        value={invoiceForm.bulan}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, bulan: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nominal (Rp)</label>
                      <input 
                        type="number" 
                        value={invoiceForm.nominal}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, nominal: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Status Bayar</label>
                      <select 
                        value={invoiceForm.status}
                        onChange={(e) => setInvoiceForm({ ...invoiceForm, status: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                      >
                        <option value="Belum Bayar">Belum Bayar</option>
                        <option value="Lunas">Lunas</option>
                      </select>
                    </div>
                    <div className="flex space-x-2">
                      <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg text-sm">
                        Simpan Invoice
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setEditingInvoiceId(null)}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm"
                      >
                        Batal
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                <div className="p-4 bg-slate-50 border-b border-slate-200">
                  <h3 className="font-bold text-sm text-slate-700 uppercase tracking-wider">Invoice Bulan Berjalan (Mei 2026)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                        <th className="p-4">No Invoice</th>
                        <th className="p-4">Pelanggan</th>
                        <th className="p-4">Periode</th>
                        <th className="p-4 text-right">Total Nominal</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-center">Aksi / Kirim Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 font-mono font-bold text-slate-700">{inv.id}</td>
                          <td className="p-4">
                            <p className="font-bold text-slate-800">{inv.name}</p>
                            <p className="text-xs text-slate-500">ID Pelanggan: {inv.pId}</p>
                          </td>
                          <td className="p-4 text-slate-600 font-medium">{inv.bulan}</td>
                          <td className="p-4 text-right font-bold text-slate-900">Rp {inv.nominal.toLocaleString('id-ID')}</td>
                          <td className="p-4 text-center">
                            {inv.status === 'Lunas' ? (
                              <span className="inline-block bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-bold">
                                Terbayar / Lunas
                              </span>
                            ) : (
                              <span className="inline-block bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1 rounded-full text-xs font-bold">
                                Belum Dibayar
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center space-x-2">
                              {inv.status === 'Belum Bayar' && (
                                <button 
                                  onClick={() => handleSetLunas(inv.id)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-2.5 py-1.5 rounded-lg font-bold transition-colors shadow-sm"
                                  title="Konfirmasi Lunas Instan"
                                >
                                  Lunas
                                </button>
                              )}
                              
                              <button 
                                onClick={() => handleStartEditInvoice(inv)}
                                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-2 rounded-lg border border-indigo-200 transition-colors"
                                title="Ubah Tagihan"
                              >
                                <Icons.Edit />
                              </button>

                              <button 
                                onClick={() => handleSendInvoiceSmsOrWa(inv, 'WhatsApp')}
                                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 p-2 rounded-lg border border-emerald-200 transition-colors"
                                title="Kirim Tagihan WA"
                              >
                                <Icons.Whatsapp />
                              </button>

                              <button 
                                onClick={() => handleDeleteInvoice(inv.id)}
                                className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 rounded-lg border border-rose-200 transition-colors"
                                title="Hapus Invoice"
                              >
                                <Icons.Trash />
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
          )}

          {/* --- VIEW: SPEED BROADBAND PACKAGES --- */}
          {activeTab === 'layanan' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Paket Internet & Kecepatan WiFi</h1>
                  <p className="text-slate-500 text-sm">Definisikan pilihan tarif bulanan serta alokasi bandwidth (kecepatan) untuk pelanggan rumahan.</p>
                </div>
                <button 
                  onClick={() => {
                    setEditingPackageId(null);
                    setPackageForm({ nama: '', speed: '', harga: '', tipe: 'PPPoE' });
                    setShowAddPackageForm(!showAddPackageForm);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-lg text-sm flex items-center space-x-2 shadow-sm"
                >
                  <Icons.Plus />
                  <span>{showAddPackageForm ? 'Tutup Form' : 'Tambah Paket Baru'}</span>
                </button>
              </div>

              {showAddPackageForm && (
                <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 animate-fadeIn">
                  <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center space-x-2">
                    <span className="bg-indigo-100 text-indigo-600 p-1 rounded-md"><Icons.Edit /></span>
                    <span>{editingPackageId ? 'Edit Detail Paket Wifi' : 'Buat Paket Wifi Baru'}</span>
                  </h3>
                  <form onSubmit={handleSavePackage} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nama Paket</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Paket Home 15 Mbps"
                        value={packageForm.nama}
                        onChange={(e) => setPackageForm({ ...packageForm, nama: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Alokasi Bandwidth (Speed)</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: 15 Mbps"
                        value={packageForm.speed}
                        onChange={(e) => setPackageForm({ ...packageForm, speed: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Harga Bulanan (Rp)</label>
                      <input 
                        type="number" 
                        placeholder="Contoh: 180000"
                        value={packageForm.harga}
                        onChange={(e) => setPackageForm({ ...packageForm, harga: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg text-sm">
                        {editingPackageId ? 'Simpan Update' : 'Publish Paket'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => { setShowAddPackageForm(false); setEditingPackageId(null); }}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm"
                      >
                        Batal
                      </button>
                    </div>
                  </form>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {layanan.map((lay) => (
                  <div key={lay.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase bg-indigo-50 text-indigo-700">
                          {lay.tipe} / HOME
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{lay.id}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-800 text-lg mb-1">{lay.nama}</h3>
                      <div className="space-y-2 mt-4 text-sm text-slate-600">
                        <div className="flex justify-between border-b border-slate-100 pb-1.5">
                          <span>Batas Kecepatan</span>
                          <span className="font-bold text-slate-800">{lay.speed}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-1.5">
                          <span>Periode Tagih</span>
                          <span className="font-semibold text-slate-800">Setiap Bulan</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-lg font-black text-indigo-950">Rp {lay.harga.toLocaleString('id-ID')}</span>
                      <div className="flex space-x-1.5">
                        <button 
                          onClick={() => handleStartEditPackage(lay)} 
                          className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-2 rounded-lg border border-indigo-200 transition-all"
                          title="Ubah Paket Ini"
                        >
                          <Icons.Edit />
                        </button>
                        <button 
                          onClick={() => handleDeletePackage(lay.id)} 
                          className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 rounded-lg border border-rose-200 transition-all"
                          title="Hapus Paket"
                        >
                          <Icons.Trash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* --- VIEW: LAPORAN (FINANCIAL/MUTASI - FULLY EDITABLE) --- */}
          {activeTab === 'laporan' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Laporan Keuangan WiFi</h1>
                  <p className="text-slate-500 text-sm">Monitoring rincian omzet bersih, pengeluaran operasional, serta mutasi konfirmasi kas masuk secara real-time.</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg">
                  <span className="text-xs text-indigo-600 font-semibold uppercase block">Total Proyeksi Omzet Bulanan</span>
                  <span className="text-2xl font-black text-indigo-900">Rp {(tagihanLunas + tagihanTertunggak).toLocaleString('id-ID')}</span>
                </div>
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
                  <span className="text-xs text-emerald-600 font-semibold uppercase block">Dana Masuk (Tagihan Terbayar)</span>
                  <span className="text-2xl font-black text-emerald-900">Rp {tagihanLunas.toLocaleString('id-ID')}</span>
                </div>
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-lg">
                  <span className="text-xs text-rose-600 font-semibold uppercase block">Total Pengeluaran Operasional</span>
                  <span className="text-2xl font-black text-rose-900">Rp {totalPengeluaran.toLocaleString('id-ID')}</span>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                  <span className="text-xs text-blue-600 font-semibold uppercase block">Saldo Kas Bersih</span>
                  <span className="text-2xl font-black text-blue-900">Rp {omzetBersih.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
                  <h3 className="text-base font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">
                    {editingExpenseId ? 'Edit Transaksi Pengeluaran' : 'Catat Transaksi Finansial'}
                  </h3>
                  <form onSubmit={handleAddManualTransaction} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Jenis Transaksi</label>
                      <select 
                        value={manualTx.type}
                        onChange={(e) => setManualTx({ ...manualTx, type: e.target.value })}
                        disabled={editingExpenseId !== null}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                      >
                        <option value="Pemasukan">Pemasukan Kas (Luar Tagihan WiFi)</option>
                        <option value="Pengeluaran">Pengeluaran Operasional NOC</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Deskripsi Transaksi / Item</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Pembelian Konektor RJ45"
                        value={manualTx.item}
                        onChange={(e) => setManualTx({ ...manualTx, item: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    {manualTx.type === 'Pengeluaran' && (
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Kategori Pengeluaran</label>
                        <select 
                          value={manualTx.kategori}
                          onChange={(e) => setManualTx({ ...manualTx, kategori: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                        >
                          <option value="Kabel & Hardware">Kabel & Hardware</option>
                          <option value="Operasional">Operasional Lapangan</option>
                          <option value="Sewa Bandwidth">Sewa Bandwidth Utama</option>
                          <option value="Lain-lain">Kebutuhan Lain-lain</option>
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nominal Transaksi (Rp)</label>
                      <input 
                        type="number" 
                        placeholder="Contoh: 75000"
                        value={manualTx.nominal}
                        onChange={(e) => setManualTx({ ...manualTx, nominal: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-sm transition-all shadow-md">
                        {editingExpenseId ? 'Simpan Perubahan' : 'Simpan Transaksi'}
                      </button>
                      {editingExpenseId && (
                        <button 
                          type="button" 
                          onClick={() => {
                            setEditingExpenseId(null);
                            setManualTx({ type: 'Pemasukan', item: '', kategori: 'Biaya Instalasi', nominal: '', pic: 'admin' });
                          }}
                          className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 rounded-lg text-sm"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 lg:col-span-2 overflow-hidden">
                  <div className="p-4 bg-slate-50 border-b border-slate-200">
                    <h3 className="font-bold text-sm text-slate-700 uppercase tracking-wider">Log Mutasi Pengeluaran Operasional</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                          <th className="p-4">Tanggal</th>
                          <th className="p-4">Kategori</th>
                          <th className="p-4">Item Pengeluaran</th>
                          <th className="p-4">Penanggung Jawab</th>
                          <th className="p-4 text-right">Nominal</th>
                          <th className="p-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {expenses.map((exp) => (
                          <tr key={exp.id} className="hover:bg-slate-50/50">
                            <td className="p-4 text-slate-500 text-xs">{exp.tgl}</td>
                            <td className="p-4">
                              <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-xs font-bold">
                                {exp.kategori}
                              </span>
                            </td>
                            <td className="p-4 font-semibold text-slate-700">{exp.item}</td>
                            <td className="p-4 text-slate-600 text-xs">{exp.pic}</td>
                            <td className="p-4 text-right font-black text-rose-600">- Rp {exp.nominal.toLocaleString('id-ID')}</td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center space-x-1.5">
                                <button 
                                  onClick={() => handleStartEditExpense(exp)}
                                  className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-1.5 rounded border border-indigo-200 transition-colors"
                                  title="Ubah Pengeluaran"
                                >
                                  <Icons.Edit />
                                </button>
                                <button 
                                  onClick={() => handleDeleteExpense(exp.id)}
                                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1.5 rounded border border-rose-200 transition-colors"
                                  title="Hapus"
                                >
                                  <Icons.Trash />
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

          {/* --- VIEW: KONEKSI MIKROTIK & OLT --- */}
          {activeTab === 'network' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Integrasi OLT & Mikrotik Server</h1>
                  <p className="text-slate-500 text-sm">Konfigurasi alamat endpoint API Router, parameter Laser OLT, serta pengujian diagnostik.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider border-b pb-2 flex items-center justify-between">
                    <span>A. Kredensial API Mikrotik</span>
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Host IP Mikrotik</label>
                      <input 
                        type="text" 
                        value={settings.routerIp}
                        onChange={(e) => setSettings({ ...settings, routerIp: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Port API</label>
                      <input 
                        type="text" 
                        value={settings.port}
                        onChange={(e) => setSettings({ ...settings, port: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">API User</label>
                      <input 
                        type="text" 
                        value={settings.mikrotikUser}
                        onChange={(e) => setSettings({ ...settings, mikrotikUser: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">API Password</label>
                      <input 
                        type="password" 
                        value={settings.mikrotikPass}
                        onChange={(e) => setSettings({ ...settings, mikrotikPass: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                  <div className="pt-2">
                    <button 
                      onClick={handleTestMikrotikConnection}
                      disabled={isTestingMikrotik}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center space-x-2 shadow-sm"
                    >
                      {isTestingMikrotik ? (
                        <span>Sedang Menguji Koneksi Router...</span>
                      ) : (
                        <span>Simpan & Tes Koneksi Router</span>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider border-b pb-2 flex items-center justify-between">
                    <span>B. Konfigurasi Hub OLT</span>
                    <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></span>
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">IP Management OLT</label>
                      <input 
                        type="text" 
                        value={settings.oltIp}
                        onChange={(e) => setSettings({ ...settings, oltIp: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tipe / Vendor OLT</label>
                      <input 
                        type="text" 
                        value={settings.oltType}
                        onChange={(e) => setSettings({ ...settings, oltType: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">PON Laser Standard Target</label>
                      <input 
                        type="text" 
                        value={settings.oltLaserTarget}
                        onChange={(e) => setSettings({ ...settings, oltLaserTarget: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Active PON Slots</label>
                      <input 
                        type="text" 
                        value={settings.oltSlotActive}
                        onChange={(e) => setSettings({ ...settings, oltSlotActive: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                  <div className="pt-2">
                    <button 
                      onClick={handleTestOltConnection}
                      disabled={isTestingOlt}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center space-x-2 shadow-sm"
                    >
                      {isTestingOlt ? (
                        <span>Menguji Parameter OLT...</span>
                      ) : (
                        <span>Simpan & Tes Koneksi OLT</span>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* --- VIEW: MANAJEMEN STAFF --- */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Manajemen Akun Staff</h1>
                  <p className="text-slate-500 text-sm">Kelola tim, teknisi NOC, dan admin penagihan yang berhak masuk ke sistem Tiva Network.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
                  <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">Daftarkan Staff Baru</h3>
                  <form onSubmit={handleAddStaff} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nama Lengkap Staff</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Muhammad Rendi" 
                        value={newStaff.name}
                        onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Username Login</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: rendi_noc" 
                        value={newStaff.username}
                        onChange={(e) => setNewStaff({...newStaff, username: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Password</label>
                      <input 
                        type="password" 
                        placeholder="Ketik password" 
                        value={newStaff.password}
                        onChange={(e) => setNewStaff({...newStaff, password: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Hak Akses Role</label>
                      <select 
                        value={newStaff.role}
                        onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm bg-white"
                      >
                        <option value="Staff">Staff Lapangan / NOC</option>
                        <option value="Admin">Admin (Akses Pengaturan Utama)</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg text-sm shadow-md transition-all">
                      Daftarkan Staff Baru
                    </button>
                  </form>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 lg:col-span-2 overflow-hidden">
                  <div className="p-4 bg-slate-50 border-b border-slate-200">
                    <span className="font-bold text-sm text-slate-700 uppercase tracking-wider">Daftar Akun Staff Aktif ({staff.length})</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                          <th className="p-4">Nama Lengkap</th>
                          <th className="p-4">Username</th>
                          <th className="p-4">Role</th>
                          <th className="p-4 text-center">Status</th>
                          <th className="p-4 text-center">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {staff.map((s) => (
                          <tr key={s.id} className="hover:bg-slate-50/50">
                            <td className="p-4">
                              <p className="font-bold text-slate-800">{s.name}</p>
                              <p className="text-xs text-slate-400">ID: {s.id}</p>
                            </td>
                            <td className="p-4 font-mono text-indigo-600 text-xs">@{s.username}</td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                s.role === 'Admin' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-50 text-slate-600 border border-slate-200'
                              }`}>
                                {s.role}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              {s.status === 'Aktif' ? (
                                <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-xs font-bold">
                                  Aktif
                                </span>
                              ) : (
                                <span className="inline-block bg-slate-100 text-slate-400 border border-slate-200 px-2 py-0.5 rounded-full text-xs font-bold">
                                  Non-Aktif
                                </span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center space-x-1.5">
                                <button 
                                  onClick={() => handleToggleStaffStatus(s.id)}
                                  className="bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded border border-slate-200 transition-colors"
                                  title="Ganti Status Aktif/Non-Aktif"
                                >
                                  Status
                                </button>
                                <button 
                                  onClick={() => handleDeleteStaff(s.id)}
                                  className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1.5 rounded border border-rose-200 transition-colors"
                                  title="Hapus Akun Staff"
                                >
                                  <Icons.Trash />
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

          {/* --- VIEW: PENGATURAN PROFILE ISP --- */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Pengaturan Tiva Network</h1>
                  <p className="text-slate-500 text-sm">Konfigurasi profile usaha, info tagihan, dan koordinasi kantor.</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <form onSubmit={(e) => { e.preventDefault(); triggerNotification("Pengaturan berhasil disimpan."); }} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">Nama Usaha / ISP</label>
                      <input 
                        type="text" 
                        value={settings.appName}
                        onChange={(e) => setSettings({...settings, appName: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">No WhatsApp Pengirim Reminder</label>
                      <input 
                        type="text" 
                        value={settings.contact}
                        onChange={(e) => setSettings({...settings, contact: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm"
                      />
                    </div>
                  </div>
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg text-sm shadow">
                    Simpan Perubahan
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* --- VIEW: PAYMENT GATEWAY --- */}
          {activeTab === 'payment' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">Otomatisasi Pembayaran (Payment Gateway)</h1>
                  <p className="text-slate-500 text-sm">Aktifkan pembayaran otomatis terintegrasi langsung dengan Mikrotik Isolir bypass.</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
                <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-150 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="font-bold text-emerald-900">Otomatisasi Lunas & Buka Isolir</h4>
                    <p className="text-xs text-emerald-700">Ketika pelanggan membayar QRIS pada invoice WA, sistem payment gateway (Tripay/Midtrans) akan memproses, memperbarui invoice ke LUNAS, dan mengirimkan perintah API Mikrotik untuk mengaktifkan speed pelanggan secara otomatis tanpa tindakan admin.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>

      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 text-center py-4 text-xs text-slate-500 z-20 flex flex-col sm:flex-row items-center justify-between px-6 gap-2">
        <p>
          <strong>{settings.appName} Broadband</strong> &copy; 2026. Dioptimalkan untuk Manajemen WiFi Rumahan.
        </p>
        <p className="text-slate-400 font-semibold">
          Status NOC: Terkoneksi Lancar | FTTH v2.6
        </p>
      </footer>

    </div>
  );
}

```
