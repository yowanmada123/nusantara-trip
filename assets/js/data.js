const DESTINATIONS=[
  {id:1,name:'Raja Ampat',loc:'Papua Barat',province:'Papua',badge:'TERPOPULER',rating:4.9,reviews:892,price:2800000,img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80',desc:'Surga bawah laut dengan lebih dari 1.500 spesies ikan dan 600 jenis karang.',duration:'5D4N',category:'bahari'},
  {id:2,name:'Bali Ubud',loc:'Bali',province:'Bali',badge:'BEST VALUE',rating:4.8,reviews:1240,price:1200000,img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',desc:'Pusat seni dan budaya Bali dengan sawah terasering yang memukau.',duration:'3D2N',category:'budaya'},
  {id:3,name:'Labuan Bajo',loc:'Flores, NTT',province:'NTT',badge:'HOT',rating:4.7,reviews:634,price:3200000,img:'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80',desc:'Pintu gerbang menuju Taman Nasional Komodo dan keindahan laut kristal.',duration:'4D3N',category:'bahari'},
  {id:4,name:'Bromo & Semeru',loc:'Jawa Timur',province:'Jawa Timur',badge:null,rating:4.6,reviews:782,price:950000,img:'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600&q=80',desc:'Lanskap vulkanik dramatis dengan matahari terbit yang menakjubkan.',duration:'2D1N',category:'petualangan'},
  {id:5,name:'Tana Toraja',loc:'Sulawesi Selatan',province:'Sulawesi',badge:'UNIK',rating:4.8,reviews:445,price:2100000,img:'https://images.unsplash.com/photo-1594938298603-c8148c4b4d3b?w=600&q=80',desc:'Wisata budaya unik dengan tradisi pemakaman dan rumah adat Tongkonan.',duration:'4D3N',category:'budaya'},
  {id:6,name:'Lombok & Gili',loc:'Nusa Tenggara Barat',province:'NTB',badge:'NEW',rating:4.7,reviews:520,price:1600000,img:'https://images.unsplash.com/photo-1518544866330-95a2ab4a7346?w=600&q=80',desc:'Pantai berpasir putih, snorkeling jernih, dan pemandangan Rinjani.',duration:'3D2N',category:'bahari'},
  {id:7,name:'Yogyakarta',loc:'DI Yogyakarta',province:'DIY',badge:null,rating:4.9,reviews:1890,price:750000,img:'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80',desc:'Kota budaya dengan Borobudur, Prambanan, dan Kraton Yogyakarta.',duration:'3D2N',category:'budaya'},
  {id:8,name:'Wakatobi',loc:'Sulawesi Tenggara',province:'Sulawesi',badge:'PREMIUM',rating:4.9,reviews:312,price:4500000,img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80',desc:'Satu dari segitiga terumbu karang dunia dengan biodiversitas laut tertinggi.',duration:'5D4N',category:'bahari'},
];
const PACKAGES=[
  {id:1,name:'Paket Komodo & Bajo Explorer',dest:'Labuan Bajo',type:'PREMIUM',days:5,nights:4,price:4800000,img:'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=600&q=80',features:['Hotel Bintang 4','Boat trip Komodo','Snorkeling 3 spot','Pemandu wisata','Makan 3x'],rating:4.9,quota:12,avail:4},
  {id:2,name:'Bali Cultural & Spiritual Tour',dest:'Bali',type:'POPULER',days:4,nights:3,price:2200000,img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',features:['Villa private','Kelas Memasak','Kunjungi 5 Pura','Spa tradisional','Transfer bandara'],rating:4.8,quota:20,avail:8},
  {id:3,name:'Raja Ampat Diving Paradise',dest:'Raja Ampat',type:'EKSKLUSIF',days:6,nights:5,price:7500000,img:'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=600&q=80',features:['Liveaboard kapal','12x diving','Fotografer bawah laut','Diving briefing','Semua peralatan'],rating:5.0,quota:8,avail:2},
  {id:4,name:'Bromo Sunrise Adventure',dest:'Jawa Timur',type:'BUDGET',days:2,nights:1,price:850000,img:'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600&q=80',features:['Penginapan local','Jeep Bromo','Sunrise trekking','Sarapan','Guide lokal'],rating:4.6,quota:30,avail:15},
  {id:5,name:'Toraja Culture & Heritage',dest:'Sulawesi Selatan',type:'POPULER',days:4,nights:3,price:2800000,img:'https://images.unsplash.com/photo-1594938298603-c8148c4b4d3b?w=600&q=80',features:['Hotel butik','Upacara adat','Kunjungi 3 liang','Foto & video','Pemandu budaya'],rating:4.8,quota:16,avail:7},
  {id:6,name:'Lombok & Gili Island Hopping',dest:'Lombok-NTB',type:'BEST VALUE',days:4,nights:3,price:1900000,img:'https://images.unsplash.com/photo-1518544866330-95a2ab4a7346?w=600&q=80',features:['2 hotel','Fast boat Gili','Snorkeling set','Sewa sepeda','Makan seafood'],rating:4.7,quota:24,avail:11},
];
function fmtPrice(n){return'Rp '+n.toLocaleString('id-ID');}
function renderStars(r){return'★'.repeat(Math.floor(r))+'☆'.repeat(5-Math.floor(r));}
function showToast(msg,type='success'){
  const c=document.getElementById('toastC');if(!c)return;
  const t=document.createElement('div');t.className='toast';t.textContent=msg;
  c.appendChild(t);setTimeout(()=>t.remove(),3000);
}
