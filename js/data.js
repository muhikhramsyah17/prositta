const userData = {
  email: 'mahasiswa@ut.ac.id',
  password: 'password123',
  name: 'Budi Santoso',
  studentId: '1234567890'
};

const bahanAjarData = [
  {
    id: 1,
    title: 'Pengantar Ilmu Komunikasi',
    code: 'COMM101',
    author: 'Prof. Dr. Bambang',
    quantity: 45,
    price: 125000,
    type: 'Modul',
    status: 'Tersedia'
  },
  {
    id: 2,
    title: 'Teori Manajemen Modern',
    code: 'MGT201',
    author: 'Dr. Siti Nurhaliza',
    quantity: 32,
    price: 145000,
    type: 'Buku Teks',
    status: 'Tersedia'
  },
  {
    id: 3,
    title: 'Kimia Dasar untuk Sains',
    code: 'SCI105',
    author: 'Prof. Ir. Hendrik',
    quantity: 18,
    price: 165000,
    type: 'Modul',
    status: 'Tersedia'
  },
  {
    id: 4,
    title: 'Matematika Terapan',
    code: 'MATH301',
    author: 'Dr. Eka Prasetya',
    quantity: 8,
    price: 135000,
    type: 'Buku Teks',
    status: 'Stok Terbatas'
  },
  {
    id: 5,
    title: 'Etika Bisnis dan Tanggung Jawab Sosial',
    code: 'BUS250',
    author: 'Dr. Lily Wahyu',
    quantity: 55,
    price: 95000,
    type: 'Modul',
    status: 'Tersedia'
  }
];

const orderData = [
  {
    doNumber: 'DO001',
    studentName: 'Budi Santoso',
    status: 'Dikirim',
    progress: 75,
    expedition: 'JNE',
    sendDate: '15 Nov 2024',
    packageType: 'Modul + Buku Teks',
    payment: 'Lunas'
  },
  {
    doNumber: 'DO002',
    studentName: 'Siti Nurhaliza',
    status: 'Dalam Proses',
    progress: 40,
    expedition: 'Pos Indonesia',
    sendDate: '18 Nov 2024',
    packageType: 'Modul',
    payment: 'Cicilan 1/3'
  },
  {
    doNumber: 'DO003',
    studentName: 'Ahmad Wijaya',
    status: 'Dikemas',
    progress: 30,
    expedition: 'Tiki',
    sendDate: '19 Nov 2024',
    packageType: 'Buku Teks',
    payment: 'Lunas'
  },
  {
    doNumber: 'DO004',
    studentName: 'Eka Prasetya',
    status: 'Diterima',
    progress: 100,
    expedition: 'Grab',
    sendDate: '10 Nov 2024',
    packageType: 'Modul + Buku Teks',
    payment: 'Lunas'
  }
];

// Fungsi helper
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) {
    return { text: 'Pagi', emoji: '🌅' };
  } else if (hour < 15) {
    return { text: 'Siang', emoji: '☀️' };
  } else if (hour < 18) {
    return { text: 'Sore', emoji: '🌤️' };
  } else {
    return { text: 'Malam', emoji: '🌙' };
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
}

function findOrderByDO(doNumber) {
  return orderData.find(order => order.doNumber === doNumber);
}
