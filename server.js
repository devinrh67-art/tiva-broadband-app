const express = require('express');
const app = express();
app.use(express.json());

// ==========================================
// DATABASE SIMULASI (In-Memory Storage)
// ==========================================
let packages = [
    { id: 1, name: "Home Basic 20 Mbps", price: 150000 },
    { id: 2, name: "Home Pro 50 Mbps", price: 300000 }
];

let customers = [
    { id: 1, name: "Budi Santoso", phone: "08123456789", address: "Jl. Merdeka No. 10", package_id: 1, pppoe_user: "budi_home20", status: "active" },
    { id: 2, name: "Siti Rahma", phone: "08987654321", address: "Perum Asri Blok C", package_id: 2, pppoe_user: "siti_pro50", status: "active" }
];

let invoices = [
    { id: 101, customer_id: 1, month: "Mei 2026", amount: 150000, status: "unpaid", due_date: "2026-05-20" }, // Melewati jatuh tempo
    { id: 102, customer_id: 2, month: "Mei 2026", amount: 300000, status: "paid", due_date: "2026-05-20" }
];

let cs_tickets = [];

// ==========================================
// FUNGSI UTILITAS (SIMULASI MIKROTIK)
// ==========================================
function updateMikrotikProfile(pppoe_user, profileName) {
    // Pada produksi, fungsi ini berisi koneksi API/SSH ke MikroTik Anda
    console.log(`[MikroTik] Mengubah profil PPPoE '${pppoe_user}' menjadi: ${profileName}`);
}

// ==========================================
// ENDPOINT 1: LAYANAN BILLING (TAGIHAN)
// ==========================================

// Bayar Tagihan & Otomatis Aktifkan Internet
app.post('/api/billing/pay', (req, res) => {
    const { invoice_id } = req.body;
    const invoice = invoices.find(inv => inv.id === invoice_id);

    if (!invoice) return res.status(404).json({ message: "Tagihan tidak ditemukan" });
    if (invoice.status === 'paid') return res.status(400).json({ message: "Tagihan sudah lunas" });

    // Update status tagihan dan pelanggan
    invoice.status = 'paid';
    const customer = customers.find(c => c.id === invoice.customer_id);
    
    if (customer.status === 'isolated') {
        customer.status = 'active';
        updateMikrotikProfile(customer.pppoe_user, "Profile_Default_Internet");
    }

    res.json({ 
        message: "Pembayaran berhasil, internet pelanggan otomatis diaktifkan kembali", 
        invoice, 
        customer_status: customer.status 
    });
});

// Jalankan Pengecekan Isolir Otomatis (Cron Job Trigger)
app.post('/api/billing/cron-isolir', (req, res) => {
    const today = new Date().toISOString().split('T')[0]; // Format YYYY-MM-DD
    let isolatedCount = 0;

    invoices.forEach(inv => {
        if (inv.status === 'unpaid' && inv.due_date < today) {
            inv.status = 'isolated';
            const customer = customers.find(c => c.id === inv.customer_id);
            
            if (customer && customer.status !== 'isolated') {
                customer.status = 'isolated';
                updateMikrotikProfile(customer.pppoe_user, "Profile_Isolir");
                isolatedCount++;

                // Buat tiket CS otomatis
                cs_tickets.push({
                    id: cs_tickets.length + 1,
                    customer_id: customer.id,
                    category: "Sistem Billing",
                    description: `Isolir otomatis akibat tunggakan bulan ${inv.month}`,
                    status: "closed"
                });
            }
        }
    });

    res.json({ message: `Sistem selesai memeriksa tagihan. ${isolatedCount} pelanggan berhasil diisolir.` });
});

// ==========================================
// ENDPOINT 2: LAYANAN PELANGGAN (CS TICKETING)
// ==========================================

// Buat Tiket Komplain Baru (Internet Lambat / Mati / Kabel Putus)
app.post('/api/cs/tickets', (req, res) => {
    const { customer_id, category, description } = req.body;
    const customer = customers.find(c => c.id === customer_id);

    if (!customer) return res.status(404).json({ message: "Pelanggan tidak ditemukan" });

    const newTicket = {
        id: cs_tickets.length + 1,
        customer_id,
        customer_name: customer.name,
        customer_status: customer.status, // Agen CS bisa langsung melihat jika statusnya terisolir
        category,
        description,
        status: "open",
        created_at: new Date()
    };

    cs_tickets.push(newTicket);
    
    // Notifikasi jika ternyata komplain karena terisolir belum bayar
    let notice = "Tiket berhasil dibuat.";
    if (customer.status === 'isolated') {
        notice += " PERINGATAN: Pelanggan ini sedang dalam status ISOLIR (Belum bayar tagihan).";
    }

    res.status(201).json({ message: notice, ticket: newTicket });
});

// Lihat Semua Tiket CS Aktif
app.get('/api/cs/tickets', (req, res) => {
    res.json(cs_tickets);
});

// ==========================================
// RUN SERVER
// ==========================================
const PORT = 3000;
app.listen(PORT, () => console.log(`ISP Billing & CS System berjalan di http://localhost:${PORT}`));
0

