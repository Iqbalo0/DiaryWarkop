// Local Database Service for DiaryWarkop
// Stored in localStorage for persistent offline usage

const LOCAL_STORAGE_KEY = 'diary_warkop_data';
const ADMIN_PASSCODE = 'sanger2026'; // Default passcode

// Realistic mock data with coverImage URLs
const INITIAL_WARKOPS = [
  {
    id: 'solong-ulee-kareng',
    name: 'Warkop Solong (Ulee Kareng)',
    latitude: 5.5645,
    longitude: 95.3577,
    address: 'Jl. T. Iskandar No.13-14, Ulee Kareng, Banda Aceh',
    description: 'Warung kopi legendaris di Banda Aceh berdiri sejak 1974. Sangat terkenal dengan Kopi Robusta tradisional khas Ulee Kareng yang diracik dengan saringan kain tinggi oleh barista lokal.',
    facilities: ['Traditional Brewing', 'WiFi', 'Parking', 'Outdoor Area'],
    sangerRating: 4.8,
    coverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
    reviews: [
      {
        id: 'rev-solong-1',
        userName: 'Rian Kupi',
        rating: 5,
        sangerRating: 5,
        photo: '',
        text: 'Sanger dingin di sini tiada tandingannya. Kopi pekat, manis susunya pas, dan sensasi robusa Acehnya kerasa banget di tenggorokan. Legendaris!',
        timestamp: '2026-06-27T14:30:00.000Z',
        isVerified: true
      },
      {
        id: 'rev-solong-2',
        userName: 'Cut Nabila',
        rating: 4,
        sangerRating: 4,
        photo: '',
        text: 'Tempatnya ramai terus terutama malam hari. Kalau mau ngerasain vibes warkop Aceh asli, di sinilah tempatnya. Kopinya strong banget, bikin melek!',
        timestamp: '2026-06-26T08:15:00.000Z',
        isVerified: true
      }
    ],
    menu: [
      { name: 'Sanger Saring Tradisional (Hot)', price: 12000, description: 'Perpaduan kopi saring robusta pekat khas Ulee Kareng dengan susu kental manis presisi.', tag: 'Best Seller' },
      { name: 'Sanger Dingin (Ice)', price: 14000, description: 'Sanger saring disajikan dengan es batu kristal segar, manis legit.', tag: 'Populer' },
      { name: 'Kopi Hitam Saring Ulee Kareng', price: 9000, description: 'Kopi robusta murni disaring berkali-kali menghasilkan buih cokelat aromatik.', tag: 'Legendaris' },
      { name: 'Roti Sele Khas Solong', price: 10000, description: 'Roti bakar dilapisi selai srikaya buatan sendiri yang legit manis.', tag: 'Wajib Coba' }
    ]
  },
  {
    id: 'dhapu-kupi',
    name: 'Dhapu Kupi (Simpang Lima)',
    latitude: 5.5582,
    longitude: 95.3283,
    address: 'Jl. T. Panglima Polem, Simpang Lima, Banda Aceh',
    description: 'Terletak di jantung kota Banda Aceh, tepat di samping Simpang Lima. Buka 24 jam dengan tempat yang sangat luas dan menjadi tempat kumpul favorit mahasiswa dan pekerja.',
    facilities: ['24 Hours', 'WiFi', 'AC Room', 'Indoor Area', 'Big screen for soccer'],
    sangerRating: 4.5,
    coverImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80',
    reviews: [
      {
        id: 'rev-dhapu-1',
        userName: 'Agus Peunayong',
        rating: 4,
        sangerRating: 5,
        photo: '',
        text: 'Sanger espresso (Sanger Sanger) mereka mantap kali! Paling enak buat nongkrong sambil nonton bola bareng kawan-kawan. Buka 24 jam pula.',
        timestamp: '2026-06-27T10:00:00.000Z',
        isVerified: true
      }
    ],
    menu: [
      { name: 'Sanger Espresso (Sanger Sanger)', price: 16000, description: 'Kopi sanger modern yang di-extract menggunakan mesin espresso dengan crema tebal.', tag: 'Best Seller' },
      { name: 'Kupi Khop Tradisional', price: 15000, description: 'Kopi robusta kasar disajikan terbalik dengan sedotan di atas piring kecil.', tag: 'Unik' },
      { name: 'Mie Aceh Kepiting Spesial', price: 28000, description: 'Mie Aceh tebal kaya rempah dengan kepiting segar utuh, dimasak basah.', tag: 'Terfavorit' },
      { name: 'Nasi Goreng Kambing Aceh', price: 20000, description: 'Nasi goreng beraroma rempah kari dengan potongan daging kambing empuk.', tag: 'Malam Hari' }
    ]
  },
  {
    id: 'chek-yuke',
    name: 'Warkop Chek Yuke',
    latitude: 5.5601,
    longitude: 95.3255,
    address: 'Jl. Khairil Anwar, Peunayong, Banda Aceh',
    description: 'Salah satu warkop legendaris penyedia sanger terbaik di kawasan Peunayong. Rasanya konsisten sejak dulu kala dengan racikan susu kental manis yang presisi.',
    facilities: ['Traditional Brewing', 'Parking', 'Authentic Vibe'],
    sangerRating: 4.9,
    coverImage: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=800&auto=format&fit=crop&q=80',
    reviews: [
      {
        id: 'rev-chek-1',
        userName: 'Zaki Sanger',
        rating: 5,
        sangerRating: 5,
        photo: '',
        text: 'Ini sanger nomor satu di Banda Aceh bagi saya. Racikan turun-temurun, takarannya pas betul. Warkopnya sederhana tapi kualitas rasanya bintang lima.',
        timestamp: '2026-06-25T16:45:00.000Z',
        isVerified: true
      }
    ],
    menu: [
      { name: 'Sanger Sanger Hot (Peunayong Style)', price: 13000, description: 'Kopi sanger legendaris dari warkop Tionghoa-Aceh tertua di Peunayong, takaran pas.', tag: 'Legendaris' },
      { name: 'Kopi Saring Susu', price: 11000, description: 'Kopi robusta disaring dipadukan dengan krimer kental manis tradisional.', tag: 'Klasik' },
      { name: 'Roti Bakar Selai Kaya Margarin', price: 10000, description: 'Roti tawar bakar tebal dengan margarin asin gurih dan selai srikaya.', tag: 'Teman Kopi' }
    ]
  },
  {
    id: 'kupi-khop-dek-jal',
    name: 'Kupi Khop Dek Jal (Batoh)',
    latitude: 5.5398,
    longitude: 95.3340,
    address: 'Jl. Dr. Mr. Mohd Hasan, Batoh, Banda Aceh',
    description: 'Menyajikan kopi khop khas Meulaboh, Aceh Barat, di mana gelas kopi disajikan dalam posisi terbalik di atas piring kecil dan diminum menggunakan sedotan.',
    facilities: ['Unique Experience', 'WiFi', 'Outdoor Area', 'Parking'],
    sangerRating: 4.4,
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
    reviews: [
      {
        id: 'rev-khop-1',
        userName: 'Teuku Fadhil',
        rating: 4,
        sangerRating: 4,
        photo: '',
        text: 'Minum kopi terbalik pakai sedotan sensasinya beda. Kopi kasar dicampur susu manis gurih. Sangat direkomendasikan bagi yang baru berkunjung ke Aceh.',
        timestamp: '2026-06-27T03:20:00.000Z',
        isVerified: false
      }
    ],
    menu: [
      { name: 'Kupi Khop Dek Jal Susu (Ice)', price: 15000, description: 'Kopi susu Aceh Barat disajikan terbalik, ditiup perlahan dengan sedotan.', tag: 'Sangat Unik' },
      { name: 'Kupi Khop Hitam Tradisional', price: 11000, description: 'Kopi robusta hitam murni tanpa susu disajikan terbalik.', tag: 'Pahit Mantap' },
      { name: 'Sanger Sanger Khop', price: 14000, description: 'Sanger dengan penyajian terbalik khas Meulaboh.', tag: 'Favorit' },
      { name: 'Pisang Goreng Srikaya', price: 12000, description: 'Pisang goreng renyah disajikan dengan cocolan selai srikaya manis.', tag: 'Camilan' }
    ]
  },
  {
    id: 'cut-nun-ulee-kareng',
    name: 'Warkop Cut Nun',
    latitude: 5.5623,
    longitude: 95.3551,
    address: 'Jl. T. Iskandar, Lamteh, Ulee Kareng, Banda Aceh',
    description: 'Pesaing tangguh warkop tradisional lainnya di Ulee Kareng. Terkenal dengan bubuk kopinya yang khas dan proses penyaringan berulang-ulang yang menghasilkan buih tebal aromatik.',
    facilities: ['Traditional Brewing', 'WiFi', 'Parking', 'Indonesian Foods'],
    sangerRating: 4.6,
    coverImage: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80',
    reviews: [
      {
        id: 'rev-cutnun-1',
        userName: 'Munandar',
        rating: 5,
        sangerRating: 4,
        photo: '',
        text: 'Kopi saring hitamnya luar biasa wangi. Ditambah roti sele khas Aceh mereka pas sarapan pagi, benar-benar kombinasi juara.',
        timestamp: '2026-06-27T01:10:00.000Z',
        isVerified: true
      }
    ],
    menu: [
      { name: 'Kopi Hitam Saring Cut Nun (Aromatik)', price: 9000, description: 'Kopi robusta premium dengan penyaringan berkali-kali menghasilkan wangi tajam.', tag: 'Best Seller' },
      { name: 'Sanger Saring Hot', price: 12000, description: 'Perpaduan kopi saring pekat khas Cut Nun dengan susu kental manis.', tag: 'Terlaris' },
      { name: 'Kopi Telur Kocok (Kopi Kocok)', price: 18000, description: 'Kopi saring panas dicampur kocokan telur ayam kampung mentah penambah stamina.', tag: 'Energi' }
    ]
  }
];

export const db = {
  // Initialize the database in localStorage if empty
  init() {
    if (!localStorage.getItem(LOCAL_STORAGE_KEY)) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_WARKOPS));
    } else {
      // Migrate coverImage properties if not found
      try {
        const stored = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
        if (stored.length > 0 && !stored[0].coverImage) {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_WARKOPS));
        }
      } catch (e) {
        console.warn('Migration failed, resetting storage:', e);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_WARKOPS));
      }
    }
  },

  // Verify passcode
  verifyAdminPasscode(pin) {
    return pin === ADMIN_PASSCODE;
  },

  // Get all warkops
  getAllWarkops() {
    this.init();
    try {
      return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || INITIAL_WARKOPS;
    } catch (e) {
      console.error('Error reading warkop database', e);
      return INITIAL_WARKOPS;
    }
  },

  // Get single warkop by ID
  getWarkopById(id) {
    const warkops = this.getAllWarkops();
    return warkops.find(w => w.id === id) || null;
  },

  // Search/Filter warkops
  queryWarkops(searchQuery = '', activeFacilities = [], minSangerRating = 0) {
    let warkops = this.getAllWarkops();

    // Text search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      warkops = warkops.filter(w => 
        w.name.toLowerCase().includes(q) || 
        w.address.toLowerCase().includes(q) || 
        w.description.toLowerCase().includes(q)
      );
    }

    // Filter by facilities
    if (activeFacilities.length > 0) {
      warkops = warkops.filter(w => 
        activeFacilities.every(facility => 
          w.facilities.some(f => f.toLowerCase() === facility.toLowerCase())
        )
      );
    }

    // Filter by sanger rating
    if (minSangerRating > 0) {
      warkops = warkops.filter(w => w.sangerRating >= minSangerRating);
    }

    return warkops;
  },

  // Insert a new warkop (Admin Only)
  addWarkop(warkopData) {
    const warkops = this.getAllWarkops();
    
    const newId = warkopData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Math.floor(Math.random() * 1000);

    let defaultMenu = [
      { name: 'Sanger Saring Tradisional', price: 12000, description: 'Kopi saring khas Aceh dengan susu manis legit.', tag: 'Klasik' },
      { name: 'Kopi Hitam Saring', price: 9000, description: 'Ekstrak robusta saring murni harum.', tag: 'Khas Aceh' }
    ];

    if (warkopData.menuPackage === 'espresso') {
      defaultMenu = [
        { name: 'Sanger Espresso (Sanger Sanger)', price: 16000, description: 'Es kopi sanger modern dengan double-shot espresso.', tag: 'Favorit' },
        { name: 'Espresso Single Shot', price: 12000, description: 'Konsentrat kopi murni bercitarasa kuat.', tag: 'Strong' },
        { name: 'Cappuccino Crema', price: 18000, description: 'Espresso dicampur steamed milk tebal.', tag: 'Modern' }
      ];
    } else if (warkopData.menuPackage === 'khop') {
      defaultMenu = [
        { name: 'Kupi Khop Susu', price: 14000, description: 'Kopi saring susu disajikan terbalik khas pesisir barat.', tag: 'Unik' },
        { name: 'Kupi Khop Hitam', price: 11000, description: 'Kopi robusta hitam murni disajikan terbalik.', tag: 'Tradisional' }
      ];
    }

    const newWarkop = {
      id: newId,
      name: warkopData.name || 'Warkop Baru',
      latitude: parseFloat(warkopData.latitude),
      longitude: parseFloat(warkopData.longitude),
      address: warkopData.address || 'Banda Aceh',
      description: warkopData.description || 'Warung kopi khas Aceh.',
      facilities: warkopData.facilities || [],
      sangerRating: 0,
      coverImage: warkopData.coverImage || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
      reviews: [],
      menu: defaultMenu
    };

    warkops.push(newWarkop);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(warkops));
    return newWarkop;
  },

  // Update existing warkop (Admin Only)
  updateWarkop(warkopId, updatedFields) {
    const warkops = this.getAllWarkops();
    const idx = warkops.findIndex(w => w.id === warkopId);
    if (idx === -1) throw new Error(`Warkop with ID ${warkopId} not found.`);
    
    warkops[idx] = {
      ...warkops[idx],
      name: updatedFields.name || warkops[idx].name,
      address: updatedFields.address || warkops[idx].address,
      description: updatedFields.description || warkops[idx].description,
      facilities: updatedFields.facilities || warkops[idx].facilities,
    };
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(warkops));
    return warkops[idx];
  },

  // Delete warkop (Admin Only)
  deleteWarkop(warkopId) {
    let warkops = this.getAllWarkops();
    const initialLen = warkops.length;
    warkops = warkops.filter(w => w.id !== warkopId);
    if (warkops.length === initialLen) throw new Error(`Warkop with ID ${warkopId} not found.`);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(warkops));
    return true;
  },

  // Add review/diary entry to warkop
  addDiaryEntry(warkopId, reviewData) {
    const warkops = this.getAllWarkops();
    const warkopIndex = warkops.findIndex(w => w.id === warkopId);
    
    if (warkopIndex === -1) {
      throw new Error(`Warkop with ID ${warkopId} not found.`);
    }

    const warkop = warkops[warkopIndex];
    
    const newReview = {
      id: 'rev-' + Date.now(),
      userName: reviewData.userName || 'Anonim Kupi',
      rating: parseInt(reviewData.rating) || 5,
      sangerRating: parseInt(reviewData.sangerRating) || 5,
      photo: reviewData.photo || '',
      text: reviewData.text || '',
      timestamp: new Date().toISOString(),
      isVerified: !!reviewData.isVerified
    };

    warkop.reviews.unshift(newReview);

    // Recalculate average sanger rating
    const reviewsWithSanger = warkop.reviews.filter(r => r.sangerRating > 0);
    if (reviewsWithSanger.length > 0) {
      const sum = reviewsWithSanger.reduce((acc, r) => acc + r.sangerRating, 0);
      warkop.sangerRating = parseFloat((sum / reviewsWithSanger.length).toFixed(1));
    }

    warkops[warkopIndex] = warkop;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(warkops));
    return newReview;
  },

  // Calculate achievements/badges dynamically
  getUserBadges() {
    const warkops = this.getAllWarkops();
    let sangerHunter = false;
    let nightOwl = false;
    const visitedIds = new Set();

    warkops.forEach(w => {
      w.reviews.forEach(r => {
        visitedIds.add(w.id);

        if (r.sangerRating >= 5) {
          sangerHunter = true;
        }

        const is24h = w.facilities.some(f => f.toLowerCase().includes('24 hours'));
        if (is24h) {
          nightOwl = true;
        }
      });
    });

    const uniqueVisitedCount = visitedIds.size;
    const explorer = uniqueVisitedCount >= 3;

    return {
      sangerHunter: { unlocked: sangerHunter, name: 'Sanger Hunter ☕', desc: 'Check-in di warkop berskor Sanger 5.' },
      nightOwl: { unlocked: nightOwl, name: 'Kelelawar Malam 🦇', desc: 'Nongkrong di warkop yang buka 24 jam.' },
      explorer: { unlocked: explorer, name: 'Kupi Explorer 🗺️', desc: 'Mengunjungi & berbagi cerita di minimal 3 warkop berbeda.' }
    };
  },

  // Reset database to initial values
  reset() {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_WARKOPS));
    return INITIAL_WARKOPS;
  }
};
