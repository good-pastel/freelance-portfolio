const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));

const translations = {
  ID: {

    price_1_1_label:"Basic – Data Cleaning & Pivot", price_1_2_label:"Standard – Pivot & Dashboard", price_1_3_label:"Premium – Interactive Dashboard",
    price_2_1_label:"Basic – SOP sederhana", price_2_2_label:"Standard – User Guide", price_2_3_label:"Premium – Technical Manual",
    price_3_1_label:"Basic – Maks. 1.000 baris", price_3_2_label:"Standard – Maks. 5.000 baris", price_3_3_label:"Premium – Maks. 10.000 baris",
    output_heading_1:"Output:", output_1_1:"File Excel (.xlsx).", output_1_2:"Pivot Table dan Pivot Chart.", output_1_3:"KPI dan visualisasi data.", output_1_4:"Format laporan yang rapi.", output_1_5:"Maksimal 1–2 kali revisi sesuai paket.",
    output_heading_2:"Output:", output_2_1:"Dokumen Microsoft Word dan PDF.", output_2_2:"Struktur heading yang konsisten.", output_2_3:"Tabel dan ilustrasi jika diperlukan.", output_2_4:"Bahasa Indonesia profesional.", output_2_5:"Revisi sesuai batas paket.",
    output_heading_3:"Hasil pekerjaan:", output_3_1:"Data duplikat dibersihkan.", output_3_2:"Format data distandardisasi.", output_3_3:"Data kosong dan anomali ditandai.", output_3_4:"File hasil dan ringkasan pekerjaan.",
    pricing_policy:"Aturan harga: batas revisi, jumlah file, jumlah halaman/baris, dan sumber data harus disepakati sejak awal. Permintaan tambahan di luar ruang lingkup akan dikenakan biaya tambahan.",

    price_heading_1:"Pilihan Paket", price_1_1_label:"Basic", price_1_1_amount:"Rp250.000", price_1_2_label:"Standard", price_1_2_amount:"Rp450.000", price_1_3_label:"Premium", price_1_3_amount:"Rp750.000",
    price_heading_2:"Pilihan Paket", price_2_1_label:"Basic", price_2_1_amount:"Rp250.000", price_2_2_label:"Standard", price_2_2_amount:"Rp450.000", price_2_3_label:"Premium", price_2_3_amount:"Rp800.000",
    price_heading_3:"Harga berdasarkan jumlah data", price_3_1_label:"Hingga 1.000 baris", price_3_1_amount:"Rp150.000", price_3_2_label:"Hingga 5.000 baris", price_3_2_amount:"Rp300.000", price_3_3_label:"Hingga 10.000 baris", price_3_3_amount:"Rp500.000",
    service_excel_order:"Pesan jasa ini di Fastwork <span aria-hidden=\"true\">↗</span>",
    fastwork_contact_button:"Lihat jasa saya di Fastwork <span aria-hidden=\"true\">↗</span>",
    nav_home:"Beranda", nav_about:"Tentang", nav_services:"Layanan", nav_portfolio:"Portofolio", nav_brief:'Kirim brief proyek <span>↗</span>',
    hero_eyebrow:'<span class="eyebrow-dot"></span> FREELANCE · REMOTE · BERBASIS PROYEK',
    hero_title:'Membuat data lebih jelas.<br><span>Membuat pekerjaan lebih mudah.</span>',
    hero_lead:'Saya membantu tim mengubah spreadsheet menjadi insight yang bermanfaat dan proses yang kompleks menjadi dokumentasi yang jelas serta praktis.',
    hero_btn_work:'Lihat portofolio <span>↗</span>', hero_btn_services:'Lihat layanan <span>↓</span>',
    meta_jakarta:'Berbasis di Jakarta, Indonesia', meta_remote:'Terbuka untuk proyek remote',
    art_clear:'Insight yang jelas', art_raw:'Dari data mentah', art_overview:'RINGKASAN LAPORAN', art_performance:'Performa <span>+18.6%</span>', art_structured:'Terstruktur & andal', art_reports:'Laporan · Panduan · SOP',
    intro_label:'YANG SAYA KERJAKAN', intro_title:'Pelaporan dan dokumentasi yang terarah<br class="desktop-only"> untuk mendukung keputusan sehari-hari.',
    about_label:'TENTANG SAYA', about_title:'Informasi yang tertata.<br><span>Hasil yang lebih baik.</span>',
    about_desc:'Saya Devi, Technical Writer dengan pengalaman sekitar tiga tahun dalam membuat dokumentasi operasional TI. Saya juga menggunakan Microsoft Excel untuk mengelola data, membuat laporan Pivot Table dan Pivot Chart, serta menyusun dashboard praktis. Saya senang membuat informasi lebih mudah dipahami, digunakan, dan dipelihara.',
    expertise_excel:'Excel & Pelaporan', expertise_writing:'Penulisan Teknis', expertise_data:'Persiapan Data',
    expertise_excel_sub:'Pivot Table · Chart · Dashboard', expertise_writing_sub:'SOP · Panduan Pengguna · Dokumen TI', expertise_data_sub:'Pembersihan · Format · Validasi',
    services_label:'LAYANAN YANG SAYA TAWARKAN', services_title:'Layanan yang dirancang<br><span>sesuai alur kerja Anda.</span>',
    services_desc:'Dukungan praktis dengan ruang lingkup yang jelas untuk kebutuhan pelaporan dan dokumentasi Anda.',
    service_excel_title:'Dashboard Excel<br>& Visualisasi Data', service_doc_title:'SOP, User Guide<br>& Penulisan Teknis', service_data_title:'Pembersihan Data<br>& Pelaporan',
    service_excel_desc:'Ubah spreadsheet mentah menjadi ringkasan yang jelas, tampilan KPI, dan laporan interaktif.',
    service_doc_desc:'Buat proses dan informasi teknis menjadi jelas, konsisten, dan mudah diikuti.',
    service_data_desc:'Siapkan data yang belum konsisten agar lebih andal untuk pelaporan dan analisis.',
    service_excel_list:'<li>Pivot Table & Pivot Chart</li><li>Ringkasan KPI dan performa</li><li>Dashboard yang rapi dan mudah digunakan</li>',
    service_doc_list:'<li>Standard Operating Procedure</li><li>Panduan pengguna & instruksi kerja</li><li>Dokumentasi proses TI</li>',
    service_data_list:'<li>Pemeriksaan duplikasi dan data kosong</li><li>Format & standardisasi data</li><li>Ringkasan dan catatan kualitas data</li>',
    service_excel_price:'Mulai dari <b>Rp250K</b>', service_doc_price:'Mulai dari <b>Rp250K</b>', service_data_price:'Mulai dari <b>Rp150K</b>',
    preview_link:'Lihat preview ↗', download_excel:'Unduh file Excel ↓', download_pdf:'Unduh PDF ↓',
    project_sales_desc:'Dashboard berbasis data sintetis yang menampilkan KPI pendapatan, pesanan, unit terjual, tren bulanan, kategori, dan wilayah.',
    project_sop_desc:'Contoh SOP server monitoring dan penanganan awal insiden, lengkap dengan kontrol dokumen, peran, prasyarat, prosedur, troubleshooting, KPI, dan catatan kepatuhan.',
    project_inventory_desc:'Dashboard inventaris server yang menampilkan status pengelolaan aset, distribusi sistem operasi, dan status konektivitas security agent.',
    sample_note:'File dan preview proyek dapat dilihat atau diunduh. Data bersifat sintetis untuk demonstrasi; dokumen SOP merupakan contoh dan belum disetujui untuk penggunaan operasional.',
    portfolio_label:'PORTOFOLIO PILIHAN', portfolio_title:'Beberapa proyek<br><span>yang pernah saya kerjakan.</span>',
    portfolio_desc:'Pilihan contoh proyek yang menunjukkan pendekatan saya dalam pelaporan dan dokumentasi teknis.',
    project_sales_title:'Dashboard Performa Penjualan', project_sop_title:'SOP Operasional TI', project_inventory_title:'Laporan Inventaris Aset TI',
    project_sales_desc:'Contoh konsep dashboard untuk merangkum pendapatan, pesanan, dan performa bulanan melalui kartu KPI dan tren visual.',
    project_sop_desc:'Contoh prosedur terstruktur yang mencakup tujuan, ruang lingkup, prasyarat, langkah kerja, dan catatan troubleshooting.',
    project_inventory_desc:'Contoh laporan inventaris fiktif yang menampilkan status aset, distribusi sistem operasi, dan kategori tindak lanjut.',
    project_sales_link:'Diskusikan proyek serupa <span>↗</span>', project_sop_link:'Diskusikan proyek serupa <span>↗</span>', project_inventory_link:'Diskusikan proyek serupa <span>↗</span>',
    sample_note:'Visual portofolio merupakan contoh ilustratif. Data proyek yang ditampilkan bersifat fiktif dan dibuat hanya untuk demonstrasi.',
    process_label:'SEDERHANA & TRANSPARAN', process_title:'Proses yang jelas,<br><span>dari brief hingga selesai.</span>',
    process_1:'<b>01</b><span><strong>Kirim brief proyek</strong><small>Kirim file, tujuan, dan hasil yang diharapkan melalui chat.</small></span>',
    process_2:'<b>02</b><span><strong>Konfirmasi ruang lingkup</strong><small>Kita sepakati hasil kerja, tenggat waktu, dan harga.</small></span>',
    process_3:'<b>03</b><span><strong>Review & penyerahan</strong><small>Terima file akhir dengan revisi sesuai kesepakatan.</small></span>',
    contact_label:'PUNYA PROYEK YANG INGIN DIKERJAKAN?', contact_title:'Mari buat pekerjaan<br><span>berikutnya lebih mudah.</span>',
    contact_desc:'Punya proyek yang ingin dikerjakan? Kirim detailnya secara tertulis. Saya akan meninjau brief, mengonfirmasi ruang lingkup, dan membalas dengan langkah selanjutnya. Komunikasi dilakukan melalui chat dan pesan tertulis; tidak perlu telepon atau meeting langsung.',
    contact_button:'Kirim brief proyek <span>↗</span>', contact_note:'Komunikasi tertulis · Email atau chat · Tanpa telepon atau meeting',
    footer_services:'Pelaporan Excel · Visualisasi Data · Dokumentasi Teknis'
  },
  EN: {

    price_1_1_label:"Basic – Data Cleaning & Pivot", price_1_2_label:"Standard – Pivot & Dashboard", price_1_3_label:"Premium – Interactive Dashboard",
    price_2_1_label:"Basic – Simple SOP", price_2_2_label:"Standard – User Guide", price_2_3_label:"Premium – Technical Manual",
    price_3_1_label:"Basic – Up to 1,000 rows", price_3_2_label:"Standard – Up to 5,000 rows", price_3_3_label:"Premium – Up to 10,000 rows",
    output_heading_1:"Deliverables:", output_1_1:"Excel file (.xlsx).", output_1_2:"Pivot Tables and Pivot Charts.", output_1_3:"KPI summaries and data visualizations.", output_1_4:"Clean, well-structured report format.", output_1_5:"Up to 1–2 revision rounds, depending on the package.",
    output_heading_2:"Deliverables:", output_2_1:"Microsoft Word and PDF documents.", output_2_2:"Consistent heading structure.", output_2_3:"Tables and illustrations, when needed.", output_2_4:"Professional Indonesian-language writing.", output_2_5:"Revisions within the package limit.",
    output_heading_3:"Deliverables:", output_3_1:"Duplicate records are removed.", output_3_2:"Data formats are standardized.", output_3_3:"Blank values and anomalies are flagged.", output_3_4:"Final files and a work summary.",
    pricing_policy:"Pricing policy: revision limits, number of files, page/row limits, and data sources must be agreed upon upfront. Requests outside the agreed scope may incur additional fees.",

    price_heading_1:"Package Options", price_1_1_label:"Basic", price_1_1_amount:"Rp250,000", price_1_2_label:"Standard", price_1_2_amount:"Rp450,000", price_1_3_label:"Premium", price_1_3_amount:"Rp750,000",
    price_heading_2:"Package Options", price_2_1_label:"Basic", price_2_1_amount:"Rp250,000", price_2_2_label:"Standard", price_2_2_amount:"Rp450,000", price_2_3_label:"Premium", price_2_3_amount:"Rp800,000",
    price_heading_3:"Pricing by data volume", price_3_1_label:"Up to 1,000 rows", price_3_1_amount:"Rp150,000", price_3_2_label:"Up to 5,000 rows", price_3_2_amount:"Rp300,000", price_3_3_label:"Up to 10,000 rows", price_3_3_amount:"Rp500,000",
    service_excel_order:"Order this service on Fastwork <span aria-hidden=\"true\">↗</span>",
    fastwork_contact_button:"View my service on Fastwork <span aria-hidden=\"true\">↗</span>",
    nav_home:"Home", nav_about:"About", nav_services:"Services", nav_portfolio:"Portfolio", nav_brief:'Send a project brief <span>↗</span>',
    hero_eyebrow:'<span class="eyebrow-dot"></span> FREELANCE · REMOTE · PROJECT-BASED',
    hero_title:'Making data clear.<br><span>Making work simpler.</span>',
    hero_lead:'I help teams turn spreadsheets into useful insights and complex processes into clear, practical documentation.',
    hero_btn_work:'Explore my work <span>↗</span>', hero_btn_services:'Explore services <span>↓</span>',
    meta_jakarta:'Based in Jakarta, Indonesia', meta_remote:'Available for remote projects',
    art_clear:'Clear insights', art_raw:'From raw data', art_overview:'REPORT OVERVIEW', art_performance:'Performance <span>+18.6%</span>', art_structured:'Structured & reliable', art_reports:'Reports · Guides · SOPs',
    intro_label:'WHAT I DO', intro_title:'Thoughtful reporting and documentation<br class="desktop-only"> for better everyday decisions.',
    about_label:'A LITTLE ABOUT ME', about_title:'Organized information.<br><span>Better outcomes.</span>',
    about_desc:'I’m Devi, a Technical Writer with around three years of experience creating IT operations documentation. I also work with Microsoft Excel to organize data, build Pivot Table and Pivot Chart reports, and create practical dashboards. I enjoy making information easier to understand, use, and maintain.',
    expertise_excel:'Excel & Reporting', expertise_writing:'Technical Writing', expertise_data:'Data Preparation',
    expertise_excel_sub:'Pivot Tables · Charts · Dashboards', expertise_writing_sub:'SOP · User Guides · IT Documents', expertise_data_sub:'Cleaning · Formatting · Validation',
    services_label:'HOW I CAN HELP', services_title:'Services designed<br><span>around your workflow.</span>',
    services_desc:'Practical, clearly scoped support for your reporting and documentation needs.',
    service_excel_title:'Excel Dashboard<br>& Data Visualization', service_doc_title:'SOP, User Guide<br>& Technical Writing', service_data_title:'Data Cleaning<br>& Reporting',
    service_excel_desc:'Turn raw spreadsheets into clear summaries, KPI views, and interactive reports.',
    service_doc_desc:'Make processes and technical information clear, consistent, and easy to follow.',
    service_data_desc:'Prepare inconsistent data for reliable reporting and easier analysis.',
    service_excel_list:'<li>Pivot Tables & Pivot Charts</li><li>KPI and performance summaries</li><li>Clean, easy-to-use dashboards</li>',
    service_doc_list:'<li>Standard Operating Procedures</li><li>User manuals & work instructions</li><li>IT process documentation</li>',
    service_data_list:'<li>Duplicate and blank checks</li><li>Data formatting & standardization</li><li>Summary and quality notes</li>',
    service_excel_price:'Starting from <b>Rp250K</b>', service_doc_price:'Starting from <b>Rp250K</b>', service_data_price:'Starting from <b>Rp150K</b>',
    preview_link:'View preview ↗', download_excel:'Download Excel file ↓', download_pdf:'Download PDF ↓',
    project_sales_desc:'A synthetic-data dashboard featuring revenue, orders, units sold, monthly trends, category performance, and regional analysis.',
    project_sop_desc:'A sample server monitoring and initial incident handling SOP, including document control, roles, prerequisites, procedures, troubleshooting, KPIs, and compliance notes.',
    project_inventory_desc:'A server inventory dashboard showing asset management status, operating system distribution, and security agent connectivity.',
    sample_note:'Project previews and sample files are available to view or download. Data is synthetic for demonstration; the SOP is a sample and is not approved for operational use.',
    portfolio_label:'SELECTED WORK', portfolio_title:'Some things I’ve<br><span>worked on.</span>',
    portfolio_desc:'A selection of sample projects that demonstrate my approach to reporting and technical documentation.',
    project_sales_title:'Sales Performance Dashboard', project_sop_title:'IT Operations SOP', project_inventory_title:'IT Asset Inventory Report',
    project_sales_desc:'A sample dashboard concept that summarizes revenue, orders, and monthly performance using KPI cards and visual trends.',
    project_sop_desc:'A structured sample procedure with purpose, scope, prerequisites, steps, and troubleshooting notes.',
    project_inventory_desc:'A fictional inventory reporting example showing asset status, operating system distribution, and follow-up categories.',
    project_sales_link:'Discuss a similar project <span>↗</span>', project_sop_link:'Discuss a similar project <span>↗</span>', project_inventory_link:'Discuss a similar project <span>↗</span>',
    sample_note:'Portfolio visuals are illustrative sample concepts. Project data shown is fictional and created for demonstration.',
    process_label:'SIMPLE & TRANSPARENT', process_title:'A clear process,<br><span>from brief to delivery.</span>',
    process_1:'<b>01</b><span><strong>Share your brief</strong><small>Send your files, goals, and expected output via chat.</small></span>',
    process_2:'<b>02</b><span><strong>Confirm the scope</strong><small>We agree on deliverables, timeline, and pricing.</small></span>',
    process_3:'<b>03</b><span><strong>Review & delivery</strong><small>Receive your files with agreed revisions included.</small></span>',
    contact_label:'HAVE A PROJECT IN MIND?', contact_title:'Let’s make your<br><span>next task simpler.</span>',
    contact_desc:'Have a project in mind? Send the details in writing and I’ll review your brief, confirm the scope, and reply with the next steps. I work through chat and written messages; no phone calls or live meetings are required.',
    contact_button:'Send a project brief <span>↗</span>', contact_note:'Written communication only · Email or chat · No calls or meetings',
    footer_services:'Excel Reporting · Data Visualization · Technical Documentation'
  }
};

function setLanguage(language) {
  const dict = translations[language] || translations.EN;
  document.documentElement.lang = language.toLowerCase();
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  document.querySelectorAll(".lang-option").forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  try { localStorage.setItem("devi-portfolio-language", language); } catch (e) {}
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".lang-option");
  if (!button) return;
  event.preventDefault();
  setLanguage(button.dataset.lang);
});

let savedLanguage = "ID";
try {
  const storedLanguage = localStorage.getItem("devi-portfolio-language");
  if (storedLanguage === "ID" || storedLanguage === "EN") savedLanguage = storedLanguage;
} catch (e) {}
setLanguage(savedLanguage);

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
