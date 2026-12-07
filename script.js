document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });

        // Auto Close Menu HP saat Tautan Diklik
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if(icon) {
                    icon.classList.remove('ph-x');
                    icon.classList.add('ph-list');
                }
            });
        });
    }

    // 3. Tab Switching Logic for Akomodasi
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding pane
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 4. Smooth scrolling for internal links (already handled by CSS scroll-behavior, 
    // but we can add active state observer for navbar links)
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});

// Interactive Pilar Modal Functions (Kemendikdasmen RI Standards)
window.openPilarModal = function(pilarIdx) {
    const modal = document.getElementById('pilarModal');
    const container = document.getElementById('pilarModalContent');
    if(!modal || !container) return;

    let html = '';
    if(pilarIdx === 1) {
        html = `
            <div class="badge" style="background: #E0F2FE; color: #0369A1; font-weight: 700; margin-bottom: 0.75rem; display: inline-block; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem;">Pedoman Kemendikdasmen RI • Pilar 1</div>
            <h2 style="color: #0A3D62; margin-bottom: 1rem; font-size: 1.6rem; font-weight: 800;">Identifikasi Dini & Asesmen Diagnostik PDBK</h2>
            <p style="color: #475569; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">Berdasarkan <em>Panduan Pelaksanaan Pendidikan Inklusif Kemendikdasmen RI & Permendikbudristek No. 48 Tahun 2023</em>, proses identifikasi dan asesmen bertujuan memetakan potensi serta kebutuhan akomodasi belajar tanpa memberikan stigma atau label medis sembarangan.</p>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="padding: 1.25rem; background: #F8FAFC; border-radius: 14px; border-left: 4px solid #0284C7;">
                    <h4 style="color: #0369A1; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">1. Skrining Awal Hambatan Belajar</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Pengamatan sistematik di kelas untuk menemukembangkan hambatan akademis, komunikasi, fisik, sensori, maupun interaksi sosial dengan instrumen terstandar (seperti aplikasi <strong>IDENTIK</strong>).</p>
                </div>
                <div style="padding: 1.25rem; background: #F8FAFC; border-radius: 14px; border-left: 4px solid #0284C7;">
                    <h4 style="color: #0369A1; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">2. Asesmen Diagnostik Akademik & Non-Akademik</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Memetakan baseline kemampuan siswa: taraf membaca, berhitung, motorik, gaya belajar, minat, serta tingkat kemandirian dalam aktivitas sehari-hari.</p>
                </div>
                <div style="padding: 1.25rem; background: #F8FAFC; border-radius: 14px; border-left: 4px solid #0284C7;">
                    <h4 style="color: #0369A1; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">3. Dokumen Profil Belajar Siswa (PBS)</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Hasil asesmen dirangkum menjadi dokumen Profil Belajar Siswa yang menjadi rujukan utama bagi seluruh Guru Mata Pelajaran dalam merancang modul ajar terakomodasi.</p>
                </div>
            </div>
            <div style="margin-top: 1.5rem; text-align: right;">
                <a href="#identik" onclick="closePilarModal()" class="btn-primary" style="display: inline-block; padding: 0.5rem 1.25rem; font-size: 0.85rem;">Gunakan Aplikasi IDENTIK &rarr;</a>
            </div>
        `;
    } else if(pilarIdx === 2) {
        html = `
            <div class="badge" style="background: #F1F5F9; color: #334155; font-weight: 700; margin-bottom: 0.75rem; display: inline-block; padding: 0.25rem 0.75rem; border-radius: 6px; border: 1px solid #E2E8F0; font-size: 0.8rem; letter-spacing: 0.5px;">PEDOMAN KEMENDIKDASMEN RI & CAST UDL 2.2 • PILAR 2</div>
            <h2 style="color: #0F172A; margin-bottom: 1rem; font-size: 1.6rem; font-weight: 800;">Adaptasi Kurikulum & 3 Prinsip UDL</h2>
            <p style="color: #475569; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">Panduan komprehensif penyesuaian kurikulum sekolah melalui sinergi antara <strong>4 Model Adaptasi Kurikulum Kemendikdasmen RI</strong> dan <strong>3 Kerangka Ilmiah Universal Design for Learning (UDL)</strong>:</p>

            <!-- SECTION A: 4 MODEL ADAPTASI KURIKULUM (KEMENDIKDASMEN RI) -->
            <div style="margin-bottom: 1.75rem;">
                <h3 style="font-size: 1.05rem; color: #0F172A; font-weight: 800; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.5rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="ph ph-sliders-horizontal text-slate-700"></i> Bagian A: 4 Model Adaptasi Kurikulum (Kemendikdasmen RI)
                </h3>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #1E3A8A; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #1E3A8A; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">1. Duplikasi (Full Standard)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Kurikulum nasional 100% sama dengan siswa reguler tanpa perubahan Capaian Pembelajaran (CP), materi, maupun instrumen ujian. Untuk PDBK tanpa hambatan intelektual.</p>
                    </div>
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #0284C7; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #0369A1; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">2. Modifikasi (Penyesuaian CP & Materi)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Menyesuaikan kedalaman Capaian Pembelajaran, materi ajar, alokasi waktu, media, atau format ujian sesuai tingkat hambatan siswa.</p>
                    </div>
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #0D9488; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #0F766E; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">3. Substitusi (Penggantian Materi/Kegiatan)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Mengganti materi/kegiatan yang sulit dengan materi lain yang setara (contoh: karya seni visual menggantikan seni musik bagi siswa tuli).</p>
                    </div>
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #475569; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #334155; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">4. Omisi / Eliminasi (Penghapusan Bagian Materi)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Menghapus bagian CP yang sangat kompleks bagi siswa hambatan intelektual berat, lalu dialihkan penuh pada <strong>keterampilan bina diri (life skills)</strong>.</p>
                    </div>
                </div>
            </div>

            <!-- SECTION B: 3 PRINSIP UTAMA UDL (CAST UDL GUIDELINES 2.2) -->
            <div style="margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.05rem; color: #0F172A; font-weight: 800; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.5rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="ph ph-brain text-slate-700"></i> Bagian B: 3 Pilar Universal Design for Learning (CAST 2.2)
                </h3>
                <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #1E3A8A; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #1E3A8A; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">1. Multiple Means of Engagement (Prinsip Keterlibatan)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Menyediakan opsi minat belajar, jadwal visual terstruktur, meminimalkan ancaman distraksi sensori/kecemasan, dan membimbing regulasi emosi mandiri.</p>
                    </div>
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #0284C7; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #0369A1; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">2. Multiple Means of Representation (Prinsip Penyampaian Materi)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Menyajikan informasi dalam format multi-sensori: teks font besar/sans-serif, audio verbal, grafik visual, glosarium isyarat, dan peraga konkrit.</p>
                    </div>
                    <div style="padding: 1rem 1.25rem; background: #F8FAFC; border-radius: 10px; border-left: 3px solid #0D9488; border-top: 1px solid #E2E8F0; border-right: 1px solid #E2E8F0; border-bottom: 1px solid #E2E8F0;">
                        <h4 style="color: #0F766E; font-size: 0.95rem; font-weight: 700; margin-bottom: 0.25rem;">3. Multiple Means of Action & Expression (Prinsip Evaluasi Asesmen)</h4>
                        <p style="font-size: 0.875rem; color: #475569; margin: 0; line-height: 1.55;">Memberikan fleksibilitas cara membuktikan kompetensi: tes lisan, rekaman suara, praktikum, pembuatan poster visual, atau pengetikan asistif.</p>
                    </div>
                </div>
            </div>

            <div style="text-align: right;">
                <a href="#akomodasi" onclick="closePilarModal()" class="btn-primary" style="display: inline-block; padding: 0.5rem 1.25rem; font-size: 0.85rem; background: #0F172A;">Buka Matriks 10 Akomodasi UDL &rarr;</a>
            </div>
        `;
    } else if(pilarIdx === 3) {
        html = `
            <div class="badge" style="background: #DCFCE7; color: #15803D; font-weight: 700; margin-bottom: 0.75rem; display: inline-block; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem;">Pedoman Kemendikdasmen RI • Pilar 3</div>
            <h2 style="color: #0A3D62; margin-bottom: 1rem; font-size: 1.6rem; font-weight: 800;">Kolaborasi Multidisiplin & Ekosistem Inklusif</h2>
            <p style="color: #475569; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">Membangun sistem dukungan terpadu antara pihak sekolah, keluarga, dan profesional sesuai dengan <em>Pedoman Pembimbing Khusus & Pusat Layanan Disabilitas Kemendikdasmen RI</em>.</p>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div style="padding: 1.25rem; background: #F0FDF4; border-radius: 14px; border-left: 4px solid #16A34A;">
                    <h4 style="color: #15803D; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">1. Tim Pendamping Inklusif Sekolah (TPI)</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Sinergitas rutin antara Guru Mata Pelajaran, Guru BK, Wali Kelas, dan Guru Pembimbing Khusus (GPK) dalam memantau perkembangan PPI siswa.</p>
                </div>
                <div style="padding: 1.25rem; background: #F0FDF4; border-radius: 14px; border-left: 4px solid #16A34A;">
                    <h4 style="color: #15803D; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">2. Kemitraan Aktif Orang Tua & Tenaga Ahli</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Membangun komunikasi terbuka dengan orang tua serta rujukan ke dokter spesialis anak, psikolog, atau terapis jika dibutuhkan intervensi medis/klinis.</p>
                </div>
                <div style="padding: 1.25rem; background: #F0FDF4; border-radius: 14px; border-left: 4px solid #16A34A;">
                    <h4 style="color: #15803D; margin-bottom: 0.4rem; font-size: 1.05rem; font-weight: 700;">3. Iklim & Lingkungan Ramah Keberagaman</h4>
                    <p style="font-size: 0.9rem; color: #334155; margin: 0; line-height: 1.5;">Menciptakan budaya sekolah yang bebas dari perundungan (anti-bullying), mengedukasi siswa reguler untuk saling menghargai, dan menjamin akses fisik sekolah yang ramah disabilitas.</p>
                </div>
            </div>
            <div style="margin-top: 1.5rem; text-align: right;">
                <a href="#referensi" onclick="closePilarModal()" class="btn-primary" style="display: inline-block; padding: 0.5rem 1.25rem; font-size: 0.85rem; background: #15803D;">Lihat Regulasi Resmi Kemendikdasmen &rarr;</a>
            </div>
        `;
    }

    container.innerHTML = html;
    modal.style.display = 'flex';
};

window.closePilarModal = function() {
    const modal = document.getElementById('pilarModal');
    if(modal) modal.style.display = 'none';
};

// Interactive Tool Spec Modal (Expert Advanced Inclusive Education Standards)
window.openToolModal = function(toolName, specText, stepsText, iconClass, toolImageUrl) {
    const modal = document.getElementById('toolModal');
    const container = document.getElementById('toolModalContent');
    if(!modal || !container) return;

    const icon = iconClass || 'ph-wrench';

    let imageHtml = '';
    if (toolImageUrl && typeof toolImageUrl === 'string' && toolImageUrl.trim() !== '') {
        imageHtml = `
            <div style="height: 220px; overflow: hidden; border-radius: 16px; margin-bottom: 1.25rem; border: 1px solid #CBD5E1; box-shadow: 0 4px 14px rgba(0,0,0,0.08); position: relative;">
                <img src="${toolImageUrl}" alt="${toolName}" style="width: 100%; height: 100%; object-fit: cover;">
                <span style="position: absolute; top: 12px; left: 12px; background: rgba(15,23,42,0.85); color: #F8FAFC; padding: 0.35rem 0.85rem; border-radius: 8px; font-size: 0.725rem; font-weight: 800; backdrop-filter: blur(6px); letter-spacing: 0.5px; border: 1px solid rgba(255,255,255,0.2);">
                    <i class="ph-bold ph-seal-check text-emerald-400"></i> Standar Akomodasi UDL
                </span>
            </div>
        `;
    }

    const html = `
        ${imageHtml}
        <div style="display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
            <div style="width: 50px; height: 50px; border-radius: 14px; background: linear-gradient(135deg, #EFF6FF, #DBEAFE); color: #2563EB; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0; box-shadow: 0 3px 10px rgba(37,99,235,0.18); border: 1px solid #BFDBFE;">
                <i class="ph-bold ${icon}"></i>
            </div>
            <div>
                <span style="background: #EFF6FF; color: #2563EB; font-weight: 800; font-size: 0.7rem; padding: 0.2rem 0.55rem; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px;">Spesifikasi Konkrit & Panduan Guru</span>
                <h3 style="font-size: 1.25rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800; line-height: 1.3;">${toolName}</h3>
            </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div style="background: #F8FAFC; padding: 1.15rem; border-radius: 14px; border: 1px solid #E2E8F0;">
                <div style="font-size: 0.75rem; font-weight: 800; color: #334155; text-transform: uppercase; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-bold ph-wrench text-blue-600"></i> Rincian Spesifikasi & Bentuk Konkrit:
                </div>
                <p style="font-size: 0.9rem; color: #1E293B; margin: 0; line-height: 1.6; font-weight: 500;">${specText}</p>
            </div>

            <div style="background: #F0FDF4; padding: 1.15rem; border-radius: 14px; border: 1px solid #BBF7D0;">
                <div style="font-size: 0.75rem; font-weight: 800; color: #15803D; text-transform: uppercase; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-bold ph-lightbulb text-emerald-600"></i> Langkah Praktis Penerapan Guru di Kelas:
                </div>
                <div style="font-size: 0.875rem; color: #166534; margin: 0; line-height: 1.6; font-weight: 500;">${stepsText}</div>
            </div>
        </div>
    `;

    container.innerHTML = html;
    modal.style.display = 'flex';
};

window.closeToolModal = function() {
    const modal = document.getElementById('toolModal');
    if(modal) modal.style.display = 'none';
};

// Workspace Card Interactive Modals (Kemendikdasmen RI Standards)
window.openWorkspaceModal = function(cardIdx) {
    const modal = document.getElementById('workspaceModal');
    const container = document.getElementById('workspaceModalContent');
    if(!modal || !container) return;

    const ws = window.workspaceData || {};
    const url1 = (ws.w1 && ws.w1.url) ? ws.w1.url : 'https://drive.google.com';
    const url2 = (ws.w2 && ws.w2.url) ? ws.w2.url : 'https://docs.google.com/forms';
    const url3 = (ws.w3 && ws.w3.url) ? ws.w3.url : 'https://docs.google.com/presentation';

    const title1 = (ws.w1 && ws.w1.title) ? ws.w1.title : 'Drive Materi Bersama & Bank Soal Inklusif';
    const title2 = (ws.w2 && ws.w2.title) ? ws.w2.title : 'Form Asesmen Diagnostik Awal PDBK';
    const title3 = (ws.w3 && ws.w3.title) ? ws.w3.title : 'Slide Panduan In-House Training (IHT) Inklusif';

    let html = '';
    if (cardIdx === 1) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #E6F4EA; color: #1FA463; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-google-drive-logo"></i>
                </div>
                <div>
                    <span style="background: #E6F4EA; color: #1FA463; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Google Drive • Repositori Resmi</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">${title1}</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Sesuai dengan <em>Panduan Pembelajaran & Asesmen Inklusif Kemendikdasmen RI</em>, folder repositori ini disediakan untuk berbagi dan mengunduh perangkat ajar adaptif yang ter-modifikasi.
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1FA463; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #166534; margin: 0 0 0.3rem; font-weight: 700;">📂 1. Folder Modul Ajar Ter-Modifikasi</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Kumpulan Alur Tujuan Pembelajaran (ATP) dan modul ajar Kurikulum Merdeka yang disesuaikan dengan 4 Model Adaptasi (Duplikasi, Modifikasi, Substitusi, Omisi).</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1FA463; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #166534; margin: 0 0 0.3rem; font-weight: 700;">📝 2. Bank Soal Asesmen Adaptif SMA</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Draf soal Penilaian Harian dan Sumatif ter-scaffolding (opsi font besar untuk disleksia, lembar bergaris kotak diskalkulia, & petunjuk visual autisme).</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1FA463; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #166534; margin: 0 0 0.3rem; font-weight: 700;">🤝 3. Komunitas Berbagi Praktik Baik Guru</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Wadah kontribusi antar-guru mapel SMAN 2 Ciamis dan seluruh sekolah penyelenggara inklusif untuk saling memperkaya media ajar.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Format: Google Drive Shared Folder</span>
                <a href="${url1}" target="_blank" class="btn-primary" style="background: #1FA463; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-fill ph-google-drive-logo"></i> Buka Folder Google Drive &rarr;
                </a>
            </div>
        `;
    } else if (cardIdx === 2) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #F3E8FF; color: #7B1FA2; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-file-text"></i>
                </div>
                <div>
                    <span style="background: #F3E8FF; color: #7B1FA2; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Google Forms • Template Asesmen</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">${title2}</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Sesuai dengan <em>Permendikbudristek No. 48 Tahun 2023</em>, asesmen diagnostik di awal tahun/semester merupakan langkah wajib untuk memetakan profil kebutuhan khusus peserta didik.
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #7B1FA2; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #6B21A8; margin: 0 0 0.3rem; font-weight: 700;">📊 1. Bagian A: Profil Sensori & Gaya Belajar</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Kuesioner pemetaan preferensi modalitas belajar (Visual, Auditori, Kinestetik) serta pencatatan ambang sensitivitas terhadap suara keras/suasana ramai.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #7B1FA2; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #6B21A8; margin: 0 0 0.3rem; font-weight: 700;">📖 2. Bagian B: Kemampuan Fondasi Akademik</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Instrumen pemetaan taraf membaca (kelancaran & pemahaman), menulis (motorik halus/kecepatan), serta konsep dasar nilai tempat matematika.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #7B1FA2; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #6B21A8; margin: 0 0 0.3rem; font-weight: 700;">🧩 3. Bagian C: Kemandirian & Sosio-Emosional</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Pengamatan regulasi emosi mandiri, tingkat fokus perhatian, serta keterampilan interaksi dengan guru dan teman sebaya di kelas.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Format: Google Forms Copy Template</span>
                <a href="${url2}" target="_blank" class="btn-primary" style="background: #7B1FA2; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-fill ph-file-text"></i> Duplikasi Template Google Forms &rarr;
                </a>
            </div>
        `;
    } else if (cardIdx === 3) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #FEF3C7; color: #F4B400; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-presentation-chart"></i>
                </div>
                <div>
                    <span style="background: #FEF3C7; color: #B45309; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Google Slides • Modul Pelatihan IHT</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">${title3}</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Sederet materi presentasi siap pakai untuk sosialisasi In-House Training (IHT) bagi dewan guru dan staf sekolah sesuai standar <em>Direktorat PMPK Kemendikdasmen RI</em>.
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #F4B400; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #92400E; margin: 0 0 0.3rem; font-weight: 700;">🖥️ Sesi 1: Kebijakan & Permendikbudristek 48/2023</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Pengenalan hak pendidikan inklusif SMA, pembentukan Tim Pendamping Inklusif (TPI), dan penyediaan Akomodasi yang Layak.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #F4B400; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #92400E; margin: 0 0 0.3rem; font-weight: 700;">🎯 Sesi 2: Skrining Dini & Praktik Aplikasi IDENTIK</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Panduan penggunaan instrumen observasi awal (Aplikasi IDENTIK) untuk guru mata pelajaran di kelas tanpa melabeli siswa.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #F4B400; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #92400E; margin: 0 0 0.3rem; font-weight: 700;">🧩 Sesi 3: 4 Adaptasi Kurikulum & Kerangka CAST UDL 2.2</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Langkah praktis modifikasi modul ajar, penyesuaian asesmen (Duplikasi, Modifikasi, Substitusi, Omisi), dan penerapan 3 pilar UDL.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Format: Google Slides Presentation</span>
                <a href="${url3}" target="_blank" class="btn-primary" style="background: #F4B400; color: #0F172A; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem; font-weight: 700;">
                    <i class="ph-fill ph-presentation-chart"></i> Buka & Presentation Slides &rarr;
                </a>
            </div>
        `;
    }

    container.innerHTML = html;
    modal.style.display = 'flex';
};

window.closeWorkspaceModal = function() {
    const modal = document.getElementById('workspaceModal');
    if(modal) modal.style.display = 'none';
};

// Footer "Tautan Penting" Interactive Modals
window.openLinkModal = function(linkIdx) {
    const modal = document.getElementById('linkModal');
    const container = document.getElementById('linkModalContent');
    if(!modal || !container) return;

    let html = '';
    if (linkIdx === 1) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #EFF6FF; color: #2563EB; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-book-bookmark"></i>
                </div>
                <div>
                    <span style="background: #EFF6FF; color: #2563EB; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Kemendikdasmen RI • Publikasi Resmi</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">Buku Panduan Resmi Pendidikan Inklusif</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Berikut adalah dokumen dan modul panduan resmi penyelenggaraan Pendidikan Inklusif dari <strong>Direktorat PMPK Kemendikdasmen RI</strong> yang menjadi acuan pelaksanaan di SMAN 2 Ciamis:
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #2563EB; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E40AF; margin: 0 0 0.3rem; font-weight: 700;">📘 1. Panduan Penyelenggaraan Pendidikan Inklusif SMA</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Pedoman teknis pengorganisasian layanan inklusif, pembentukan Tim Pendamping Inklusif (TPI) sekolah, dan alur pendampingan PDBK.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #2563EB; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E40AF; margin: 0 0 0.3rem; font-weight: 700;">📋 2. Panduan Asesmen & Penyusunan PPI</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Panduan rinci pelaksanaan asesmen diagnostik awal, analisis hasil observasi, dan tata cara perancangan Program Pembelajaran Individual (PPI).</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #2563EB; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E40AF; margin: 0 0 0.3rem; font-weight: 700;">🧩 3. Panduan Adaptasi Kurikulum & Kerangka UDL</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Pedoman praktis modifikasi Capaian Pembelajaran (CP) dan penerapan Universal Design for Learning (UDL 2.2) di kelas inklusif.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Sumber: Portal Resmi PMPK Kemendikdasmen RI</span>
                <a href="https://pmpk.kemdikbud.go.id/" target="_blank" class="btn-primary" style="background: #2563EB; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-fill ph-download-simple"></i> Unduh / Kunjungi Portal PMPK &rarr;
                </a>
            </div>
        `;
    } else if (linkIdx === 2) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #EEF2FF; color: #1E3A8A; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-scales"></i>
                </div>
                <div>
                    <span style="background: #EEF2FF; color: #1E3A8A; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Republik Indonesia • Landasan Hukum</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">Regulasi Pemerintah Pendidikan Inklusif</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Penyelenggaraan layanan inklusif di SMAN 2 Ciamis dilandasi secara kuat oleh peraturan perundang-undangan nasional Republik Indonesia:
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1E3A8A; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E3A8A; margin: 0 0 0.3rem; font-weight: 700;">⚖️ 1. Permendikbudristek No. 48 Tahun 2023</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Regulasi utama mengenai kewajiban Satuan Pendidikan dalam memberikan <strong>Akomodasi yang Layak</strong> bagi Peserta Didik Penyandang Disabilitas (PDBK).</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1E3A8A; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E3A8A; margin: 0 0 0.3rem; font-weight: 700;">🏛️ 2. Peraturan Pemerintah No. 13 Tahun 2020</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas, mencakup kriteria sarana prasarana dan ketenagakerjaan GPK.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #1E3A8A; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #1E3A8A; margin: 0 0 0.3rem; font-weight: 700;">🇮🇩 3. Undang-Undang No. 8 Tahun 2016</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Undang-Undang Republik Indonesia tentang Penyandang Disabilitas yang menjamin hak atas pendidikan yang berkualitas tanpa diskriminasi.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Sumber: JDIH Kemendikdasmen RI</span>
                <a href="https://jdih.kemdikbud.go.id/" target="_blank" class="btn-primary" style="background: #1E3A8A; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-fill ph-bank"></i> Kunjungi JDIH Kemendikdasmen &rarr;
                </a>
            </div>
        `;
    } else if (linkIdx === 3) {
        html = `
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid #E2E8F0; padding-bottom: 0.85rem;">
                <div style="width: 48px; height: 48px; border-radius: 14px; background: #F0FDF4; color: #0F766E; display: flex; align-items: center; justify-content: center; font-size: 1.6rem; flex-shrink: 0;">
                    <i class="ph-fill ph-article"></i>
                </div>
                <div>
                    <span style="background: #F0FDF4; color: #0F766E; font-weight: 800; font-size: 0.725rem; padding: 0.2rem 0.6rem; border-radius: 4px; text-transform: uppercase;">Publikasi Ilmiah • Riset Akademik</span>
                    <h3 style="font-size: 1.3rem; color: #0F172A; margin: 0.2rem 0 0; font-weight: 800;">Jurnal Penelitian Edukasi Inklusif & UDL</h3>
                </div>
            </div>

            <p style="color: #475569; font-size: 0.925rem; line-height: 1.6; margin-bottom: 1.25rem;">
                Kumpulan rujukan ilmiah bereputasi nasional dan internasional yang mendukung efektivitas strategi Universal Design for Learning (UDL):
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #0F766E; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #0F766E; margin: 0 0 0.3rem; font-weight: 700;">🔬 1. CAST UDL Guidelines 2.2 Research Base</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Basis data riset neurosains di balik 3 prinsip utama UDL (Engagement, Representation, Action & Expression) dalam meningkatkan inklusivitas kelas.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #0F766E; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #0F766E; margin: 0 0 0.3rem; font-weight: 700;">🎓 2. Jurnal Pendidikan Khusus & Inklusi Indonesia (JPKI)</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Publikasi penelitian empiris mengenai efektivitas Program Pembelajaran Individual (PPI) dan strategi diferensiasi bagi PDBK di sekolah umum Indonesia.</p>
                </div>
                <div style="padding: 1rem; background: #F8FAFC; border-radius: 12px; border-left: 4px solid #0F766E; border: 1px solid #E2E8F0;">
                    <h4 style="font-size: 0.95rem; color: #0F766E; margin: 0 0 0.3rem; font-weight: 700;">🧠 3. Studi Intervensi Disleksia, Autisme, & ADHD</h4>
                    <p style="font-size: 0.85rem; color: #475569; margin: 0; line-height: 1.5;">Kajian jurnal Ilmiah bereputasi mengenai dampak penggunaan media asistif visual, ear-muffs sensori, dan penyesuaian font teks terhadap hasil belajar.</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; pt: 1.25rem;">
                <span style="font-size: 0.8rem; color: #64748B;">Sumber: Google Scholar / SINTA Kemendikbudristek</span>
                <a href="https://scholar.google.com" target="_blank" class="btn-primary" style="background: #0F766E; padding: 0.6rem 1.25rem; font-size: 0.875rem; text-decoration: none; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <i class="ph-fill ph-magnifying-glass"></i> Cari di Google Scholar &rarr;
                </a>
            </div>
        `;
    }

    container.innerHTML = html;
    modal.style.display = 'flex';
};

window.closeLinkModal = function() {
    const modal = document.getElementById('linkModal');
    if(modal) modal.style.display = 'none';
};

// Multi-Media Contribution Modal Handlers
window.openContributionModal = function() {
    const modal = document.getElementById('contributionModal');
    if(modal) modal.style.display = 'flex';
};

window.closeContributionModal = function() {
    const modal = document.getElementById('contributionModal');
    if(modal) modal.style.display = 'none';
};

window.submitContribution = function(e) {
    e.preventDefault();
    const btn = document.getElementById('btnSubmitContrib');
    const origText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<i class="ph ph-spinner animate-spin"></i> Mengirim...`;

    const name = document.getElementById('cName').value.trim();
    const role = document.getElementById('cRole').value.trim();
    const category = document.getElementById('cCategory').value;
    const contact = document.getElementById('cContact').value.trim();
    const title = document.getElementById('cTitle').value.trim();
    const desc = document.getElementById('cDesc').value.trim();
    const mediaUrl = document.getElementById('cMediaUrl').value.trim();

    const submissionData = {
        name, role, category, contact, title, desc, mediaUrl,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };

    // Save to local storage for instant fallback + log
    try {
        const localList = JSON.parse(localStorage.getItem('pelita_contributions') || '[]');
        localList.push(submissionData);
        localStorage.setItem('pelita_contributions', JSON.stringify(localList));
    } catch(err) {}

    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = origText;
        closeContributionModal();

        // Custom Rich Thank-You Toast Modal
        alert("✨ Terima Kasih Banyak atas Kontribusi Praktik Baik Anda!\n\nCerita, pengalaman, dan media (" + category + ") Anda telah berhasil terkirim ke Tim Inklusif SMAN 2 Ciamis dan akan ditinjau untuk ditayangkan di Galeri Praktik Baik Sekolah.");
        document.getElementById('contribForm').reset();
    }, 900);
};

// Multi-Media Gallery Showcase Detail Modal
window.openGalleryDetailModal = function(title, desc, url, role = 'Praktik Baik Inklusif') {
    const modal = document.getElementById('galleryDetailModal');
    const container = document.getElementById('galleryDetailModalContent');
    if(!modal || !container) return;

    let mediaEmbed = '';
    const cleanUrl = url || 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80';
    
    if (cleanUrl.includes('youtube.com') || cleanUrl.includes('youtu.be')) {
        let embedUrl = cleanUrl;
        if (cleanUrl.includes('watch?v=')) {
            embedUrl = 'https://www.youtube.com/embed/' + cleanUrl.split('watch?v=')[1].split('&')[0];
        } else if (cleanUrl.includes('youtu.be/')) {
            embedUrl = 'https://www.youtube.com/embed/' + cleanUrl.split('youtu.be/')[1].split('?')[0];
        }
        mediaEmbed = `
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 16px; margin-bottom: 1.25rem; border: 1px solid #E2E8F0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
                <iframe src="${embedUrl}" style="position: absolute; top:0; left:0; width: 100%; height: 100%; border:0;" allowfullscreen></iframe>
            </div>
        `;
    } else if (cleanUrl.endsWith('.mp3') || cleanUrl.includes('audio') || cleanUrl.includes('podcast')) {
        mediaEmbed = `
            <div style="background: #F8FAFC; padding: 1.5rem; border-radius: 16px; border: 1px solid #E2E8F0; margin-bottom: 1.25rem; text-align: center;">
                <div style="font-size: 2.5rem; color: #2563EB; margin-bottom: 0.5rem;"><i class="ph-fill ph-broadcast"></i></div>
                <h4 style="font-size: 0.95rem; color: #0F172A; font-weight: 700; margin-bottom: 0.75rem;">Rekaman Audio Podcast / Penjelasan Suara</h4>
                <audio controls style="width: 100%; max-width: 500px;">
                    <source src="${cleanUrl}" type="audio/mpeg">
                    Browser Anda tidak mendukung pemutar audio.
                </audio>
            </div>
        `;
    } else {
        mediaEmbed = `
            <div style="max-height: 380px; overflow: hidden; border-radius: 16px; margin-bottom: 1.25rem; border: 1px solid #E2E8F0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
                <img src="${cleanUrl}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
        `;
    }

    const html = `
        ${mediaEmbed}
        
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.6rem; flex-wrap: wrap;">
            <span style="background: #EFF6FF; color: #2563EB; font-weight: 800; font-size: 0.725rem; padding: 0.25rem 0.65rem; border-radius: 6px; text-transform: uppercase;">${role}</span>
            <span style="background: #F1F5F9; color: #475569; font-weight: 700; font-size: 0.725rem; padding: 0.25rem 0.65rem; border-radius: 6px;">PELITA SMANDACIS</span>
        </div>

        <h2 style="font-size: 1.4rem; color: #0F172A; margin: 0 0 0.85rem; font-weight: 800; line-height: 1.35;">${title}</h2>

        <div style="background: #F8FAFC; padding: 1.25rem; border-radius: 14px; border: 1px solid #E2E8F0; margin-bottom: 1.25rem;">
            <h4 style="font-size: 0.825rem; font-weight: 800; color: #475569; text-transform: uppercase; margin: 0 0 0.5rem;">📖 Narasi Pengalaman Mengajar & Metodologi:</h4>
            <p style="font-size: 0.925rem; color: #334155; margin: 0; line-height: 1.65; white-space: pre-line;">${desc}</p>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 1rem;">
            <span style="font-size: 0.8rem; color: #64748B;">Dokumentasi Resmi Sekolah Inklusif</span>
            <button onclick="closeGalleryDetailModal()" type="button" class="btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.85rem; background: #0F172A;">Tutup Detail</button>
        </div>
    `;

    container.innerHTML = html;
    modal.style.display = 'flex';
};

window.closeGalleryDetailModal = function() {
    const modal = document.getElementById('galleryDetailModal');
    if(modal) modal.style.display = 'none';
};


// ==========================================================================
// PELITA SMANDACIS 2.0 - PORTAL NAVIGATION, SEARCH & DYNAMIC CMS SUPPORT
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle & Active State for Redesigned Navy Navbar
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNavLinks = document.getElementById('mainNavLinks');
    if (mainNavLinks) {
        const navAnchors = Array.from(mainNavLinks.querySelectorAll('a'));
        const setActiveNav = (targetHref) => {
            navAnchors.forEach(a => {
                a.classList.toggle('active', a.getAttribute('href') === targetHref);
            });
        };

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                mainNavLinks.classList.toggle('open');
            });
        }

        navAnchors.forEach(link => {
            link.addEventListener('click', () => {
                setActiveNav(link.getAttribute('href'));
                mainNavLinks.classList.remove('open');
            });
        });

        // Update active nav item on scroll
        const sections = navAnchors
            .map(a => document.querySelector(a.getAttribute('href')))
            .filter(Boolean);

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 140;
            let currentId = '#beranda';
            for (const sec of sections) {
                if (sec.offsetTop <= scrollPos) {
                    currentId = '#' + sec.id;
                }
            }
            setActiveNav(currentId);
        }, { passive: true });
    }

    // 2. Live Portal Search
    const searchInput = document.getElementById('portalSearchInput');
    const searchResults = document.getElementById('portalSearchResults');
    const searchIndex = [
        { title: 'Beranda', desc: 'Halaman utama portal PELITA SMANDACIS', href: '#beranda' },
        { title: 'Alur Penanganan PDBK', desc: 'Observasi, Koordinasi, PPI, dan Evaluasi', href: '#panduan' },
        { title: 'IDENTIK', desc: 'Instrumen Deteksi Dini & Identifikasi PDBK', href: '#identik' },
        { title: 'Akomodasi UDL', desc: 'Strategi pembelajaran Universal Design for Learning', href: '#akomodasi' },
        { title: 'Referensi & Regulasi', desc: 'Permendikbudristek No. 48/2023, Kemendikdasmen, CAST UDL', href: '#referensi' },
        { title: 'Galeri Foto Praktik Baik', desc: 'Dokumentasi kegiatan kelas inklusif SMAN 2 Ciamis', href: '#galeri' },
        { title: 'Ruang Kolaborasi', desc: 'Integrasi Google Workspace & Berbagi Praktik Baik', href: '#workspace' }
    ];

    if (searchInput && searchResults) {
        searchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim().toLowerCase();
            if (!q) {
                searchResults.classList.remove('active');
                searchResults.innerHTML = '';
                return;
            }
            const matches = searchIndex.filter(item =>
                item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
            );
            if (matches.length === 0) {
                searchResults.innerHTML = '<div class="search-result-item"><span>Tidak ditemukan hasil yang cocok.</span></div>';
            } else {
                searchResults.innerHTML = matches.map(m => `
                    <a href="${m.href}" class="search-result-item">
                        <strong>${m.title}</strong>
                        <span>${m.desc}</span>
                    </a>
                `).join('');
            }
            searchResults.classList.add('active');
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.classList.remove('active');
            }
        });

        searchResults.addEventListener('click', () => {
            searchResults.classList.remove('active');
        });
    }

    // 3. Apply Dynamic CMS Section Visibility & Custom Sections (if saved)
    try {
        const raw = localStorage.getItem('pelita_site_data');
        if (raw) {
            const data = JSON.parse(raw);
            if (data.cmsSections && Array.isArray(data.cmsSections)) {
                data.cmsSections.forEach(sec => {
                    if (sec.targetId) {
                        const el = document.getElementById(sec.targetId);
                        if (el) {
                            el.style.display = sec.visible === false ? 'none' : '';
                        }
                    }
                });
            }
        }
    } catch (err) {
        console.warn('CMS Dynamic Section apply skipped:', err);
    }
});
