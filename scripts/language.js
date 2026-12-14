document.addEventListener("DOMContentLoaded", () => {
  const translations = new Map(Object.entries({
    "Memuat portofolio": "Loading portfolio",
    "Jadwalkan Obrolan": "Schedule a Chat",
    "Beranda": "Home",
    "Tentang": "About",
    "Proyek": "Projects",
    "Jejak": "Experience",
    "Sertifikasi": "Certificates",
    "Kontak": "Contact",
    "Aktifkan mode gelap": "Enable dark mode",
    "Aktifkan mode terang": "Enable light mode",
    "Mode gelap": "Dark mode",
    "Mode terang": "Light mode",
    "Buka menu": "Open menu",
    "Tutup menu": "Close menu",
    "Buka navigasi": "Open navigation",
    "Tutup navigasi": "Close navigation",
    "Gilang, kembali ke beranda": "Gilang, back to home",
    "Navigasi utama": "Main navigation",
    "Pilih bahasa": "Select language",
    "Media sosial": "Social media",
    "Navigasi footer": "Footer navigation",
    "Foto profil Gilang Dwi Permana": "Photo of Gilang Dwi Permana",
    "Logo SMKN 1 Pungging": "SMKN 1 Pungging logo",
    "Logo SMPN 2 Krembung": "SMPN 2 Krembung logo",
    "Logo Network IT Club": "Network IT Club logo",
    "Logo OSIS": "Student council logo",
    "Portfolio loading": "Portfolio loading",
    "Sertifikat Jaringan Dasar ID-Networkers": "ID-Networkers Networking Fundamentals certificate",
    "Sertifikat Belajar Linux dari Nol ID-Networkers": "ID-Networkers Linux from Scratch certificate",
    "Sertifikat Programming": "Programming certificate",
    "Foto proyek 2": "Project 2 preview",
    "Foto proyek 3": "Project 3 preview",
    "Kuasailah teknologi sebelum teknologi menguasai dirimu. Sebab masa depan bukan hanya milik mereka yang mampu menggunakannya, tetapi juga mereka yang berani menciptakannya.": "Master technology before it masters you. The future belongs not only to those who can use it, but also to those brave enough to create it.",
    "Kolaborasi": "Collaboration",
    "Tentang Saya": "About Me",
    "Sedikit cerita tentang saya & fokus yang ditekuni.": "A little about me and the areas I focus on.",
    "Siapa saya?": "Who am I?",
    "Saya": "I am",
    ", seorang pelajar SMK di Mojokerto, Indonesia, yang sedang mendalami berbagai bidang teknologi dan memiliki ketertarikan tinggi untuk mengembangkannya melalui pembelajaran serta proyek.": ", a vocational high school student in Mojokerto, Indonesia, exploring technology and eager to develop my skills through learning and projects.",
    "Adapun bidang yang sedang saya tekuni meliputi:": "The fields I am currently exploring include:",
    "Konfigurasi perangkat dan infrastruktur jaringan.": "Network device configuration and infrastructure.",
    "Analisis, mitigasi ancaman, dan perlindungan sistem.": "Threat analysis, mitigation, and system protection.",
    "Membangun website dan aplikasi dengan pemrograman serta teknologi web modern.": "Building websites and applications with programming and modern web technologies.",
    "Tahun Belajar": "Years of Learning",
    "Bidang Dipelajari": "Fields Studied",
    "Hobi & Minat": "Hobbies & Interests",
    "Investasi": "Investing",
    "Fotografi": "Photography",
    "Olahraga": "Sports",
    "Proyek Saya": "My Projects",
    "Karya yang sudah saya buat.": "Things I have built.",
    "Klik setiap proyek untuk melihat detail singkat dan teknologi yang digunakan.": "Select a project to view a brief overview and the technologies used.",
    "Portofolio pribadi untuk menampilkan profil, keterampilan, pengalaman, dan sertifikasi.": "A personal portfolio showcasing my profile, skills, experience, and certifications.",
    "Lihat Detail ↗": "View Details ↗",
    "CalNet": "CalNet",
    "CalNet adalah kalkulator subnet IPv4 berbasis web untuk menghitung network address, subnet mask, broadcast address, rentang host, dan representasi biner. Dibangun sebagai alat jaringan yang responsif dengan perhitungan langsung di browser.": "CalNet is a web-based IPv4 subnet calculator for determining network addresses, subnet masks, broadcast addresses, host ranges, and binary representations. It is built as a responsive networking tool with calculations performed directly in the browser.",
    "Alat kalkulasi subnet IPv4 untuk mempermudah pembelajaran jaringan dan perhitungan CIDR.": "An IPv4 subnet calculator that simplifies network learning and CIDR calculations.",
    "Nama Proyek Ketiga": "Third Project",
    "Jelaskan peran kamu dan hasil akhirnya. Mengutamakan performa ringan dan interaksi yang mulus.": "Describe your role and the outcome. Focuses on lightweight performance and smooth interactions.",
    "Jelaskan peran kamu dan hasil akhirnya.": "Describe your role and the outcome.",
    "Ceritakan apa yang paling kamu pelajari dari proyek ini, mulai dari riset kebutuhan hingga implementasi desain.": "Describe what you learned from this project, from requirements research to design implementation.",
    "Ceritakan apa yang paling kamu pelajari dari proyek ini.": "Describe what you learned from this project.",
    "Yang Saya Tekuni": "What I Focus On",
    "Belajar membangun jaringan dan memahami sistem yang mendukung konektivitas.": "Learning to build networks and understand the systems that enable connectivity.",
    "Fokus yang dipelajari:": "Areas of study:",
    "Jaringan dasar": "Networking fundamentals",
    "Administrasi Linux": "Linux administration",
    "Alat yang digunakan:": "Tools used:",
    "Melatih pola pikir analitis melalui eksplorasi dan kompetisi keamanan siber.": "Developing analytical thinking through cybersecurity exploration and competitions.",
    "Bidang yang diminati:": "Areas of interest:",
    "ALat Yang dipakai:": "Tools used:",
    "Mengembangkan ide menjadi pengalaman web yang ringan, jelas, dan mudah digunakan.": "Turning ideas into lightweight, clear, and user-friendly web experiences.",
    "Teknologi yang dipelajari:": "Technologies studied:",
    "Minat lanjutan:": "Further interests:",
    "Pendidikan": "Education",
    "Perjalanan akademik.": "Academic Journey.",
    "Tempat saya belajar dan membangun fondasi di bidang teknologi.": "Where I learn and build my foundation in technology.",
    "2025 – Sekarang": "2025 – Present",
    "Teknik Jaringan Komputer dan Telekomunikasi": "Computer Networking and Telecommunications",
    "Mendalami jaringan komputer, dukungan teknis, dan sistem yang menjadi fondasi infrastruktur digital.": "Studying computer networks, technical support, and the systems that underpin digital infrastructure.",
    "Sekolah Menengah Pertama": "Junior High School",
    "Jaringan Dasar": "Networking Fundamentals",
    "Belajar Linux dari Nol": "Learning Linux from Scratch",
    "Mulai menekuni ilmu komputer dan aktif dalam kegiatan sekolah.": "Began exploring computer science and participating in school activities.",
    "Pengalaman": "Experience",
    "Organisasi & kontribusi.": "Organizations & Contributions.",
    "Pengalaman berkolaborasi, berorganisasi, dan membantu lingkungan sekolah.": "Experience collaborating, organizing, and contributing to the school community.",
    "Menjadi bagian dari IT Engineer di sekolah sekaligus mengikuti organisasi Network IT Club.": "Part of the school's IT team while participating in the Network IT Club.",
    "Masa SMP": "Junior High School",
    "Ketua MPK & Anggota OSIS": "MPK President & OSIS Member",
    "Menjadi ketua MPK selama satu periode dan anggota OSIS selama satu tahun.": "Served one term as MPK president and one year as an OSIS member.",
    "Sertifikat &": "Certificates &",
    "Pencapaian": "Achievements",
    "Klik salah satu sertifikat untuk melihat informasi lengkap dan detail pencapaiannya.": "Select a certificate to view its information and details.",
    "Semua": "All",
    "Sertifikat partisipasi dalam Babak Penyisihan Kompetisi CTF dan OSINT Cyber Frontier 2026 bersama Tim Pungging Jaya.": "Certificate of participation in the Cyber Frontier 2026 CTF and OSINT preliminary round with Team Pungging Jaya.",
    "Sertifikat peserta dalam kompetisi Capture The Flag (CTF) pada acara IT Fest 2026 di Universitas Muria Kudus.": "Certificate of participation in the Capture The Flag (CTF) competition at IT Fest 2026, Muria Kudus University.",
    "Sertifikat peserta tim yang lolos seleksi administrasi dan mengikuti babak penyisihan Jatim Cybersecurity Competition 2026.": "Certificate recognizing the team for passing administrative selection and participating in the preliminary round of the 2026 East Java Cybersecurity Competition.",
    "Sertifikat Kelulusan: Jaringan Dasar": "Certificate of Completion: Networking Fundamentals",
    "Sertifikat Kelulusan: Belajar Linux dari Nol": "Certificate of Completion: Linux from Scratch",
    "Menyelesaikan seluruh materi, kuis, tugas, dan lab pada kursus Jaringan Dasar (Nomor sertifikat: IDN-1778774165-180-76852).": "Completed all lessons, quizzes, assignments, and labs in the Networking Fundamentals course (Certificate No. IDN-1778774165-180-76852).",
    "Menyelesaikan seluruh materi, kuis, tugas, dan lab pada kursus Belajar Linux dari Nol (Nomor sertifikat: LIDN-6637353045).": "Completed all lessons, quizzes, assignments, and labs in the Linux from Scratch course (Certificate No. LIDN-6637353045).",
    "Isi nama penyelenggara": "Enter the issuer name",
    "Isi tanggal terbit": "Enter the issue date",
    "Pembelajaran pengembangan website menggunakan HTML, CSS, dan JavaScript, mulai dari struktur halaman hingga interaktivitas.": "Website development training using HTML, CSS, and JavaScript, from page structure to interactivity.",
    "Klik untuk melihat informasi sertifikat.": "Select to view certificate information.",
    "SERTIFIKASI": "CERTIFICATE",
    "Nama Sertifikat": "Certificate Name",
    "Penyelenggara": "Issued by",
    "Tanggal terbit": "Issue date",
    "Buka gambar sertifikat ↗": "Open certificate image ↗",
    "Pratinjau sertifikat": "Certificate preview",
    "Pratinjau belum tersedia.": "Preview unavailable.",
    "Tambahkan gambar ke folder yang sesuai.": "Add an image to the appropriate folder.",
    "Dibuat dengan HTML, CSS, dan JavaScript.": "Built with HTML, CSS, and JavaScript.",
    "Portofolio Gilang Dwi Permana, pelajar TKJ SMKN 1 Pungging yang mendalami networking dan keamanan siber.": "Portfolio of Gilang Dwi Permana, a networking student at SMKN 1 Pungging exploring networking and cybersecurity.",
    "Portofolio pelajar TKJ yang mendalami networking dan keamanan siber.": "Portfolio of a networking student exploring networking and cybersecurity.",
    "Portfolio Gilang Dwi Permana di bidang teknologi.": "Gilang Dwi Permana's portfolio in technology.",
    "31 Oktober – 1 November 2026": "October 31 – November 1, 2026",
    "20 Oktober 2026": "October 20, 2026",
    "14 Mei 2026": "May 14, 2026",
    "5 Oktober 2026": "October 5, 2026",
  }));

  const normalize = (value) => value.replace(/\s+/g, " ").trim();
  const textRecords = [];
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  while (textWalker.nextNode()) {
    const node = textWalker.currentNode;
    const key = normalize(node.nodeValue);
    if (translations.has(key)) {
      textRecords.push({ node, original: node.nodeValue, key });
    }
  }

  const translatableAttributes = new Set([
    "alt",
    "aria-label",
    "content",
    "data-category-name",
    "data-date",
    "data-description",
    "data-proj-category",
    "data-proj-desc",
    "data-proj-title",
    "data-title",
    "placeholder",
    "title",
  ]);
  const attributeRecords = [];

  document.querySelectorAll("*").forEach((element) => {
    Array.from(element.attributes).forEach((attribute) => {
      if (!translatableAttributes.has(attribute.name)) return;
      const key = normalize(attribute.value);
      if (translations.has(key)) {
        attributeRecords.push({
          element,
          name: attribute.name,
          original: attribute.value,
          key,
        });
      }
    });
  });

  const languageControl = document.querySelector(".footer-language");
  const languageToggle = document.getElementById("languageToggle");
  const languageCurrent = document.getElementById("languageCurrent");
  const languageOptions = document.querySelectorAll("[data-language]");
  const translateMarquee = (language) => {
    document.querySelectorAll(".marquee-group > span").forEach((span) => {
      if (!span.dataset.originalText) span.dataset.originalText = span.textContent;
      const original = span.dataset.originalText;
      const translation = translations.get(normalize(original));
      span.textContent = language === "en" && translation ? translation : original;
    });
  };
  const closeLanguageMenu = () => {
    if (!languageControl || !languageToggle) return;
    languageControl.classList.remove("is-open");
    languageToggle.setAttribute("aria-expanded", "false");
    document.getElementById("languageMenu")?.setAttribute("aria-hidden", "true");
  };

  function setLanguage(language) {
    const selectedLanguage = language === "en" ? "en" : "id";
    document.documentElement.lang = selectedLanguage;
    translateMarquee("id");

    textRecords.forEach(({ node, original, key }) => {
      if (selectedLanguage === "id") {
        node.nodeValue = original;
        return;
      }

      const leadingWhitespace = original.match(/^\s*/)[0];
      const trailingWhitespace = original.match(/\s*$/)[0];
      node.nodeValue = `${leadingWhitespace}${translations.get(key)}${trailingWhitespace}`;
    });

    attributeRecords.forEach(({ element, name, original, key }) => {
      element.setAttribute(name, selectedLanguage === "en" ? translations.get(key) : original);
    });
    translateMarquee(selectedLanguage);

    const openGraphLocale = document.querySelector('meta[property="og:locale"]');
    if (openGraphLocale) openGraphLocale.content = selectedLanguage === "en" ? "en_US" : "id_ID";
    if (languageCurrent) languageCurrent.textContent = selectedLanguage === "en" ? "English" : "Indonesia";
    languageOptions.forEach((option) => {
      option.setAttribute("aria-pressed", String(option.dataset.language === selectedLanguage));
    });

    localStorage.setItem("portfolio-language", selectedLanguage);
    window.dispatchEvent(new CustomEvent("portfolio-language-change", {
      detail: { language: selectedLanguage },
    }));
  }

  if (languageToggle && languageControl) {
    languageToggle.addEventListener("click", () => {
      const isOpen = languageControl.classList.toggle("is-open");
      languageToggle.setAttribute("aria-expanded", String(isOpen));
      document.getElementById("languageMenu")?.setAttribute("aria-hidden", String(!isOpen));
    });

    languageOptions.forEach((option) => {
      option.addEventListener("click", () => {
        setLanguage(option.dataset.language);
        closeLanguageMenu();
      });
    });

    document.addEventListener("click", (event) => {
      if (!languageControl.contains(event.target)) closeLanguageMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !languageControl.classList.contains("is-open")) return;
      closeLanguageMenu();
      languageToggle.focus();
    });
  }

  const savedLanguage = localStorage.getItem("portfolio-language");
  setLanguage(savedLanguage === "en" ? "en" : "id");
});
