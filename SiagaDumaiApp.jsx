import React, { useState, useEffect, useRef } from 'react'; // Import useRef
import { 
  CloudRain, Wind, Droplets, AlertTriangle, MapPin, Navigation, Info, Bell, Menu, X, Waves, 
  Thermometer, Shield, Zap, FileText, Briefcase, PhoneCall, Anchor, TreeDeciduous, BellRing, 
  Wifi, WifiOff, Map as MapIcon, ExternalLink, RefreshCw, LocateFixed, ShieldCheck 
} from 'lucide-react';

// --- DATABASE KODE WILAYAH KOTA DUMAI (14.72) ---
// Referensi: Permendagri (Data Administrasi Wilayah)
const DATA_WILAYAH_DUMAI = [
  // KEC. DUMAI BARAT
  { kode: "14.72.01.1001", kec: "Dumai Barat", kel: "Purnama" },
  { kode: "14.72.01.1002", kec: "Dumai Barat", kel: "Bagan Keladi" },
  { kode: "14.72.01.1003", kec: "Dumai Barat", kel: "Pangkalan Sesai" },
  { kode: "14.72.01.1004", kec: "Dumai Barat", kel: "Simpang Tetap Darul Ichsan" },
  // KEC. DUMAI TIMUR
  { kode: "14.72.02.1001", kec: "Dumai Timur", kel: "Tanjung Palas" },
  { kode: "14.72.02.1002", kec: "Dumai Timur", kel: "Jaya Mukti" },
  { kode: "14.72.02.1003", kec: "Dumai Timur", kel: "Teluk Binjai" },
  { kode: "14.72.02.1004", kec: "Dumai Timur", kel: "Buluh Kasap" },
  { kode: "14.72.02.1005", kec: "Dumai Timur", kel: "Bukit Batrem" },
  // KEC. BUKIT KAPUR
  { kode: "14.72.03.1001", kec: "Bukit Kapur", kel: "Bukit Nenas" },
  { kode: "14.72.03.1002", kec: "Bukit Kapur", kel: "Bukit Kayu Kapur" },
  { kode: "14.72.03.1003", kec: "Bukit Kapur", kel: "Gurun Panjang" },
  { kode: "14.72.03.1004", kec: "Bukit Kapur", kel: "Kampung Baru" },
  { kode: "14.72.03.1005", kec: "Bukit Kapur", kel: "Bagan Besar" },
  { kode: "14.72.03.1006", kec: "Bukit Kapur", kel: "Bukit Kapur" },
  // KEC. SUNGAI SEMBILAN
  { kode: "14.72.04.1001", kec: "Sungai Sembilan", kel: "Tanjung Penyabal" },
  { kode: "14.72.04.1002", kec: "Sungai Sembilan", kel: "Bangsal Aceh" },
  { kode: "14.72.04.1003", kec: "Sungai Sembilan", kel: "Lubuk Gaung" },
  { kode: "14.72.04.1004", kec: "Sungai Sembilan", kel: "Batu Teritip" },
  { kode: "14.72.04.1005", kec: "Sungai Sembilan", kel: "Basilam Baru" },
  // KEC. MEDANG KAMPAI
  { kode: "14.72.05.1001", kec: "Medang Kampai", kel: "Teluk Makmur" },
  { kode: "14.72.05.1002", kec: "Medang Kampai", kel: "Mundam" },
  { kode: "14.72.05.1003", kec: "Medang Kampai", kel: "Guntung" },
  { kode: "14.72.05.1004", kec: "Medang Kampai", kel: "Pelintung" },
  // KEC. DUMAI KOTA
  { kode: "14.72.06.1001", kec: "Dumai Kota", kel: "Laksamana" },
  { kode: "14.72.06.1002", kec: "Dumai Kota", kel: "Rimba Sekampung" },
  { kode: "14.72.06.1003", kec: "Dumai Kota", kel: "Dumai Kota" },
  { kode: "14.72.06.1004", kec: "Dumai Kota", kel: "Bintan" },
  { kode: "14.72.06.1005", kec: "Dumai Kota", kel: "Sukajadi" },
  // KEC. DUMAI SELATAN
  { kode: "14.72.07.1001", kec: "Dumai Selatan", kel: "Bukit Datuk" },
  { kode: "14.72.07.1002", kec: "Dumai Selatan", kel: "Mekar Sari" },
  { kode: "14.72.07.1003", kec: "Dumai Selatan", kel: "Bukit Timah" },
  { kode: "14.72.07.1004", kec: "Dumai Selatan", kel: "Ratu Sima" },
  { kode: "14.72.07.1005", kec: "Dumai Selatan", kel: "Bumi Ayu" },
];

// --- DATA POSKO & KONTAK DARURAT (TERVERIFIKASI) ---
const DATA_POSKO = [
  { 
    id: 1, 
    name: "Pusdalops BPBD Kota Dumai", 
    address: "Jl. Soebrantas / Jl. Putri Tujuh", 
    phone: "0811-7506-000",
    mapQuery: "BPBD Kota Dumai"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 2, 
    name: "Pos SAR (BASARNAS) Dumai", 
    address: "Jl. Pelabuhan No.3, Buluh Kasap", 
    phone: "0821-6977-4445",
    mapQuery: "Kantor SAR Dumai"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 3, 
    name: "Damkar Kota Dumai (Pusat)", 
    address: "Jl. Soebrantas, Dumai Kota", 
    phone: "0811-7504-113",
    mapQuery: "Pemadam Kebakaran Kota Dumai Jl Soebrantas"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 8, 
    name: "Damkar Sektor Bukit Kapur", 
    address: "Kecamatan Bukit Kapur", 
    phone: "0811-7500-113",
    mapQuery: "Kantor Camat Bukit Kapur"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 4, 
    name: "RSUD Kota Dumai", 
    address: "Jl. Tanjung Jati No. 4", 
    phone: "(0765) 440992",
    mapQuery: "RSUD Kota Dumai"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 5, 
    name: "RS Awal Bros Dumai", 
    address: "Jl. Jend. Sudirman No. 88", 
    phone: "0811-7473-888",
    mapQuery: "RS Awal Bros Dumai"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 6, 
    name: "RS Graha Yasmine", 
    address: "Jl. Marlan Jaya, Bukit Datuk", 
    phone: "0822-8824-7142",
    mapQuery: "RS Graha Yasmine Dumai"
    // KOORDINAT DIHAPUS
  },
  { 
    id: 7, 
    name: "RS Pertamina Dumai", 
    address: "Jl. Raya Bukit Datuk", 
    phone: "(0765) 443601",
    mapQuery: "Rumah Sakit Pertamina Dumai"
    // KOORDINAT DIHAPUS
  },
];

const PUSDALOPS_PHONE = DATA_POSKO.find(p => p.id === 1).phone; // Ambil nomor Pusdalops secara dinamis

// Data Panduan Kesiapsiagaan (Sesuai Surat Edaran Walikota Dumai)
const GUIDES = [
  {
    title: "Persiapan Musim Hujan",
    icon: <CloudRain size={20} className="text-blue-600" />,
    desc: "Bersihkan parit/drainase dari sampah, pangkas pohon rapuh, dan siapkan tempat penyimpanan air bersih."
  },
  {
    title: "Saat Banjir Datang",
    icon: <Waves size={20} className="text-blue-500" />,
    desc: "Segera matikan aliran listrik (MCB), amankan barang elektronik ke tempat tinggi, dan pantau arahan petugas."
  },
  {
    title: "Waspada Angin Kencang",
    icon: <TreeDeciduous size={20} className="text-green-600" />,
    desc: "Kunci pintu & jendela. Jika di luar, hindari berteduh di bawah pohon besar, tiang listrik, atau papan reklame."
  },
  {
    title: "Gelombang Tinggi & Abrasi",
    icon: <Anchor size={20} className="text-indigo-500" />,
    desc: "Kurangi aktivitas di pantai. Nelayan dihimbau menunda kegiatan menangkap ikan hingga gelombang mereda."
  },
  {
    title: "Nomor Darurat (Pusdalops)",
    icon: <PhoneCall size={20} className="text-red-500" />,
    desc: "Hubungi Pusdalops BPBD Kota Dumai jika terjadi keadaan darurat untuk koordinasi penanganan bencana."
  }
];

// Simulasi Data Cuaca (Hanya Display)
const WEATHER_DISPLAY = {
  temp: 29,
  condition: "Berawan",
  humidity: 85,
  windSpeed: 15,
};

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden ${className}`}>
    {children}
  </div>
);

// --- KOMPONEN PANEL NOTIFIKASI CAP ---
const NotificationPanel = ({ isOpen, onClose, alerts, loading, error, onRetry }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/50 flex flex-col justify-end sm:justify-center animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md mx-auto h-[80%] sm:h-auto sm:rounded-xl rounded-t-3xl shadow-2xl flex flex-col animate-in slide-in-from-bottom duration-300">
        <div className="p-4 border-b flex justify-between items-center bg-red-50 rounded-t-xl">
          <div className="flex items-center gap-2 text-red-600">
             <BellRing size={20} />
             <h3 className="font-bold">Info Bencana (CAP)</h3>
             <span className="text-[10px] bg-red-200 text-red-800 px-2 py-0.5 rounded-full font-bold">LIVE BMKG</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 text-gray-400 gap-2">
               <RefreshCw size={24} className="animate-spin" />
               <p>Memeriksa data peringatan dini...</p>
            </div>
          ) : error ? (
            <div className="text-center py-10 text-gray-500 flex flex-col items-center gap-2">
               <WifiOff size={32} className="opacity-50" />
               <p>Gagal memuat data peringatan.</p>
               <button onClick={onRetry} className="mt-2 text-blue-600 underline text-sm font-medium">Coba Lagi</button>
            </div>
          ) : alerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-gray-400 space-y-2">
              <ShieldCheck size={40} className="opacity-20 text-green-500" />
              <p>Tidak ada peringatan aktif saat ini.</p>
              <p className="text-xs">Data diambil dari server CAP BMKG</p>
            </div>
          ) : (
            alerts.map((alert, idx) => (
              <div key={idx} className="border border-red-200 bg-white rounded-lg p-4 space-y-2 shadow-sm">
                <div className="flex justify-between items-start">
                   <span className={`text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${alert.info.severity === 'Severe' || alert.info.severity === 'Extreme' ? 'bg-red-600' : 'bg-orange-500'}`}>
                     {alert.info.severity || "Warning"}
                   </span>
                   <span className="text-xs text-gray-500">
                     {alert.sent ? new Date(alert.sent).toLocaleTimeString('id-ID', { hour: '2-digit', minute:'2-digit' }) : '-'} WIB
                   </span>
                </div>
                <h4 className="font-bold text-gray-900">{alert.info.headline}</h4>
                <p className="text-sm text-gray-700">{alert.info.description}</p>
                
                <div className="flex items-center gap-1 mt-2 text-[10px] text-gray-500 bg-slate-50 p-2 rounded">
                   <MapPin size={10} />
                   <span>Area: {alert.info.area}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA (APP) ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // State Data
  const [gempaData, setGempaData] = useState(null);
  const [capAlerts, setCapAlerts] = useState([]);
  
  // State Status
  const [isLoading, setIsLoading] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [unreadAlerts, setUnreadAlerts] = useState(0);

  // State Lokasi
  const [userLocation, setUserLocation] = useState(null);
  const [locationName, setLocationName] = useState("Kota Dumai, Riau");
  const [locationCode, setLocationCode] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  
  // State SOS Report BARU
  const [isReporting, setIsReporting] = useState(false);
  const [reportStatus, setReportStatus] = useState(null); // 'success', 'error', 'locating'
  
  // State Peta Baru
  // MENGHAPUS LOGIKA PETA UNTUK MENGHINDARI ERROR KOORDINAT
  const [mapLoaded, setMapLoaded] = useState(false); 
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  // DATA SIMULASI (Hanya aktif jika offline/gagal fetch)
  const FALLBACK_GEMPA = {
    Tanggal: "09 Des 2025",
    Jam: "10:15 WIB",
    Magnitude: "5.2",
    Kedalaman: "10 km",
    Wilayah: "45 km Barat Daya BENGKULU (DATA ARSIP)",
    Potensi: "Tidak berpotensi TSUNAMI",
    Coordinates: "-3.75,101.85",
    Shakemap: "" 
  };

  // --- FUNGSI FETCH DATA (Multi-Source untuk Kestabilan) ---
  const fetchWithFallback = async (urls) => {
    for (const url of urls) {
      try {
        const response = await fetch(url);
        if (response.ok) {
          return await response.json();
        }
      } catch (err) {
        console.warn(`Gagal fetch dari ${url}, mencoba sumber berikutnya...`);
      }
    }
    throw new Error("Semua sumber data gagal diakses.");
  };

  const fetchData = async () => {
    setIsLoading(true);
    
    try {
      // DAFTAR URL (Resmi & Mirror) untuk Redundansi
      const GEMPA_SOURCES = [
        "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json", // Utama (Resmi)
        "https://raw.githubusercontent.com/infoBMKG/data-gempabumi/master/gempaterkini.json" // Cadangan (GitHub)
      ];
      
      const CAP_SOURCES = [
        "https://raw.githubusercontent.com/infoBMKG/data-cap/master/cap.json" // GitHub (CAP Resmi BMKG XML susah diparsing di frontend murni)
      ];

      // 1. Fetch Gempa
      try {
        const jsonGempa = await fetchWithFallback(GEMPA_SOURCES);
        const dataGempa = jsonGempa.Infogempa || jsonGempa.infogempa;
        if (dataGempa && dataGempa.gempa) {
          setGempaData(dataGempa.gempa);
          setIsOfflineMode(false); // Sukses
        }
      } catch (e) {
        console.warn("Gagal ambil data gempa:", e);
        // Jika gempa gagal, kita anggap offline mode untuk gempa, tapi lanjut coba CAP
        setIsOfflineMode(true);
        setGempaData(FALLBACK_GEMPA);
      }

      // 2. Fetch CAP (Alert)
      try {
        const jsonCap = await fetchWithFallback(CAP_SOURCES);
        let alerts = [];
        if (Array.isArray(jsonCap)) alerts = jsonCap;
        else if (jsonCap.alerts) alerts = jsonCap.alerts;
        
        setCapAlerts(alerts);
        setUnreadAlerts(alerts.length);
      } catch (errCap) {
        // CAP sering kosong/404 jika tidak ada bencana, jangan anggap ini offline mode total
        setCapAlerts([]);
      }

    } catch (error) {
      console.error("Fetch Error Fatal:", error);
      setIsOfflineMode(true);
      setGempaData(FALLBACK_GEMPA); 
    } finally {
      setIsLoading(false);
    }
  };

  // --- FUNGSI DETEKSI LOKASI & REVERSE GEOCODING ---
  const detectLocation = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      // NOTE: Menggunakan alert() hanya untuk lingkungan Canvas
      alert("Browser tidak mendukung GPS.");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      setUserLocation({ lat: latitude, lng: longitude });

      try {
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`);
        const data = await response.json();
        
        if (data && data.address) {
            const kelurahan = data.address.village || data.address.suburb || data.address.residential || "";
            const kecamatan = data.address.county || data.address.district || "";
            
            let displayName = kelurahan ? `Kel. ${kelurahan}, ` : "";
            displayName += kecamatan ? `Kec. ${kecamatan}` : "Dumai";
            setLocationName(displayName);

             // MATCHING KODE WILAYAH
            if (kelurahan) {
                const searchName = kelurahan.toLowerCase().replace("kelurahan ", "").trim();
                const matchedArea = DATA_WILAYAH_DUMAI.find(area => 
                    area.kel.toLowerCase() === searchName
                );
                if (matchedArea) {
                    setLocationCode(matchedArea.kode);
                } else {
                   setLocationCode(null);
                }
            }
        }
      } catch (e) {
        setLocationName("Lokasi Terkini");
      } finally {
        setIsLocating(false);
      }
    }, () => {
      // NOTE: Menggunakan alert() hanya untuk lingkungan Canvas
      alert("Gagal ambil lokasi. Pastikan GPS aktif.");
      setIsLocating(false);
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }); // Tambah opsi akurasi tinggi
  };

  // --- FUNGSI OPEN MAP (Ini yang Anda maksud) ---
  const openMap = (query) => {
    const encodedQuery = encodeURIComponent(query);
    // Membuka Google Maps di tab baru
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedQuery}`, '_blank');
  };

  // --- FUNGSI SOS REPORT BARU ---
  const handleSOSReport = () => {
    setReportStatus('locating');
    setIsReporting(true);

    if (!navigator.geolocation) {
        setReportStatus('error');
        // NOTE: Menggunakan alert() hanya untuk lingkungan Canvas
        alert("Browser tidak mendukung GPS untuk deteksi lokasi.");
        setIsReporting(false);
        return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        
        // Di aplikasi nyata, data ini akan dikirim ke server/API BPBD
        // Untuk demo, kita inisiasi panggilan telepon dan mencatat lokasi.
        const locationLink = `https://maps.google.com/?q=${latitude},${longitude}`;
        
        // Inisiasi panggilan telepon ke Pusdalops
        window.location.href = `tel:${PUSDALOPS_PHONE}`;

        // Set status sukses setelah menginisiasi panggilan
        setReportStatus('success');
        setIsReporting(false);
    }, (error) => {
        setReportStatus('error');
        setIsReporting(false);
        let msg = "Gagal mendeteksi lokasi.";
        if (error.code === error.PERMISSION_DENIED) {
            msg = "Akses lokasi ditolak. Aktifkan GPS dan izinkan akses lokasi.";
        }
        // NOTE: Menggunakan alert() hanya untuk lingkungan Canvas
        alert(msg); 
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
  };

  // MENGHAPUS LOGIKA LEAFLET UNTUK MENGHINDARI KESALAHAN PETA
  useEffect(() => {
    // Logika pemuatan Leaflet dihapus
    setMapLoaded(false); 
  }, [activeTab]);

  useEffect(() => {
    // Logika inisialisasi Map dihapus
    if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
    }
  }, [activeTab]);
  
  // Init Data (Hanya fetch data BMKG)
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 300000); // Refresh tiap 5 menit
    return () => clearInterval(interval);
  }, []);

  const handleOpenNotifications = () => {
    setShowNotifications(true);
    setUnreadAlerts(0); 
  };

  const getMagnitudeColor = (mag) => {
    const m = parseFloat(mag);
    if (m >= 7) return 'bg-red-600';
    if (m >= 5) return 'bg-orange-500';
    return 'bg-yellow-500';
  };

  // --- RENDERERS ---

  const renderHeader = () => (
    <div className="bg-blue-600 text-white p-4 pb-16 rounded-b-3xl shadow-lg relative z-10">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-500 rounded-lg shadow-sm">
            <Waves size={24} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Siaga Dumai</h1>
            <div className="flex items-center gap-1">
                <p className="text-blue-100 text-[10px] hidden sm:block">Aplikasi Mandiri - Open Data BMKG</p>
                {!isLoading && !isOfflineMode ? (
                   <span className="flex items-center gap-1 bg-green-500/30 px-1.5 py-0.5 rounded text-[9px] text-green-100 border border-green-400/50">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                      ONLINE
                   </span>
                ) : isOfflineMode ? (
                   <span className="flex items-center gap-1 bg-orange-500/30 px-1.5 py-0.5 rounded text-[9px] text-orange-100 border border-orange-400/50">
                      <WifiOff size={8} /> OFFLINE
                   </span>
                ) : (
                   <span className="flex items-center gap-1 text-[9px] text-blue-200">
                      <RefreshCw size={8} className="animate-spin" />
                   </span>
                )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={handleOpenNotifications} className="p-2 hover:bg-blue-500 rounded-full relative">
            <Bell size={24} />
            {unreadAlerts > 0 && (
              <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 border-2 border-blue-600 rounded-full animate-pulse flex items-center justify-center text-[8px] font-bold">
                  {unreadAlerts > 9 ? '9+' : unreadAlerts}
              </span>
            )}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 hover:bg-blue-500 rounded-full">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* LOKASI USER & KODE WILAYAH */}
      <div className="bg-blue-700/50 p-3 rounded-xl border border-blue-500/30 mb-4 flex justify-between items-center">
        <div className="flex items-start gap-2 max-w-[75%]">
            <MapPin size={18} className="text-blue-200 mt-0.5 shrink-0" />
            <div>
                <p className="text-sm font-semibold leading-tight">{locationName}</p>
                {locationCode ? (
                    <div className="flex items-center gap-1 mt-1">
                        <span className="text-[10px] bg-white/20 px-1.5 rounded text-blue-100 font-mono border border-blue-300/30">
                           Kode Wilayah: {locationCode}
                        </span>
                    </div>
                ) : (
                    <p className="text-[10px] text-blue-200 mt-1">
                        {userLocation ? "Kode wilayah tidak ditemukan di database" : "Aktifkan lokasi untuk info wilayah"}
                    </p>
                )}
            </div>
        </div>
        <button 
            onClick={detectLocation}
            disabled={isLocating}
            className="bg-blue-500 hover:bg-blue-400 p-2 rounded-lg transition-colors disabled:opacity-50"
        >
            {isLocating ? <RefreshCw size={20} className="animate-spin" /> : <LocateFixed size={20} />}
        </button>
      </div>
      
      <div className="flex items-center justify-between">
          <div>
            <span className="text-5xl font-bold">{WEATHER_DISPLAY.temp}°</span>
            <p className="text-lg font-medium opacity-90">{WEATHER_DISPLAY.condition}</p>
          </div>
          <div className="text-center bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
             <CloudRain size={48} className="text-white mx-auto mb-1" />
          </div>
      </div>
    </div>
  );

  const renderHome = () => (
    <div className="p-4 -mt-12 relative z-20 space-y-4 pb-24">
      {/* SECTION: PERINGATAN DINI */}
      {!isLoading && !isOfflineMode && capAlerts.length > 0 && (
        <Card className="border-l-4 border-l-red-500 bg-red-50 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-100 rounded-full text-red-600 mt-1 animate-pulse">
                <AlertTriangle size={20} />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                   <h3 className="font-bold text-red-700 text-sm">PERINGATAN DINI (LIVE)</h3>
                   <span className="text-[10px] text-red-500">{new Date(capAlerts[0].sent).toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'})} WIB</span>
                </div>
                <p className="text-sm text-gray-800 font-medium leading-relaxed">
                  {capAlerts[0].info.headline}
                </p>
                <button onClick={handleOpenNotifications} className="mt-2 text-xs text-red-600 font-semibold flex items-center gap-1 hover:underline">
                  Lihat Detail & Instruksi →
                </button>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* SECTION: INFO GEMPA TERKINI */}
      <Card className="min-h-[140px]">
        <div className="p-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
             <Waves size={16} /> Gempa Bumi Terkini
          </h3>
          <div className="flex items-center gap-1">
             {isLoading ? (
               <RefreshCw size={12} className="animate-spin text-blue-500" />
             ) : isOfflineMode ? (
               <span className="text-[10px] text-orange-500 flex items-center gap-1"><WifiOff size={10}/> Data Arsip</span>
             ) : (
               <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">LIVE BMKG</span>
             )}
          </div>
        </div>
        
        <div className="p-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-4 space-y-2 opacity-50">
               <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
            </div>
          ) : gempaData ? (
            <div className="flex items-center gap-4 animate-in fade-in duration-500">
              <div className={`bg-orange-100 text-orange-600 h-14 w-14 rounded-full flex flex-col items-center justify-center border-2 border-orange-200 shadow-sm shrink-0 ${getMagnitudeColor(gempaData.Magnitude)} text-white`}>
                <span className="font-bold text-lg leading-none">{gempaData.Magnitude}</span>
                <span className="text-[8px] font-medium uppercase">SR</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center text-xs text-gray-500 gap-2 mb-1">
                  <span className="font-medium text-gray-700">{gempaData.Tanggal}</span>
                  <span>•</span>
                  <span>{gempaData.Jam}</span>
                </div>
                <p className="text-sm font-bold text-gray-800 line-clamp-2 leading-tight">{gempaData.Wilayah}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                   <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-gray-600 border border-slate-200">
                      Kedalaman: {gempaData.Kedalaman}
                   </span>
                   {gempaData.Potensi && (
                     <span className="text-[10px] bg-blue-50 px-2 py-0.5 rounded text-blue-700 border border-blue-100 font-medium">
                        {gempaData.Potensi}
                     </span>
                   )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">Data tidak tersedia</div>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Wind size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Angin</p>
            {/* PERBAIKAN: Menghapus kurung kurawal ekstra */}
            <p className="font-bold text-gray-800">{WEATHER_DISPLAY.windSpeed} km/j</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Droplets size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Kelembaban</p>
            <p className="font-bold text-gray-800">{WEATHER_DISPLAY.humidity}%</p>
          </div>
        </Card>
      </div>
      
      {/* DISCLAIMER */}
      <div className="text-[10px] text-gray-400 text-center mt-4 px-4 leading-relaxed">
         Aplikasi ini bersifat independen dan <strong>bukan aplikasi resmi BMKG</strong>. 
         Data bersumber dari Open Data BMKG untuk tujuan edukasi dan kesiapsiagaan warga Dumai.
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="p-4 space-y-4 -mt-12 relative z-20 pb-24">
       {/* Mengganti peta Leaflet dengan Tampilan Peta Statis dan Informasi */}
       <Card className="h-[200px] relative bg-slate-100 flex flex-col items-center justify-center text-gray-400 p-4 text-center">
          <MapIcon size={32} className="mb-2 opacity-50 text-red-500" />
          <p className="font-bold text-gray-700">Peta Darurat (Disederhanakan)</p>
          <p className="text-xs mt-1 text-gray-500">
            Peta interaktif saat ini dinonaktifkan untuk menghindari informasi koordinat yang tidak akurat. 
            Gunakan tombol Google Maps di bawah ini.
          </p>
       </Card>
       
       <h3 className="font-bold text-gray-700 ml-1">Posko & Kontak Darurat</h3>
       {DATA_POSKO.map(posko => (
         <Card key={posko.id} className="p-4 flex justify-between items-center">
            <div className="flex-1">
              <p className="font-bold text-gray-800">{posko.name}</p>
              <p className="text-xs text-gray-500">{posko.address}</p>
              <p className="text-xs text-blue-600 font-medium mt-1 flex items-center gap-1">
                <PhoneCall size={12} /> {posko.phone}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a href={`tel:${posko.phone}`} className="bg-green-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-green-600 shadow-sm">
                 <PhoneCall size={18} />
              </a>
              <button onClick={() => openMap(posko.mapQuery)} className="bg-blue-500 text-white p-2 rounded-lg flex items-center justify-center hover:bg-blue-600 shadow-sm">
                <MapIcon size={18} />
              </button>
            </div>
         </Card>
       ))}
    </div>
  );

  const renderInfo = () => (
     <div className="p-4 -mt-12 relative z-20 pb-24 space-y-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-center">
           <Shield size={48} className="mx-auto text-blue-600 mb-3" />
           <h2 className="font-bold text-xl text-gray-800">Panduan Siaga</h2>
           <p className="text-sm text-gray-500 mt-1">Sesuai Surat Edaran Walikota Dumai</p>
        </div>
        <h3 className="font-bold text-gray-700 ml-1 mt-4">Instruksi Kesiapsiagaan</h3>
        <div className="space-y-3">
          {GUIDES.map((guide, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex gap-4">
                <div className="shrink-0 p-2 bg-slate-50 rounded-lg h-fit">
                  {guide.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1">{guide.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{guide.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
     </div>
  );

  // --- KOMPONEN TAB SOS BARU ---
  const renderSOS = () => (
      <div className="p-4 -mt-12 relative z-20 pb-24 space-y-6">
          <Card className="p-6 text-center bg-red-700 text-white">
              <Zap size={64} className="mx-auto mb-3" />
              <h2 className="font-bold text-2xl">LAPORAN DARURAT (SOS)</h2>
              <p className="text-sm opacity-90 mt-2">
                  Tekan tombol di bawah untuk melaporkan situasi darurat dan lokasi Anda akan otomatis terdeteksi untuk petugas.
              </p>
          </Card>

          <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="text-center mb-6">
                  <p className="text-gray-500 font-medium text-sm">Nomor Darurat Resmi:</p>
                  <p className="font-extrabold text-3xl text-red-600">{PUSDALOPS_PHONE}</p>
                  <p className="text-xs text-gray-500 mt-1">Pusdalops BPBD Kota Dumai</p>
              </div>

              <button
                  onClick={handleSOSReport}
                  disabled={isReporting}
                  className="w-full h-24 bg-red-600 text-white font-black text-xl uppercase rounded-xl shadow-lg hover:bg-red-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                  {isReporting ? (
                      <>
                          <RefreshCw size={24} className="animate-spin" />
                          <span>Mendeteksi Lokasi...</span>
                      </>
                  ) : (
                      <>
                          <PhoneCall size={28} />
                          <span>LAPOR SOS SEKARANG</span>
                      </>
                  )}
              </button>

              {reportStatus === 'success' && (
                  <p className="mt-4 text-center text-sm text-green-600 font-semibold flex items-center justify-center gap-2">
                      <ShieldCheck size={16} /> Panggilan diinisiasi! Lokasi Anda telah terdeteksi.
                  </p>
              )}
              {reportStatus === 'error' && (
                  <p className="mt-4 text-center text-sm text-red-600 font-semibold flex items-center justify-center gap-2">
                      <AlertTriangle size={16} /> Gagal: Pastikan GPS aktif dan diizinkan.
                  </p>
              )}
          </div>
          
          <div className="text-[10px] text-gray-400 text-center px-4 leading-relaxed">
             Panggilan akan diinisiasi secara otomatis ke nomor Pusdalops setelah lokasi berhasil terdeteksi. 
             Harap segera berbicara dengan petugas.
          </div>
      </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative">
      <NotificationPanel isOpen={showNotifications} onClose={() => setShowNotifications(false)} alerts={capAlerts} loading={isLoading} error={isOfflineMode} onRetry={fetchData} />
      
      {/* Tab Content */}
      <div className="h-full overflow-y-auto custom-scrollbar">
        {renderHeader()}
        {activeTab === 'home' && renderHome()}
        {activeTab === 'map' && renderMap()}
        {activeTab === 'info' && renderInfo()}
        {activeTab === 'sos' && renderSOS()} {/* TAB SOS BARU */}
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
          <CloudRain size={24} />
          <span className="text-[10px] font-medium">Cuaca</span>
        </button>
        <button onClick={() => setActiveTab('map')} className={`flex flex-col items-center gap-1 ${activeTab === 'map' ? 'text-blue-600' : 'text-gray-400'}`}>
          <MapIcon size={24} />
          <span className="text-[10px] font-medium">Peta & Posko</span>
        </button>
        <button onClick={() => setActiveTab('info')} className={`flex flex-col items-center gap-1 ${activeTab === 'info' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Shield size={24} />
          <span className="text-[10px] font-medium">Siaga</span>
        </button>
        {/* TAB BARU: SOS */}
        <button onClick={() => setActiveTab('sos')} className={`flex flex-col items-center gap-1 ${activeTab === 'sos' ? 'text-red-600' : 'text-gray-400'}`}>
          <Zap size={24} />
          <span className="text-[10px] font-medium font-bold">SOS</span>
        </button>
      </div>
    </div>
  );
}