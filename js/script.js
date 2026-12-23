// --- 1. DATA BUKU (DATABASE SIMULASI) ---
const libraryData = [
    {
        id: 1,
        title: "Senja di Pelabuhan",
        author: "Chairil A.",
        type: "Cerpen",
        coverColor: "bg-blue-900",
        coverIcon: "fa-anchor",
        desc: "Kisah penantian di dermaga tua.",
        pages: [
            { type: 'cover', title: 'Senja di Pelabuhan', author: 'Chairil A.' },
            { type: 'text', content: '<h3>Bab 1</h3><p>Angin sore itu bertiup kencang. Di sudut dermaga, lelaki tua itu masih duduk diam menatap cakrawala.</p><p>"Dia akan kembali," bisiknya pelan.</p>' },
            { type: 'text', content: '<p>Kapal-kapal nelayan mulai menyalakan lampu. Suasana pelabuhan berubah menjadi lukisan hidup yang sendu.</p><p>Ia merogoh saku, mengeluarkan arloji mati.</p>' },
            { type: 'text', content: '<h3>Bab 2</h3><p>Kenangan membawanya ke masa lalu. Saat pelabuhan ini masih ramai pedagang rempah, dan saat gadis berselendang merah itu melambaikan tangan.</p>' },
            { type: 'end', content: 'Tamat.' }
        ]
    },
    {
        id: 2,
        title: "Detektif Kucing",
        author: "Rina S.",
        type: "Komik",
        coverColor: "bg-orange-700",
        coverIcon: "fa-cat",
        desc: "Misteri hilangnya ikan goreng Pak Budi.",
        pages: [
            { type: 'cover', title: 'Detektif Kucing', author: 'Rina S.' },
            { type: 'comic', panels: [
                { color: '#fef3c7', text: 'Siang hari yang tenang...' },
                { color: '#fee2e2', text: '"MEONG! Ikan gorengku mana?!"' }
            ]},
            { type: 'comic', panels: [
                { color: '#e0f2fe', text: 'Oyen menemukan jejak kaki basah.' },
                { color: '#dcfce7', text: 'Jejak itu mengarah ke rumah Pak RT.' }
            ]},
            { type: 'end', content: 'Bersambung...' }
        ]
    },
    {
        id: 3,
        title: "Kode & Kopi",
        author: "Deviana",
        type: "Novel",
        coverColor: "bg-emerald-800",
        coverIcon: "fa-code",
        desc: "Drama startup teknologi di Jakarta Selatan.",
        pages: [
            { type: 'cover', title: 'Kode & Kopi', author: 'Deviana' },
            { type: 'text', content: '<h3>01: Syntax Error</h3><p>Jam menunjukkan pukul 02:00 pagi. Rara masih berkutat dengan bug di server production.</p><p>"Kenapa deploy hari Jumat sih?" keluhnya.</p>' },
            { type: 'end', content: 'Baca Versi Lengkap.' }
        ]
    },
    {
        id: 4,
        title: "Skripsi & Air Mata",
        author: "The Boring People",
        type: "Novel",
        coverColor: "bg-red-800",
        coverIcon: "fa-graduation-cap",
        desc: "Catatan perjuangan mahasiswa tingkat akhir melawan revisi, deadline, dan ekspektasi orang tua.",
        pages: [
            { type: 'cover', title: 'Skripsi & Air Mata', author: 'The Boring People' },
            { type: 'text', content: '<h3>Bab 1: Alarm Pukul Tiga</h3><p>Suara alarm ponsel memecah keheningan kamar kost berukuran 3x3 meter itu. Pukul 03:00 pagi. Bayu terbangun dengan kepala berat. Di layar laptopnya yang masih menyala, kursor berkedip seolah mengejek: "BAB II - Tinjauan Pustaka (REVISI 4)".</p><p>"Sedikit lagi, Bay. Demi wisuda tahun ini," gumamnya menyemangati diri sendiri sambil menyeduh kopi sachet ketiga malam ini.</p>' },
            { type: 'text', content: '<p>Suara kipas laptop tuanya menderu kencang, bersaing dengan suara jangkrik di luar. Bayu menatap dompetnya yang tergeletak di meja. Tinggal selembar uang dua puluh ribu. Cukup untuk makan dua hari jika ia berhemat makan mie instan.</p><p>Tapi skripsi ini butuh print, jilid, dan ongkos bimbingan. Dilema klasik mahasiswa akhir: perut atau masa depan?</p>' },
            { type: 'text', content: '<h3>Bab 2: Lorong Ketidakpastian</h3><p>Pagi harinya di kampus, lorong depan ruang dosen pembimbing terasa lebih mencekam dari rumah hantu. Bayu sudah menunggu dua jam. Kakinya gemetar, bukan karena dingin AC, tapi karena takut.</p><p>Krieeet. Pintu terbuka. Dosen killer itu, Pak Haris, keluar membawa tumpukan kertas.</p>' },
            { type: 'text', content: '<p>"Bayu? Saya sudah baca draf kamu," ucap Pak Haris datar. Jantung Bayu berhenti berdetak sesaat.</p><p>"Metodologi kamu masih lemah. Teori yang kamu pakai sudah usang tahun 90-an. Ganti total bab 3. Temui saya minggu depan."</p><p>Ganti total? Lutut Bayu lemas. Itu artinya ia harus begadang seminggu lagi. Impian wisuda bulan depan melayang begitu saja.</p>' },
            { type: 'text', content: '<h3>Bab 3: Titik Nadir</h3><p>Malam itu Bayu hampir menyerah. Ia menatap langit-langit kamar kost yang bocor. Teman-teman seangkatannya sudah banyak yang upload foto wisuda.</p><p>Ponselnya bergetar. Pesan dari Ibu di kampung: <i>"Sehat, Le? Bapak baru jual kambing buat kirim uang semesteran kamu. Belajar yang rajin ya."</i></p>' },
            { type: 'text', content: '<p>Air mata Bayu menetes. Bukan karena sedih, tapi karena malu. Ia bangkit, membasuh muka, dan kembali membuka laptop.</p><p>"Gak boleh nyerah. Kambing Bapak gak boleh sia-sia," tekadnya membara. Ia mengetik dengan kecepatan penuh, melupakan lapar dan kantuk.</p>' },
            { type: 'text', content: '<h3>Bab 4: Sidang Akhir</h3><p>Sebulan kemudian. Ruang sidang hening. Tiga penguji menatapnya tajam. Bayu berdiri dengan jas almamater yang agak kebesaran.</p><p>"Pertahankan argumenmu, Bayu," batinnya.</p><p>Satu jam berlalu seperti neraka. Pertanyaan demi pertanyaan ia jawab dengan lantang, hasil dari ratusan jam membaca jurnal.</p>' },
            { type: 'text', content: '<h3>Epilog: Toga Itu</h3><p>"Berdasarkan hasil sidang, saudara Bayu Pratama dinyatakan... LULUS."</p><p>Dunia seakan berhenti berputar. Beban ribuan ton di pundaknya lenyap.</p><p>Enam bulan kemudian, di auditorium. Bayu memindahkan tali toga. Di kejauhan, ia melihat Bapak dan Ibu tersenyum bangga dengan baju batik terbaik mereka. Perjuangan itu lunas hari ini.</p>' },
            { type: 'end', content: 'Selesai.' }
        ]
    }
];

// --- 2. VARIABEL STATE ---
let currentBookIndex = 0;
let currentPageIndex = 0; // Index lembar (Sheet)
let totalSheets = 0;
let isFlipping = false; // Flag untuk mencegah spam klik (Smoother UX)

// --- 3. REFERENSI DOM ---
const grid = document.getElementById('library-grid');
const overlay = document.getElementById('reader-overlay');
const activeBookEl = document.getElementById('active-book');
const readerTitle = document.getElementById('reader-title');
const pageIndicator = document.getElementById('page-indicator');
const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');

// --- 4. FUNGSI UTAMA ---

// Render Grid Buku di Halaman Utama
function renderLibrary() {
    if(!grid) return;
    grid.innerHTML = libraryData.map(book => `
        <div class="group cursor-pointer transform transition hover:-translate-y-1" onclick="openBook(${book.id})">
            <div class="aspect-[2/3] ${book.coverColor} rounded-r-lg rounded-l-sm shadow-md book-cover relative flex flex-col items-center justify-center text-white p-4 mb-3 overflow-hidden border-l-4 border-white/10">
                <i class="fas ${book.coverIcon} text-5xl mb-4 opacity-90 drop-shadow-lg"></i>
                <h3 class="text-center font-serif-header font-bold text-lg leading-tight z-10">${book.title}</h3>
                <p class="text-xs mt-2 opacity-80 z-10">${book.author}</p>
            </div>
            <div class="px-1">
                <h4 class="font-bold text-stone-800 truncate">${book.title}</h4>
                <p class="text-sm text-stone-500 truncate">${book.desc}</p>
            </div>
        </div>
    `).join('');
}

// Buka Buku
function openBook(id) {
    const book = libraryData.find(b => b.id === id);
    if (!book) return;

    currentPageIndex = 0;
    isFlipping = false; // Reset state
    readerTitle.innerText = book.title;
    renderPages(book);

    // Tampilkan Overlay
    overlay.classList.remove('hidden');
    setTimeout(() => overlay.classList.remove('opacity-0'), 10);

    // Reset posisi buku (Pastikan tidak ada class 'book-open' di awal)
    activeBookEl.classList.remove('book-open');
    
    updateControls();
}

// Tutup Buku
function closeReader() {
    overlay.classList.add('opacity-0');
    setTimeout(() => {
        overlay.classList.add('hidden');
        activeBookEl.innerHTML = '';
        activeBookEl.classList.remove('book-open'); // Reset posisi
    }, 300);
}

// Generate Halaman HTML
function renderPages(book) {
    activeBookEl.innerHTML = '';
    
    const content = book.pages;
    // Hitung jumlah lembar (1 lembar = 2 halaman/sisi)
    const sheetCount = Math.ceil(content.length / 2);
    totalSheets = sheetCount;

    for (let i = 0; i < sheetCount; i++) {
        const dataFront = content[i * 2];
        const dataBack = content[i * 2 + 1];
        
        const sheet = document.createElement('div');
        // Z-index menurun agar halaman pertama ada di paling atas
        sheet.className = `page z-${50 - i}`; 
        sheet.id = `sheet-${i}`;
        
        // Sisi Depan
        const frontDiv = document.createElement('div');
        frontDiv.className = 'front';
        frontDiv.innerHTML = generatePageContent(dataFront);
        frontDiv.onclick = () => nextPage(); // Klik halaman untuk balik
        
        // Sisi Belakang
        const backDiv = document.createElement('div');
        backDiv.className = 'back';
        backDiv.innerHTML = dataBack ? generatePageContent(dataBack) : '<div class="h-full flex items-center justify-center text-stone-400">Kosong</div>';
        backDiv.onclick = () => prevPage(); 

        sheet.appendChild(frontDiv);
        sheet.appendChild(backDiv);
        activeBookEl.appendChild(sheet);
    }
}

// Helper Konten Halaman
function generatePageContent(data) {
    if (!data) return '';
    
    if (data.type === 'cover') {
        return `
            <div class="h-full flex flex-col items-center justify-center border-4 border-double border-stone-800 p-6 text-center bg-amber-50">
                <h1 class="font-serif-header text-3xl md:text-4xl font-bold mb-4 text-stone-900">${data.title}</h1>
                <div class="w-12 h-1 bg-amber-700 mb-4"></div>
                <p class="text-lg italic font-serif-body text-stone-600">${data.author}</p>
            </div>
        `;
    } else if (data.type === 'text') {
        return `
            <div class="prose prose-stone prose-sm md:prose-base leading-relaxed text-justify">
                ${data.content}
            </div>
            <div class="absolute bottom-4 right-4 text-xs text-stone-400 font-serif-header opacity-50">Pustaka Maya</div>
        `;
    } else if (data.type === 'comic') {
        return `
            <div class="h-full flex flex-col gap-3">
                ${data.panels.map(panel => `
                    <div class="comic-panel flex-1 rounded-lg p-3 flex items-center justify-center text-center font-bold text-stone-800 shadow-sm" style="background-color: ${panel.color}">
                        <p>${panel.text}</p>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (data.type === 'end') {
        return `
            <div class="h-full flex flex-col items-center justify-center text-center">
                <div class="mb-4 text-stone-300"><i class="fas fa-book-open text-4xl"></i></div>
                <h3 class="text-xl font-bold text-stone-700">${data.content}</h3>
                <button onclick="closeReader()" class="mt-6 px-4 py-2 bg-stone-200 hover:bg-stone-300 rounded text-stone-700 text-sm font-bold transition">Tutup Buku</button>
            </div>
        `;
    }
    return '';
}

// --- 5. NAVIGASI HALAMAN (CORE LOGIC CENTER) ---

function nextPage() {
    // Cegah spam klik jika animasi sedang berjalan
    if (isFlipping) return;

    if (currentPageIndex < totalSheets) {
        const sheet = document.getElementById(`sheet-${currentPageIndex}`);
        if(sheet) {
            isFlipping = true; // Lock interaksi
            
            sheet.classList.add('flipped');
            // Set z-index agar menumpuk dengan benar di sisi kiri
            sheet.style.zIndex = currentPageIndex + 50; 
            
            currentPageIndex++;
            
            // UPDATE: Hapus delay di sini.
            // Geser buku (slide) bersamaan dengan awal animasi balik halaman.
            // Ini membuat efek "buka" terasa menyatu dan responsif.
            updateBookPosition(); 
            
            updateControls();

            // Unlock interaksi setelah animasi CSS selesai
            setTimeout(() => {
                isFlipping = false;
            }, 800);
        }
    }
}

function prevPage() {
    // Cegah spam klik
    if (isFlipping) return;

    if (currentPageIndex > 0) {
        currentPageIndex--;
        const sheet = document.getElementById(`sheet-${currentPageIndex}`);
        if(sheet) {
            isFlipping = true; // Lock interaksi
            
            sheet.classList.remove('flipped');
            
            // Langsung update posisi buku saat menutup
            updateBookPosition(); 

            // PENTING: Timeout diperlukan saat menutup (prev) agar halaman
            // tidak "tembus" ke tumpukan kanan sebelum selesai berputar (melewati 90 derajat).
            // 400ms adalah setengah dari durasi animasi 800ms.
            setTimeout(() => {
               sheet.style.zIndex = 50 - currentPageIndex; 
            }, 400); 
            
            updateControls();

            // Unlock interaksi setelah animasi selesai
            setTimeout(() => {
                isFlipping = false;
            }, 800);
        }
    }
}

// LOGIKA POSISI TENGAH (SLIDER)
function updateBookPosition() {
    // Jika halaman > 0 (artinya buku terbuka), tambahkan class .book-open
    // Class ini memicu transisi CSS transform: translateX(50%)
    if (currentPageIndex > 0) {
        activeBookEl.classList.add('book-open');
    } else {
        activeBookEl.classList.remove('book-open');
    }
}

function updateControls() {
    // Update Text Indicator
    if (currentPageIndex === 0) {
        pageIndicator.innerText = "Cover";
    } else if (currentPageIndex >= totalSheets) {
        pageIndicator.innerText = "End";
    } else {
        // Halaman fisik 1 = Konten hal 1 & 2
        const pStart = (currentPageIndex * 2) - 1;
        const pEnd = pStart + 1;
        pageIndicator.innerText = `${pStart}-${pEnd}`;
    }

    btnPrev.disabled = currentPageIndex === 0;
    btnNext.disabled = currentPageIndex === totalSheets;
}

// Keyboard Shortcut
document.addEventListener('keydown', (e) => {
    if (overlay.classList.contains('hidden')) return;
    if (e.key === 'ArrowRight') nextPage();
    if (e.key === 'ArrowLeft') prevPage();
    if (e.key === 'Escape') closeReader();
});

// Init
window.onload = renderLibrary;