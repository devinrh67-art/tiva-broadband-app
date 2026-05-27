import React, { useState } from 'react';

// Database lokal sederhana untuk data staff (bisa dikembangkan/disesuaikan)
const initialStaff = [
  { id: 1, username: 'admin', password: '123', name: 'Admin Utama', role: 'Administrator', status: 'Aktif' },
  { id: 2, username: 'staff1', password: '123', name: 'Devin', role: 'Staff Lapangan', status: 'Aktif' },
  { id: 3, username: 'budi', password: '123', name: 'Budi', role: 'Staff Teknis', status: 'Non-Aktif' }
];

export default function App() {
  const [staff, setStaff] = useState(initialStaff);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [notification, setNotification] = useState('');

  // Fungsi Pemicu Notifikasi
  const triggerNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  // --- LOGIN HANDLER (ANTI-ERROR VERCEL & HP) ---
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

  // --- LOGOUT HANDLER ---
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    triggerNotification('Berhasil keluar dari sistem.');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      {notification && (
        <div style={{ padding: '10px', backgroundColor: '#333', color: '#fff', borderRadius: '5px', marginBottom: '15px', textAlign: 'center' }}>
          {notification}
        </div>
      )}

      {!isLoggedIn ? (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
          <h2>Login Tiva Broadband App</h2>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '10px' }}>
              <label>Username:</label><br/>
              <input 
                type="text" 
                style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
                value={loginForm.username} 
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })} 
                required 
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Password:</label><br/>
              <input 
                type="password" 
                style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ccc' }}
                value={loginForm.password} 
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} 
                required 
              />
            </div>
            <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#0070f3', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
              Masuk ke Panel
            </button>
          </form>
        </div>
      ) : (
        <div>
          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#eef9ff', marginBottom: '20px' }}>
            <h2>Panel Utama ISP App</h2>
            <p>Selamat Datang, <strong>{currentUser.name}</strong> ({currentUser.role})</p>
            <button onClick={handleLogout} style={{ padding: '8px 12px', backgroundColor: '#ff0000', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Keluar Sesi
            </button>
          </div>

          <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', backgroundColor: '#fff' }}>
            <h3>Log Aktivitas Panel</h3>
            {logs.length === 0 ? <p style={{ color: '#666' }}>Belum ada aktivitas terbaru.</p> : (
              <ul style={{ paddingLeft: '20px' }}>
                {logs.map(log => (
                  <li key={log.id} style={{ marginBottom: '5px' }}>
                    <small style={{ color: '#888' }}>[{log.time}]</small> {log.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
