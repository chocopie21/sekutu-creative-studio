// Interactive Script for Sekutu Creative Studio Website (Simple Elegant Revamp)

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    
    // Close menu when clicking link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Navbar glass background on scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('shadow-sm');
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      } else {
        navbar.classList.remove('shadow-sm');
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
      }
    });
  }

  // 3. Moodboard Data & Filtering
  const moodboards = [
    {
      id: 'retro-party',
      title: 'Retro Party',
      category: 'pop',
      desc: 'Warna-warni cerah bertema pesta era 90-an & pop retro dengan energi ceria, balon, dan confetti yang merayakan masa muda tanpa batas.',
      tags: ['Colorful', '90s Vibe', 'Celebration', 'Fun Energy'],
      gradient: 'from-pink-100 to-rose-100 text-rose-800',
      badge: 'POPULAR'
    },
    {
      id: 'y2k-aesthetics',
      title: 'Y2K Aesthetics',
      category: 'pop',
      desc: 'Sentuhan estetika cyberpunk & nuansa tahun 2000-an. Gradasi chrome, efek fisheye, glitch art, dan tipografi cyber masa depan.',
      tags: ['Cyber 2000s', 'Fisheye', 'Glitch Art', 'Chrome'],
      gradient: 'from-cyan-100 to-blue-100 text-blue-800',
      badge: 'TRENDING'
    },
    {
      id: 'scrapbook-layout',
      title: 'Scrapbook Layout',
      category: 'editorial',
      desc: 'Desain kolase artistik dengan sentuhan polaroid, stiker unik, potongan majalah, dan coretan tangan ekspresif penuh kenangan personal.',
      tags: ['Polaroid', 'Handmade Art', 'Sticker Bomb', 'Nostalgic'],
      gradient: 'from-amber-100 to-orange-100 text-orange-800',
      badge: 'CREATIVE'
    },
    {
      id: 'cinematic-heist',
      title: 'Cinematic Heist',
      category: 'cinematic',
      desc: 'Konsep sinematik bertema laga & heist filmik. Pencahayaan dramatic low-key, poster film blockbuster look, dan karakter angkatan yang badass.',
      tags: ['Dark & Moody', 'Movie Poster', 'Dramatic Light', 'Action'],
      gradient: 'from-slate-200 to-slate-300 text-slate-800',
      badge: 'HIGH DEMAND'
    },
    {
      id: 'streetwear-vibes',
      title: 'Streetwear Vibes',
      category: 'cinematic',
      desc: 'Eksplorasi gaya urban grit, kaset pita vintage, tangga industri, streetwear fashion, dan tone warna raw yang autentik khas anak muda kota.',
      tags: ['Urban Grit', 'Cassette Culture', 'Streetwear', 'Raw Tone'],
      gradient: 'from-stone-200 to-zinc-300 text-zinc-800',
      badge: 'EDGY'
    },
    {
      id: 'comic-concept',
      title: 'Comic Concept',
      category: 'pop',
      desc: 'Gaya komik pop-art interaktif! Dilengkapi bubble dialog, panel frame dinamis, warna primer kontras tinggi, dan ilustrasi ekspresif.',
      tags: ['Pop Art', 'Comic Panel', 'Speech Bubble', 'Dynamic'],
      gradient: 'from-yellow-100 to-amber-200 text-amber-800',
      badge: 'UNIQUE'
    },
    {
      id: 'elegant-studio',
      title: 'Elegant Studio',
      category: 'editorial',
      desc: 'Potret studio berkelas majalah fesyen papan atas. Pencahayaan softbox elegan, latar solid minimalis, dan pose editorial yang memukau.',
      tags: ['High Fashion', 'Studio Lighting', 'Clean Aesthetic', 'Magazine'],
      gradient: 'from-gray-100 to-gray-200 text-gray-800',
      badge: 'PREMIUM'
    },
    {
      id: 'classic-layout',
      title: 'Classic Layout',
      category: 'editorial',
      desc: 'Format grid klasik yang tak lekang oleh waktu. Tata letak rapi, tipografi serif modern, serta dokumentasi angkatan yang megah dan teratur.',
      tags: ['Timeless Grid', 'Minimalist', 'Editorial Serif', 'Organized'],
      gradient: 'from-slate-100 to-slate-200 text-slate-800',
      badge: 'TIMELESS'
    },
    {
      id: 'retro-elegant',
      title: 'Retro Elegant',
      category: 'editorial',
      desc: 'Paduan kehangatan warm-tone vintage 70-80an dengan kerapian editorial modern. Mewah, berkarakter, dan penuh sentuhan nostalgia abadi.',
      tags: ['Vintage Warmth', 'Film Grain', 'Sophisticated', 'Classy'],
      gradient: 'from-orange-50 to-amber-100 text-amber-900',
      badge: 'SIGNATURE'
    }
  ];

  // Render Moodboard Grid
  const moodboardGrid = document.getElementById('moodboardGrid');
  
  function renderMoodboard(filter = 'all') {
    if (!moodboardGrid) return;
    moodboardGrid.innerHTML = '';

    const filtered = filter === 'all' 
      ? moodboards 
      : moodboards.filter(item => item.category === filter);

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'elegant-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col h-full';
      card.setAttribute('data-id', item.id);
      
      card.innerHTML = `
        <div class="h-40 w-full bg-gradient-to-br ${item.gradient} p-5 flex flex-col justify-between relative overflow-hidden">
          <div class="flex justify-between items-center z-10">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/40 shadow-sm">${item.badge}</span>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-black/5 text-black/60 font-medium">${item.category.toUpperCase()}</span>
          </div>
          <div class="z-10 mt-auto">
            <h3 class="text-xl font-bold font-serif tracking-tight group-hover:translate-x-1 transition-transform">${item.title}</h3>
          </div>
        </div>
        <div class="p-5 flex-1 flex flex-col justify-between bg-white">
          <p class="text-xs text-slate-600 mb-4 leading-relaxed line-clamp-3">${item.desc}</p>
          <div>
            <div class="flex flex-wrap gap-1.5 mb-4">
              ${item.tags.map(tag => `<span class="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">#${tag}</span>`).join('')}
            </div>
            <button onclick="window.openMoodboardModal('${item.id}')" class="w-full py-2.5 px-3 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 border border-slate-200 hover:border-slate-300 transition-all flex items-center justify-center gap-1.5">
              <span>Lihat Detail</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;
      moodboardGrid.appendChild(card);
    });
    
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  renderMoodboard('all');

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.tab-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-slate-900', 'text-white', 'border-slate-900');
        b.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
      });
      btn.classList.add('active', 'bg-slate-900', 'text-white', 'border-slate-900');
      btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
      const category = btn.getAttribute('data-category');
      renderMoodboard(category);
    });
  });

  // Modal Handler
  window.openMoodboardModal = function(id) {
    const item = moodboards.find(m => m.id === id);
    if (!item) return;
    
    const modal = document.getElementById('moodboardModal');
    const modalContent = document.getElementById('moodboardModalContent');
    
    modalContent.innerHTML = `
      <div class="h-32 bg-gradient-to-r ${item.gradient} p-6 flex flex-col justify-end relative rounded-t-2xl">
        <button onclick="window.closeMoodboardModal()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 hover:bg-white/80 backdrop-blur-sm text-slate-900 flex items-center justify-center transition-colors shadow-sm">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
        <span class="text-[10px] font-bold uppercase tracking-widest mb-1 opacity-70">${item.category} Concept</span>
        <h2 class="text-2xl font-bold font-serif">${item.title}</h2>
      </div>
      <div class="p-6 bg-white rounded-b-2xl">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">Filosofi & Mood Visual</h4>
        <p class="text-slate-600 leading-relaxed mb-5 text-sm">${item.desc}</p>
        
        <div class="grid grid-cols-2 gap-3 mb-5">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span class="text-[10px] text-slate-500 block mb-1">Karakter Visual</span>
            <span class="text-xs font-semibold text-slate-800">${item.tags.slice(0, 2).join(', ')}</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span class="text-[10px] text-slate-500 block mb-1">Cocok Untuk</span>
            <span class="text-xs font-semibold text-slate-800">SMA / SMK / Kampus</span>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 mb-6">
          ${item.tags.map(t => `<span class="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">#${t}</span>`).join('')}
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
          <button onclick="window.selectMoodboardForConsultation('${item.title}')" class="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm transition-all text-center">
            Pilih Tema Ini untuk Diskusi
          </button>
          <button onclick="window.closeMoodboardModal()" class="w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold transition-colors text-center">
            Tutup
          </button>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) window.lucide.createIcons();
  };

  window.closeMoodboardModal = function() {
    const modal = document.getElementById('moodboardModal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  };

  window.selectMoodboardForConsultation = function(conceptName) {
    window.closeMoodboardModal();
    const messageInput = document.getElementById('formNotes');
    if (messageInput) {
      messageInput.value = `Halo Sekutu Creative, angkatan kami tertarik mengusung konsep moodboard: "${conceptName}".`;
    }
    const contactSection = document.getElementById('kontak');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 4. Batch Price Calculator
  const studentSlider = document.getElementById('studentSlider');
  const studentCountDisplay = document.getElementById('studentCountDisplay');
  const packagePerintisRadio = document.getElementById('pkgPerintis');
  const packagePewarisRadio = document.getElementById('pkgPewaris');
  const addonPhotoBoothExtra = document.getElementById('addonPhotoBoothExtra');
  
  const perStudentPriceDisplay = document.getElementById('calcPerStudent');
  const totalPriceDisplay = document.getElementById('calcTotalPrice');
  const packageSummaryBadge = document.getElementById('calcPackageName');

  function calculatePrice() {
    if (!studentSlider) return;
    const students = parseInt(studentSlider.value, 10);
    studentCountDisplay.innerText = `${students} Siswa`;

    let basePricePerStudent = packagePewarisRadio && packagePewarisRadio.checked ? 350000 : 220000;
    let packageName = packagePewarisRadio && packagePewarisRadio.checked ? 'Paket Pewaris (Ultimate Legacy)' : 'Paket Perintis (Digital First)';

    // Addons
    let additionalFlat = 0;

    if (addonPhotoBoothExtra && addonPhotoBoothExtra.checked) {
      additionalFlat += 6000000; // Photobooth 1 hari free 50 strip
    }

    const totalRaw = (students * basePricePerStudent) + additionalFlat;
    const effectivePerStudent = Math.round(totalRaw / students);

    // Format Rupiah
    const formatRp = (num) => 'Rp ' + num.toLocaleString('id-ID');

    if (perStudentPriceDisplay) perStudentPriceDisplay.innerText = formatRp(effectivePerStudent);
    if (totalPriceDisplay) totalPriceDisplay.innerText = formatRp(totalRaw);
    if (packageSummaryBadge) packageSummaryBadge.innerText = packageName;
  }

  if (studentSlider) {
    studentSlider.addEventListener('input', calculatePrice);
    if (packagePerintisRadio) packagePerintisRadio.addEventListener('change', calculatePrice);
    if (packagePewarisRadio) packagePewarisRadio.addEventListener('change', calculatePrice);
    if (addonPhotoBoothExtra) addonPhotoBoothExtra.addEventListener('change', calculatePrice);
    calculatePrice();
  }

  // 5. Simulated Audio Player for "Voice Note Harapan Angkatan"
  let audioContext = null;
  let isAudioPlaying = false;
  let oscillator = null;
  let gainNode = null;
  const playAudioBtn = document.getElementById('playVoiceDemoBtn');
  const audioVisualizer = document.getElementById('audioVisualizer');
  const audioStatusText = document.getElementById('audioStatusText');

  if (playAudioBtn) {
    playAudioBtn.addEventListener('click', () => {
      if (!isAudioPlaying) {
        try {
          audioContext = new (window.AudioContext || window.webkitAudioContext)();
          oscillator = audioContext.createOscillator();
          gainNode = audioContext.createGain();

          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(320, audioContext.currentTime);
          oscillator.frequency.exponentialRampToValueAtTime(440, audioContext.currentTime + 1.5);
          
          gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);

          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          oscillator.start();

          isAudioPlaying = true;
          if (audioVisualizer) audioVisualizer.classList.add('audio-playing');
          if (audioStatusText) audioStatusText.innerText = 'Memutar: "Pesan Harapan..." (0:18/1:30)';
          playAudioBtn.innerHTML = `
            <i data-lucide="pause" class="w-4 h-4"></i>
            <span>Jeda Preview</span>
          `;
        } catch (e) {
          console.log('Audio Context error', e);
        }
      } else {
        if (oscillator) {
          try { oscillator.stop(); } catch(e){}
        }
        isAudioPlaying = false;
        if (audioVisualizer) audioVisualizer.classList.remove('audio-playing');
        if (audioStatusText) audioStatusText.innerText = 'Klik play untuk memutar audio';
        playAudioBtn.innerHTML = `
          <i data-lucide="play" class="w-4 h-4"></i>
          <span>Dengarkan Demo Voice Note</span>
        `;
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // 6. Interactive Flipbook Simulator Demo
  let currentPage = 1;
  const totalPages = 4;
  const flipPrevBtn = document.getElementById('flipPrevBtn');
  const flipNextBtn = document.getElementById('flipNextBtn');
  const flipPageIndicator = document.getElementById('flipPageIndicator');
  const flipPageContent = document.getElementById('flipPageContent');

  const pageDemos = [
    {
      title: 'Cover & Sambutan Angkatan',
      subtitle: 'Class of 2024 • The Invincible Generation',
      preview: 'bg-slate-100 text-slate-800',
      badge: 'Interactive Cover 3D'
    },
    {
      title: 'Galeri Kelas XII IPA 1',
      subtitle: 'Foto Interaktif + Profil + Audio Quote',
      preview: 'bg-slate-200 text-slate-900',
      badge: 'Interactive Profiles'
    },
    {
      title: 'Cinematic Highlights & Drone 4K',
      subtitle: 'Behind The Scene Photoshoot & Video Kenangan 4K',
      preview: 'bg-slate-800 text-white',
      badge: 'Embedded 4K Player'
    },
    {
      title: 'Kapsul Suara Harapan Angkatan',
      subtitle: '35 Rekaman Suara Harapan & Janji Reuni',
      preview: 'bg-indigo-50 text-indigo-900',
      badge: 'Audio Time Capsule'
    }
  ];

  function updateFlipPage() {
    if (!flipPageContent || !flipPageIndicator) return;
    const page = pageDemos[currentPage - 1];
    flipPageIndicator.innerText = `Halaman ${currentPage} / ${totalPages}`;
    
    flipPageContent.className = `w-full h-full rounded-2xl ${page.preview} p-6 flex flex-col justify-between border border-slate-200 shadow-inner transition-all duration-500 relative overflow-hidden`;
    
    // Add subtle corner fold effect
    const foldColor = currentPage === 3 ? 'border-b-slate-700' : 'border-b-slate-300';
    const foldEffect = `<div class="absolute top-0 right-0 w-8 h-8 bg-white/50 backdrop-blur-sm border-l border-b border-white/20 shadow-sm" style="clip-path: polygon(100% 0, 0 0, 100% 100%);"></div>`;

    flipPageContent.innerHTML = `
      ${foldEffect}
      <div class="flex justify-between items-center relative z-10">
        <span class="px-2.5 py-1 rounded-md bg-white/60 backdrop-blur-sm text-[10px] font-mono font-bold tracking-wide shadow-sm border border-black/5">${page.badge}</span>
      </div>
      <div class="my-auto py-4 relative z-10">
        <h4 class="text-2xl font-bold font-serif mb-2 leading-tight">${page.title}</h4>
        <p class="text-sm opacity-80">${page.subtitle}</p>
      </div>
      <div class="flex justify-between items-center pt-4 border-t border-black/10 text-[11px] font-medium relative z-10">
        <span class="opacity-60">Sekutu Digital Yearbook</span>
        <span class="font-semibold flex items-center gap-1"><i data-lucide="mouse-pointer-click" class="w-3 h-3"></i> Interaktif</span>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  if (flipPrevBtn && flipNextBtn) {
    flipPrevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        updateFlipPage();
      }
    });
    flipNextBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        updateFlipPage();
      }
    });
    updateFlipPage();
  }

  // 7. Consultation Form & WhatsApp Dispatcher
  const consultationForm = document.getElementById('consultationForm');
  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const schoolName = document.getElementById('formSchoolName')?.value || '-';
      const studentQty = document.getElementById('formStudentCount')?.value || '100';
      const packageChoice = document.getElementById('formPackageChoice')?.value || 'Paket Pewaris';
      const contactPerson = document.getElementById('formContactPerson')?.value || '-';
      const whatsappNumber = document.getElementById('formWhatsapp')?.value || '-';
      const notes = document.getElementById('formNotes')?.value || '-';

      const whatsappText = `Halo Tim Sekutu Creative Studio (PT Nalusa Utama Bersama),%0A%0ASaya ingin konsultasi pembuatan Yearbook Angkatan:%0A` +
        `• *Nama Sekolah:* ${encodeURIComponent(schoolName)}%0A` +
        `• *Nama PIC:* ${encodeURIComponent(contactPerson)}%0A` +
        `• *Jumlah Siswa:* ${encodeURIComponent(studentQty)} orang%0A` +
        `• *Pilihan Paket:* ${encodeURIComponent(packageChoice)}%0A` +
        `• *Nomor WhatsApp:* ${encodeURIComponent(whatsappNumber)}%0A` +
        `• *Catatan:* ${encodeURIComponent(notes)}%0A%0A` +
        `Mohon info ketersediaan jadwal photoshoot. Terima kasih!`;

      const officialWaNumber = '6281234567890';
      window.open(`https://wa.me/${officialWaNumber}?text=${whatsappText}`, '_blank');
    });
  }

  // 8. Instant Quote to WhatsApp from Calculator
  window.sendCalculatorQuoteToWA = function() {
    const students = studentSlider ? studentSlider.value : '100';
    const isPewaris = packagePewarisRadio && packagePewarisRadio.checked;
    const pkgName = isPewaris ? 'Paket Pewaris (Hardbook + E-Book + Voice Note)' : 'Paket Perintis (Digital First + Drone)';
    const perStudent = perStudentPriceDisplay ? perStudentPriceDisplay.innerText : '-';
    const total = totalPriceDisplay ? totalPriceDisplay.innerText : '-';

    const text = `Halo Sekutu Creative Studio,%0A%0ASaya telah mencoba *Kalkulator Budget Yearbook* di website resmi:%0A` +
      `• *Paket:* ${encodeURIComponent(pkgName)}%0A` +
      `• *Jumlah Siswa:* ${encodeURIComponent(students)} Siswa%0A` +
      `• *Estimasi Per Siswa:* ${encodeURIComponent(perStudent)}%0A` +
      `• *Estimasi Total Investasi:* ${encodeURIComponent(total)}%0A%0A` +
      `Saya ingin mendiskusikan negosiasi batch dan jadwal presentasi.`;

    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  // 9. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isOpen = !content.classList.contains('hidden');
        
        faqItems.forEach(other => {
          other.querySelector('.faq-content')?.classList.add('hidden');
          const otherIcon = other.querySelector('.faq-icon');
          if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        });

        if (!isOpen) {
          content.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

});
