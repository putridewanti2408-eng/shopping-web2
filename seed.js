/**
 * seed.js — Seeds initial product catalog and default admin account.
 * Runs once; skips if data already exists in localStorage.
 */

(function seedData() {
  // ── Products ───────────────────────────────────────────────────────────────
  if (!localStorage.getItem('sw_products')) {
    const products = [
      {
        id: generateId(),
        name: 'Kaos Polos Putih',
        description: 'Kaos polos berbahan katun combed 30s, nyaman dipakai sehari-hari.',
        price: 5000,
        image: 'https://placehold.co/400x400?text=Kaos+Putih',
        stock: 50,
      },
      {
        id: generateId(),
        name: 'Kaos Polos Hitam',
        description: 'Kaos polos hitam premium, bahan katun lembut dan tahan lama.',
        price: 5000,
        image: 'https://placehold.co/400x400?text=Kaos+Hitam',
        stock: 45,
      },
      {
        id: generateId(),
        name: 'Kemeja Flannel Kotak-Kotak',
        description: 'Kemeja flannel motif kotak-kotak, cocok untuk gaya kasual.',
        price: 12000,
        image: 'https://placehold.co/400x400?text=Kemeja+Flannel',
        stock: 30,
      },
      {
        id: generateId(),
        name: 'Celana Jeans Slim Fit',
        description: 'Celana jeans slim fit biru, bahan denim berkualitas tinggi.',
        price: 15000,
        image: 'https://placehold.co/400x400?text=Jeans+Slim',
        stock: 25,
      },
      {
        id: generateId(),
        name: 'Hoodie Abu-Abu',
        description: 'Hoodie abu-abu tebal, hangat dan stylish untuk cuaca dingin.',
        price: 14000,
        image: 'https://placehold.co/400x400?text=Hoodie+Abu',
        stock: 20,
      },
      {
        id: generateId(),
        name: 'Rok Mini Floral',
        description: 'Rok mini motif bunga-bunga, ringan dan feminin.',
        price: 8000,
        image: 'https://placehold.co/400x400?text=Rok+Floral',
        stock: 35,
      },
      {
        id: generateId(),
        name: 'Dress Casual Stripe',
        description: 'Dress kasual motif garis, cocok untuk jalan-jalan santai.',
        price: 11000,
        image: 'https://placehold.co/400x400?text=Dress+Stripe',
        stock: 18,
      },
      {
        id: generateId(),
        name: 'Jaket Bomber Hijau',
        description: 'Jaket bomber warna hijau army, bahan polyester ringan.',
        price: 15000,
        image: 'https://placehold.co/400x400?text=Jaket+Bomber',
        stock: 15,
      },
      {
        id: generateId(),
        name: 'Celana Chino Krem',
        description: 'Celana chino warna krem, cocok untuk tampilan semi-formal.',
        price: 13000,
        image: 'https://placehold.co/400x400?text=Chino+Krem',
        stock: 22,
      },
      {
        id: generateId(),
        name: 'Blouse Polos Navy',
        description: 'Blouse polos warna navy, bahan rayon adem dan jatuh.',
        price: 9000,
        image: 'https://placehold.co/400x400?text=Blouse+Navy',
        stock: 28,
      },
      {
        id: generateId(),
        name: 'Kaos Oversize Tie-Dye',
        description: 'Kaos oversize motif tie-dye warna-warni, tampil unik dan trendi.',
        price: 7000,
        image: 'https://placehold.co/400x400?text=Kaos+TieDye',
        stock: 40,
      },
      {
        id: generateId(),
        name: 'Kemeja Putih Formal',
        description: 'Kemeja putih polos bahan katun, cocok untuk acara formal.',
        price: 10000,
        image: 'https://placehold.co/400x400?text=Kemeja+Formal',
        stock: 33,
      },
      {
        id: generateId(),
        name: 'Celana Pendek Cargo',
        description: 'Celana pendek cargo dengan banyak kantong, praktis dan kasual.',
        price: 9000,
        image: 'https://placehold.co/400x400?text=Cargo+Shorts',
        stock: 27,
      },
      {
        id: generateId(),
        name: 'Sweater Rajut Coklat',
        description: 'Sweater rajut warna coklat, hangat dan nyaman dipakai.',
        price: 13000,
        image: 'https://placehold.co/400x400?text=Sweater+Rajut',
        stock: 16,
      },
      {
        id: generateId(),
        name: 'Tank Top Polos Merah',
        description: 'Tank top polos warna merah, bahan spandex elastis.',
        price: 3000,
        image: 'https://placehold.co/400x400?text=Tank+Top+Merah',
        stock: 60,
      },
      {
        id: generateId(),
        name: 'Cardigan Panjang Krem',
        description: 'Cardigan panjang warna krem, cocok dipadukan dengan berbagai outfit.',
        price: 12000,
        image: 'https://placehold.co/400x400?text=Cardigan+Krem',
        stock: 20,
      },
      {
        id: generateId(),
        name: 'Celana Jogger Abu',
        description: 'Celana jogger abu-abu, nyaman untuk olahraga maupun santai.',
        price: 8000,
        image: 'https://placehold.co/400x400?text=Jogger+Abu',
        stock: 38,
      },
      {
        id: generateId(),
        name: 'Dress Maxi Batik',
        description: 'Dress maxi motif batik modern, anggun dan elegan.',
        price: 14000,
        image: 'https://placehold.co/400x400?text=Dress+Batik',
        stock: 12,
      },
      {
        id: generateId(),
        name: 'Polo Shirt Biru',
        description: 'Polo shirt warna biru, bahan lacoste berkualitas.',
        price: 10000,
        image: 'https://placehold.co/400x400?text=Polo+Biru',
        stock: 30,
      },
      {
        id: generateId(),
        name: 'Rok Plisket Hitam',
        description: 'Rok plisket hitam, cocok untuk tampilan formal maupun kasual.',
        price: 7000,
        image: 'https://placehold.co/400x400?text=Rok+Plisket',
        stock: 24,
      },
      {
        id: generateId(),
        name: 'Jaket Denim Biru',
        description: 'Jaket denim biru klasik, timeless dan serbaguna.',
        price: 15000,
        image: 'https://placehold.co/400x400?text=Jaket+Denim',
        stock: 14,
      },
      {
        id: generateId(),
        name: 'Kaos Bergambar Kuning',
        description: 'Kaos bergambar grafis warna kuning, ekspresif dan fun.',
        price: 6000,
        image: 'https://placehold.co/400x400?text=Kaos+Grafis',
        stock: 42,
      },
      {
        id: generateId(),
        name: 'Kemeja Batik Lengan Pendek',
        description: 'Kemeja batik lengan pendek, cocok untuk acara semi-formal.',
        price: 11000,
        image: 'https://placehold.co/400x400?text=Batik+Pendek',
        stock: 19,
      },
      {
        id: generateId(),
        name: 'Legging Hitam',
        description: 'Legging hitam bahan spandex, nyaman untuk aktivitas sehari-hari.',
        price: 4000,
        image: 'https://placehold.co/400x400?text=Legging+Hitam',
        stock: 55,
      },
      {
        id: generateId(),
        name: 'Vest Rajut Putih',
        description: 'Vest rajut warna putih, cocok dipadukan dengan kemeja atau kaos.',
        price: 9000,
        image: 'https://placehold.co/400x400?text=Vest+Rajut',
        stock: 21,
      },
      {
        id: generateId(),
        name: 'Celana Kulot Motif',
        description: 'Celana kulot motif geometris, modis dan nyaman.',
        price: 10000,
        image: 'https://placehold.co/400x400?text=Kulot+Motif',
        stock: 26,
      },
      {
        id: generateId(),
        name: 'Blouse Renda Putih',
        description: 'Blouse dengan detail renda warna putih, feminim dan elegan.',
        price: 11000,
        image: 'https://placehold.co/400x400?text=Blouse+Renda',
        stock: 17,
      },
      {
        id: generateId(),
        name: 'Kaos Raglan Merah Putih',
        description: 'Kaos raglan kombinasi merah dan putih, sporty dan kasual.',
        price: 6000,
        image: 'https://placehold.co/400x400?text=Raglan+Merah',
        stock: 48,
      },
      {
        id: generateId(),
        name: 'Jaket Parasut Hitam',
        description: 'Jaket parasut hitam ringan, tahan angin dan hujan ringan.',
        price: 13000,
        image: 'https://placehold.co/400x400?text=Jaket+Parasut',
        stock: 11,
      },
      {
        id: generateId(),
        name: 'Tunik Polos Tosca',
        description: 'Tunik polos warna tosca, panjang dan nyaman untuk aktivitas harian.',
        price: 8000,
        image: 'https://placehold.co/400x400?text=Tunik+Tosca',
        stock: 32,
      },
    ];

    saveProducts(products);
  }

  // ── Admin account ──────────────────────────────────────────────────────────
  const accounts = getAccounts();
  const hasAdmin = accounts.some(function (a) { return a.role === 'admin'; });

  if (!hasAdmin) {
    // Simple hash: used only for demo purposes
    const adminPassword = 'admin123';
    const passwordHash = hashPasswordSimple(adminPassword);

    const adminAccount = {
      id: generateId(),
      email: 'admin@store.com',
      displayName: 'Admin',
      passwordHash: passwordHash,
      address: '',
      phone: '',
      role: 'admin',
    };

    accounts.push(adminAccount);
    saveAccounts(accounts);
  }
})();

/**
 * Simple password hash for demo purposes.
 * Produces a deterministic string from the input.
 */
function hashPasswordSimple(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return 'hash_' + Math.abs(hash).toString(16);
}
