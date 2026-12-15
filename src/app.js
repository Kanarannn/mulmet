const app = document.getElementById('app');

const defaultAccounts = [
  { name: 'Amel Putri', email: 'amel.putri@sman1.sch.id', pass: 'murid123', role: 'Siswa' },
  { name: 'Nusuki Syariati Fathimah', email: 'nusuki.fathimah@sekolah.sch.id', pass: 'guru123', role: 'Guru' }
];

const accounts = () => JSON.parse(localStorage.getItem('accounts') || 'null') || defaultAccounts;
const currentUser = () => JSON.parse(localStorage.getItem('user') || 'null') || defaultAccounts[0];
const myName = () => currentUser().name || 'Amel Putri';
const myRole = () => currentUser().role || 'Siswa';
const myEmail = () => currentUser().email || 'amel.putri@sman1.sch.id';
const initials = (n = myName()) => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

// Progres belajar nyata (localStorage): sesi materi yang selesai + skor kuis terakhir.
const doneList = () => JSON.parse(localStorage.getItem('materiDone') || '[]');
const markDone = i => { const d = doneList(); if (!d.includes(i)) localStorage.setItem('materiDone', JSON.stringify([...d, i])); };
const lastScore = () => { const v = localStorage.getItem('lastQuizScore'); return v === null ? null : Number(v); };
const firstUndone = () => { const d = doneList(); const i = materi.findIndex((_, n) => !d.includes(n)); return i < 0 ? 0 : i; };
const allDone = () => doneList().length >= materi.length;

function sidebar(active) {
  const isGuru = myRole() === 'Guru';
  const nav = isGuru
    ? [
        ['teacher', '⊞', 'Dashboard'],
        ['students', '👥', 'Data Siswa'],
        ['reports', '📄', 'Laporan'],
        ['settings', '⚙', 'Pengaturan']
      ]
    : [
        ['dashboard', '⊞', 'Dashboard'],
        ['materi', '📖', 'Materi'],
        ['playground', '⌨', 'Playground'],
        ['games', '🎮', 'Mini Games'],
        ['quiz', '📋', 'Kuis'],
        ['progress', '📊', 'Progres'],
        ['settings', '⚙', 'Pengaturan']
      ];

  const bottomCard = isGuru
    ? `<div class="mt-auto bg-[#EDF3FF] rounded-xl p-3 flex items-center gap-2.5">
         <span class="w-8 h-8 rounded-full bg-white border border-blue-200 text-[#141D38] grid place-items-center text-xs">👤</span>
         <div class="profile-text leading-tight min-w-0">
           <div class="text-xs font-bold text-[#141D38] truncate">${myName().split(' ').slice(0, 2).join(' ')}</div>
           <div class="text-[10px] text-slate-500">Guru</div>
         </div>
       </div>`
    : `<div class="mt-auto bg-[#FEF3C7] border border-amber-200 rounded-xl p-3 flex items-center gap-2.5">
         <span class="w-8 h-8 rounded-full bg-white text-amber-500 grid place-items-center text-sm shadow-sm">★</span>
         <div class="profile-text leading-tight">
           <div class="text-xs font-bold text-amber-900">Level 3</div>
           <div class="text-[10px] text-amber-700">250 XP</div>
         </div>
       </div>`;

  return `<aside class="sidebar bg-white border-r border-slate-100">
    <a href="index.html" class="flex items-center gap-2.5 px-2 mb-8">
      <span class="w-8 h-8 rounded-lg bg-[#141D38] text-white grid place-items-center text-xs font-mono font-bold">&lt;&gt;</span>
      <b class="brand-name text-sm text-[#141D38]">TipeData</b>
    </a>
    <nav class="flex-1">
      ${nav.map(([id, ic, label]) => `
        <a class="nav-link ${active === id ? 'active' : ''}" href="#${id}">
          <span class="ico">${ic}</span>
          <span class="nav-text">${label}</span>
        </a>`).join('')}
    </nav>
    ${bottomCard}
  </aside>`;
}

function shell(active, body) {
  app.innerHTML = `<div class="flex min-h-screen w-full bg-[#F5F8FC]">${sidebar(active)}<main class="main flex-1">${body}</main></div>`;
}

// 2. Login & Register
function auth(mode) {
  const daftar = mode === 'daftar';
  app.innerHTML = `
  <div class="w-full min-h-screen bg-[#F5F8FC] grid place-items-center p-5">
    <div class="card max-w-4xl w-full grid md:grid-cols-2 overflow-hidden">
      <div class="bg-[#F8FAFF] p-8 flex flex-col justify-center border-r border-slate-100">
        <a href="index.html" class="flex items-center gap-2 font-extrabold text-sm text-[#141D38] mb-6">
          <span class="w-7 h-7 rounded-lg bg-[#141D38] text-white grid place-items-center text-[10px] font-mono">&lt;&gt;</span>
          TipeData
        </a>
        <div class="dotted p-3 rounded-2xl bg-white">
          <img src="assets/login.jpg" class="w-full h-52 object-contain rounded-xl" alt="Ilustrasi login">
        </div>
        <h2 class="font-extrabold text-base text-[#141D38] mt-5">${daftar ? 'Ayo Bergabung!' : 'Selamat Datang Kembali!'}</h2>
        <p class="text-xs text-slate-500 mt-2 leading-5">
          ${daftar
            ? 'Buat akun siswa atau guru untuk mulai belajar tipe data dengan cara yang menyenangkan.'
            : 'Masuk untuk melanjutkan progres belajarmu, mengumpulkan XP, dan menaklukkan kuis pemrograman C.'}
        </p>
      </div>
      <div class="p-8 md:p-10 flex flex-col justify-center bg-white">
        <h1 class="text-xl font-extrabold text-[#141D38]">${daftar ? 'Buat Akun Baru' : 'Masuk ke Akunmu'}</h1>
        <p class="text-xs text-slate-500 mt-1 mb-5">Pilih peran sebagai Siswa atau Guru setelah masuk.</p>
        <div class="flex bg-slate-100 rounded-full p-1 mb-5 text-xs font-bold">
          <a href="#login" class="flex-1 text-center py-2 rounded-full ${daftar ? 'text-slate-600' : 'bg-[#141D38] text-white'}">Masuk</a>
          <a href="#register" class="flex-1 text-center py-2 rounded-full ${daftar ? 'bg-[#141D38] text-white' : 'text-slate-600'}">Daftar</a>
        </div>
        <form id="authForm" class="space-y-3.5">
          ${daftar ? `<label class="text-[11px] font-semibold text-slate-600 block">Nama Lengkap<input class="field mt-1.5" name="name" required placeholder="Nama lengkap kamu"></label>` : ''}
          <label class="text-[11px] font-semibold text-slate-600 block">Email Sekolah
            <input class="field mt-1.5" name="email" type="email" required placeholder="amel.putri@sman1.sch.id">
          </label>
          <label class="text-[11px] font-semibold text-slate-600 block">Kata Sandi
            <input class="field mt-1.5" name="pass" type="password" required ${daftar ? 'minlength="6"' : ''} placeholder="${daftar ? 'Minimal 6 karakter' : 'belajarC2026'}">
          </label>
          ${daftar ? `<label class="text-[11px] font-semibold text-slate-600 block">Daftar Sebagai<select class="field mt-1.5" name="role"><option>Siswa</option><option>Guru</option></select></label>` : `
          <div class="flex items-center justify-between text-[11px]">
            <label class="flex items-center gap-2 text-slate-500 cursor-pointer"><input type="checkbox" checked class="accent-[#141D38] rounded"> Ingat saya</label>
            <a href="#login" class="text-[#8D1B2D] font-semibold">Lupa kata sandi?</a>
          </div>`}
          <p id="authError" class="text-[11px] text-red-600 hidden"></p>
          <button class="btn btn-primary w-full py-3 mt-1">${daftar ? 'Buat Akun' : 'Masuk Sekarang'}</button>
        </form>
        ${!daftar ? `
          <div class="flex items-center gap-3 my-4 text-[10px] text-slate-400"><span class="flex-1 h-px bg-slate-200"></span>atau<span class="flex-1 h-px bg-slate-200"></span></div>
          <button type="button" id="belajarIdBtn" class="btn btn-light w-full py-2.5 text-xs">🎓 Masuk dengan Akun Belajar.id</button>
        ` : ''}
      </div>
    </div>
  </div>`;

  const err = m => {
    const el = document.querySelector('#authError');
    el.textContent = m;
    el.classList.remove('hidden');
  };

  document.querySelector('#authForm').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const email = f.get('email').trim().toLowerCase();
    const pass = f.get('pass');
    const list = accounts();
    if (daftar) {
      if (list.some(a => a.email === email)) return err('Email sudah terdaftar. Silakan masuk.');
      const acc = { name: f.get('name').trim(), email, pass, role: f.get('role') };
      localStorage.setItem('accounts', JSON.stringify([...list, acc]));
      enter(acc);
    } else {
      const acc = list.find(a => a.email === email && a.pass === pass);
      acc ? enter(acc) : err('Email atau kata sandi salah.');
    }
  };
  document.querySelector('#belajarIdBtn')?.addEventListener('click', () => enter(defaultAccounts[0]));
}

function enter(acc) {
  localStorage.setItem('user', JSON.stringify(acc));
  location.hash = acc.role === 'Guru' ? 'teacher' : 'dashboard';
}

// 3. Dashboard Siswa
function dashboard() {
  const nama = myName().split(' ')[0];
  const done = doneList();
  const pct = Math.round((done.length / materi.length) * 100);
  const cur = firstUndone();
  const m = materi[cur];
  const selesai = allDone();
  const skor = lastScore();
  shell('dashboard', `
    <header class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Halo, ${nama}!</h1>
        <p class="text-xs text-slate-500 mt-1">Siap melanjutkan petualangan belajar tipe data C hari ini?</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="w-9 h-9 rounded-full bg-white border border-slate-200 grid place-items-center text-sm shadow-sm">🔔</button>
        <div class="bg-white border border-slate-200 rounded-full pl-1.5 pr-3.5 py-1 flex items-center gap-2 shadow-sm">
          <span class="w-7 h-7 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-[11px] font-bold">${initials()}</span>
          <span class="text-xs font-bold text-[#141D38]">${myName()}</span>
        </div>
      </div>
    </header>

    <div class="grid md:grid-cols-3 gap-4 mb-5">
      <div class="card p-5">
        <div class="flex items-start justify-between">
          <div>
            <div class="text-xs font-bold text-[#141D38]">Progres Belajarmu</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${done.length} dari ${materi.length} topik selesai dipelajari</div>
          </div>
          <span class="text-lg font-extrabold text-blue-600">${pct}%</span>
        </div>
        <div class="progress mt-4"><span style="width:${pct}%"></span></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 grid place-items-center text-lg">🏆</div>
        <div>
          <div class="text-[11px] text-slate-400 font-semibold">Skor Kuis</div>
          <div class="text-xl font-extrabold text-[#141D38]">${skor === null ? '—' : skor + '/100'}</div>
        </div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 grid place-items-center text-lg">🔥</div>
        <div>
          <div class="text-[11px] text-slate-400 font-semibold">Streak Aktif</div>
          <div class="text-xl font-extrabold text-[#141D38]">5 Hari</div>
        </div>
      </div>
    </div>

    <div class="card p-5 md:p-6 grid md:grid-cols-[240px_1fr] gap-6 items-center mb-5">
      <div class="dotted p-3 rounded-2xl bg-[#F8FAFF]">
        <img src="assets/lesson.jpg" class="w-full h-36 object-contain rounded-xl" alt="${m.title}">
      </div>
      <div>
        <span class="pill mb-3">${selesai ? 'Semua materi selesai' : `Materi Sedang Berjalan &bull; ${cur + 1}/${materi.length}`}</span>
        <h2 class="text-lg font-extrabold text-[#141D38]">${m.title}</h2>
        <p class="text-xs text-slate-500 leading-5 mt-1.5 max-w-xl">${m.intro}</p>
        <button id="lanjutMateri" class="btn btn-primary mt-4 px-5 py-2.5">${selesai ? 'Ulangi Belajar' : 'Lanjut Belajar'} &rarr;</button>
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-4">
      <a href="#games" class="card p-4 flex items-center gap-3.5 hover:-translate-y-0.5 transition">
        <div class="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 grid place-items-center text-lg">🎮</div>
        <div>
          <div class="text-xs font-bold text-[#141D38]">Mini Games: Sortir Data</div>
          <div class="text-[11px] text-slate-400 mt-0.5">Kelompokkan nilai ke tipe yang tepat</div>
        </div>
      </a>
      <a href="#playground" class="card p-4 flex items-center gap-3.5 hover:-translate-y-0.5 transition">
        <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 grid place-items-center text-lg">⌨</div>
        <div>
          <div class="text-xs font-bold text-[#141D38]">Code Playground</div>
          <div class="text-[11px] text-slate-400 mt-0.5">Coba tulis dan jalankan kode C</div>
        </div>
      </a>
      <a href="#quiz" class="card p-4 flex items-center gap-3.5 hover:-translate-y-0.5 transition">
        <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 grid place-items-center text-lg">📋</div>
        <div>
          <div class="text-xs font-bold text-[#141D38]">Kuis Evaluasi</div>
          <div class="text-[11px] text-slate-400 mt-0.5">Uji pemahamanmu dalam 20 soal</div>
        </div>
      </a>
    </div>
  `);
  document.getElementById('lanjutMateri').onclick = () => { materiIdx = cur; location.hash = 'materi'; };
}

function progress() {
  const done = doneList();
  const pct = Math.round((done.length / materi.length) * 100);
  const cur = firstUndone();
  const skor = lastScore();
  shell('progress', `
    <header class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Progres Belajar</h1>
        <p class="text-xs text-slate-500 mt-1">Pantau perjalanan belajarmu di TipeData.</p>
      </div>
      <a href="#dashboard" class="btn btn-light px-4 py-2 text-xs">&larr; Dashboard</a>
    </header>

    <div class="grid md:grid-cols-3 gap-4 mb-5">
      <div class="card p-5 md:col-span-2">
        <div class="flex items-start justify-between">
          <div>
            <div class="text-xs font-bold text-[#141D38]">Progres keseluruhan</div>
            <div class="text-[11px] text-slate-400 mt-0.5">${done.length} dari ${materi.length} topik selesai dipelajari</div>
          </div>
          <span class="text-lg font-extrabold text-blue-600">${pct}%</span>
        </div>
        <div class="progress mt-4"><span style="width:${pct}%"></span></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 grid place-items-center text-lg">🏆</div>
        <div>
          <div class="text-[11px] text-slate-400 font-semibold">Skor kuis terakhir</div>
          <div class="text-xl font-extrabold text-[#141D38]">${skor === null ? '—' : skor + '/100'}</div>
        </div>
      </div>
    </div>

    <div class="card p-5 md:p-6 mb-5">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-sm font-bold text-[#141D38]">Materi Belajar</h2>
        <span class="text-[11px] text-slate-400">${done.length}/${materi.length} selesai</span>
      </div>
      <div class="space-y-3">
        ${materi.map((m, i) => {
          const selesai = done.includes(i), aktif = i === cur && !selesai;
          return `<a href="#materi" data-materi="${i}" class="flex items-center gap-3 rounded-xl border ${aktif ? 'border-blue-100 bg-blue-50/50 hover:border-blue-300' : 'border-slate-100 hover:border-slate-300'} p-3 transition">
          <span class="w-9 h-9 rounded-lg ${selesai ? 'bg-emerald-50 text-emerald-600' : aktif ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'} grid place-items-center text-sm">${selesai ? '✓' : 'ABCD'[i]}</span>
          <span class="flex-1"><b class="block text-xs text-[#141D38]">${m.title}</b><span class="text-[11px] text-slate-400">${selesai ? 'Selesai dipelajari' : aktif ? 'Sedang dipelajari' : 'Belum dimulai'}</span></span>
          <span class="text-xs font-bold ${selesai ? 'text-emerald-600' : aktif ? 'text-blue-600' : 'text-slate-400'}">${selesai ? 'Selesai' : aktif ? 'Lanjut &rarr;' : 'Mulai &rarr;'}</span>
        </a>`;
        }).join('')}
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-4">
      <a href="#playground" class="card p-4 flex items-center gap-3.5 hover:-translate-y-0.5 transition">
        <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 grid place-items-center text-lg">⌨</div>
        <div><div class="text-xs font-bold text-[#141D38]">Code Playground</div><div class="text-[11px] text-slate-400 mt-0.5">Latihan kode C interaktif</div></div>
      </a>
      <a href="#quiz" class="card p-4 flex items-center gap-3.5 hover:-translate-y-0.5 transition">
        <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 grid place-items-center text-lg">📋</div>
        <div><div class="text-xs font-bold text-[#141D38]">Kuis Evaluasi</div><div class="text-[11px] text-slate-400 mt-0.5">Skor terakhir: ${skor === null ? 'belum ada' : skor + '/100'}</div></div>
      </a>
    </div>
  `);
  document.querySelectorAll('[data-materi]').forEach(a => a.onclick = e => {
    e.preventDefault();
    materiIdx = +a.dataset.materi;
    location.hash = 'materi';
  });
}

// 4. Halaman Materi — 4 sesi sesuai kisi-kisi instrumen (A-D)
let materiIdx = 0;
const materi = [
  {
    title: 'Pengenalan Tipe Data',
    intro: 'Tipe data menentukan jenis nilai yang boleh disimpan sebuah variabel dan operasi yang boleh dilakukan pada nilai itu. Ibarat wadah: variabel adalah wadahnya, tipe data adalah jenis wadah yang menentukan isi apa yang boleh masuk.',
    points: [
      'Komputer perlu tahu jenis nilai untuk mengalokasikan memori dan memperlakukan nilai dengan benar.',
      'Kelompok yang dipakai di materi ini: numerik (int, float), karakter (char), teks (string), dan boolean.',
      'Contoh: 32 → int, 165.5 → float, \'R\' → char, status lulus → boolean.'
    ],
    code: ['int jumlahSiswa = 32;', 'float tinggiBadan = 165.5;', "char inisial = 'R';", 'bool lulus = true; // perlu <stdbool.h>'],
    tip: 'Nama variabel hanya label. Yang menentukan boleh-tidaknya sebuah nilai disimpan adalah tipe datanya.'
  },
  {
    title: 'Numerik: Integer dan Float',
    intro: 'int menyimpan bilangan bulat, float menyimpan bilangan desimal. Jenis operand menentukan hasil operasi: pembagian dua int selalu menghasilkan int.',
    points: [
      '7 / 2 menghasilkan 3 (sisa desimal dibuang), sedangkan 7 / 2.0 menghasilkan 3.5.',
      'Nilai desimal yang disimpan ke int dipotong, bukan dibulatkan: int umur = 15.8 → 15.',
      'Gunakan float bila butuh pecahan.'
    ],
    code: ['int x = 7 / 2;', 'printf("%d", x);     // 3', 'float y = 7 / 2.0;', 'printf("%.1f", y);   // 3.5'],
    tip: 'int umur = 15.8; menyimpan 15, bukan 16 — tidak ada pembulatan.'
  },
  {
    title: 'Karakter dan String',
    intro: 'char menyimpan satu karakter dengan tanda kutip tunggal. String adalah deretan karakter dengan tanda kutip ganda, disimpan sebagai array char dan diakhiri penanda \'\\0\'.',
    points: [
      "'A' bertipe char; \"A\" bertipe string berisi 'A' dan penanda akhir.",
      'String butuh array dengan ukuran cukup: char nama[50] = "Budi Santoso";',
      'Angka dalam tanda kutip ganda adalah teks: "2026" tidak bisa dihitung seperti bilangan.'
    ],
    code: ["char nilai = 'A';", 'char nama[50] = "Budi Santoso";', 'printf("%c %s", nilai, nama);'],
    tip: "Satu variabel char hanya muat satu karakter — 'AB' dan 'Sekolah' salah."
  },
  {
    title: 'Boolean',
    intro: 'Boolean hanya punya dua nilai: true dan false. Bahasa C menyediakannya lewat header stdbool.h; tanpa header itu, gunakan nilai integer 1 dan 0.',
    points: [
      'Operator logika: && (dan), || (atau), ! (bukan).',
      '&& bernilai true hanya jika semua kondisi benar; || cukup salah satu benar.',
      'int x = 8: (x > 5 && x < 8) → false. int skor = 70: (skor >= 75 || skor == 70) → true.'
    ],
    code: ['#include <stdbool.h>', 'bool lulus = true;', 'bool naik = (nilai >= 75);'],
    tip: 'bool lulus = true; tanpa #include <stdbool.h> akan error: tipe bool belum dikenali.'
  }
];

function lesson() {
  const m = materi[materiIdx];
  const last = materiIdx === materi.length - 1;
  shell('materi', `
    <div class="flex items-center gap-4 mb-6">
      <a href="#dashboard" class="btn btn-light px-4 py-2 text-xs">&larr; Kembali ke Dashboard</a>
      <div class="progress flex-1"><span style="width:${(materiIdx + 1) / materi.length * 100}%"></span></div>
      <span class="text-xs font-bold text-slate-500">${materiIdx + 1}/${materi.length}</span>
    </div>

    <h1 class="text-2xl font-extrabold text-[#141D38] mb-5">${m.title}</h1>

    <div class="grid md:grid-cols-2 gap-6 items-start">
      <div class="dotted p-4 rounded-2xl bg-white">
        <img src="assets/lesson.jpg" class="w-full h-72 object-contain rounded-xl" alt="Ilustrasi ${m.title}">
      </div>
      <div class="space-y-4">
        <div class="card p-5">
          <h2 class="font-bold text-base text-[#141D38]">Sesi ${'ABCD'[materiIdx]}</h2>
          <p class="text-xs leading-6 text-slate-500 mt-2">${m.intro}</p>
          <ul class="mt-3 space-y-2 text-xs leading-5 text-slate-500">
            ${m.points.map(p => `<li class="flex gap-2"><span class="text-[#8D1B2D]">&bull;</span><span>${p}</span></li>`).join('')}
          </ul>
        </div>
        <div class="codebox overflow-x-auto" style="min-height:0">
          <div class="text-[10px] text-slate-400 mb-2">Contoh Kode</div>
          ${m.code.map(l => `<div class="whitespace-pre">${l.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</div>`).join('')}
        </div>
        <div class="bg-[#FEF3C7] border border-amber-200 text-amber-900 px-4 py-3 rounded-xl text-xs flex items-center gap-2.5">
          <span class="w-6 h-6 rounded-full bg-amber-400 text-white grid place-items-center text-xs font-bold">💡</span>
          <span>${m.tip}</span>
        </div>
        <a href="#quiz" class="btn btn-primary px-5 py-2.5">? Cek Pemahaman</a>
      </div>
    </div>

    <div class="card p-5 mt-6">
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-base text-[#141D38]">Video Pembelajaran Interaktif</h2>
        <a href="https://upi.h5p.com/content/1293087482103650399" target="_blank" rel="noopener" class="text-xs font-semibold text-blue-600 hover:underline">Buka di tab baru &nearr;</a>
      </div>
      <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
        <iframe src="https://upi.h5p.com/content/1293087482103650399/embed" class="w-full h-[420px] border-0" allowfullscreen="allowfullscreen" allow="geolocation *; microphone *; camera *; midi *; encrypted-media *" title="Video Pembelajaran Tipe Data"></iframe>
      </div>
    </div>

    <div class="flex items-center justify-between mt-10 pt-4">
      <button id="prevMateri" class="btn btn-light px-5 py-2.5">&larr; Sebelumnya</button>
      <button id="nextMateri" class="btn bg-[#141D38] text-white px-6 py-2.5 hover:bg-slate-800">${last ? 'Kerjakan Kuis' : 'Lanjut'} &rarr;</button>
    </div>
  `);
  document.getElementById('prevMateri').onclick = () => {
    if (materiIdx === 0) return location.hash = 'dashboard';
    materiIdx--; lesson(); scrollTo(0, 0);
  };
  document.getElementById('nextMateri').onclick = () => {
    markDone(materiIdx);
    if (last) return location.hash = 'quiz';
    materiIdx++; lesson(); scrollTo(0, 0);
  };
}

// Mini interpreter C (subset): deklarasi variabel, ekspresi, dan printf.
// shortcut: tanpa loop, fungsi, dan array selain char[]; upgrade ke compiler asli (mis. Wandbox API) bila materi menuntutnya.
function runC(src) {
  const vars = {};
  let out = '';
  const err = m => { throw new Error(m); };
  const num = v => (v.t === 'bool' ? (v.v ? 1 : 0) : v.v);
  const truthy = v => (v.t === 'string' ? v.v.length > 0 : !!num(v));
  const unesc = x => x.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\0/g, '\0').replace(/\\\\/g, '\\');

  function arith(a, b, o) {
    if (a.t === 'string' || b.t === 'string') err(`operator '${o}' tidak bisa dipakai pada teks`);
    if (o === '%' && (a.t === 'float' || b.t === 'float')) err("operator '%' hanya untuk bilangan bulat");
    const x = num(a), y = num(b);
    if ((o === '/' || o === '%') && y === 0) err('pembagian dengan nol');
    if (a.t !== 'float' && b.t !== 'float')
      return { t: 'int', v: o === '+' ? x + y : o === '-' ? x - y : o === '*' ? x * y : o === '/' ? Math.trunc(x / y) : x % y };
    return { t: 'float', v: o === '+' ? x + y : o === '-' ? x - y : o === '*' ? x * y : x / y };
  }

  function coerce(type, val) {
    if (val === null) return { t: type, v: type === 'bool' ? false : type === 'string' ? '' : 0 };
    if (type === 'string') {
      if (val.t !== 'string') err('string hanya bisa diisi teks dalam tanda kutip ganda, misalnya "Budi"');
      return { t: 'string', v: val.v };
    }
    if (val.t === 'string') err(`tidak bisa menyimpan teks ke dalam ${type}`);
    if (type === 'char') return { t: 'char', v: Math.trunc(num(val)) };
    if (type === 'bool') return { t: 'bool', v: truthy(val) };
    if (type === 'float') return { t: 'float', v: num(val) };
    return { t: 'int', v: Math.trunc(num(val)) };
  }

  function splitArgs(s) {
    const parts = []; let cur = '', q = null, depth = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (q) { cur += c; if (c === '\\') cur += s[++i]; else if (c === q) q = null; continue; }
      if (c === '"' || c === "'") { q = c; cur += c; continue; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === ',' && depth === 0) { parts.push(cur); cur = ''; continue; }
      cur += c;
    }
    if (cur.trim()) parts.push(cur);
    return parts.map(x => x.trim()).filter(Boolean);
  }

  function evalExpr(s) {
    const tok = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i], rest = s.slice(i);
      let m;
      if (/\s/.test(c)) { i++; continue; }
      if ((m = rest.match(/^(\d+\.\d+|\d+)/))) { tok.push({ k: 'num', v: m[1] }); i += m[1].length; continue; }
      if ((m = rest.match(/^"((?:[^"\\]|\\.)*)"/))) { tok.push({ k: 'str', v: unesc(m[1]) }); i += m[0].length; continue; }
      if ((m = rest.match(/^'((?:[^'\\]|\\.)*)'/))) {
        const ch = unesc(m[1]);
        if ([...ch].length !== 1) err(`${m[0]} bukan satu karakter`);
        tok.push({ k: 'char', v: ch.charCodeAt(0) }); i += m[0].length; continue;
      }
      if ((m = rest.match(/^[A-Za-z_]\w*/))) { tok.push({ k: 'id', v: m[0] }); i += m[0].length; continue; }
      if ((m = rest.match(/^(<=|>=|==|!=|&&|\|\|)/))) { tok.push({ k: 'op', v: m[0] }); i += m[0].length; continue; }
      if ('+-*/%<>!=()'.includes(c)) { tok.push({ k: 'op', v: c }); i++; continue; }
      err(`karakter tidak dikenal: ${c}`);
    }
    let p = 0;
    const peek = () => tok[p];
    const take = () => tok[p++];
    const optOp = () => (peek() && peek().k === 'op' ? peek().v : null);

    function primary() {
      const t = take();
      if (!t) err('ekspresi tidak lengkap');
      if (t.k === 'num') return { t: t.v.includes('.') ? 'float' : 'int', v: Number(t.v) };
      if (t.k === 'str') return { t: 'string', v: t.v };
      if (t.k === 'char') return { t: 'char', v: t.v };
      if (t.k === 'id') {
        if (t.v === 'true') return { t: 'bool', v: true };
        if (t.v === 'false') return { t: 'bool', v: false };
        if (!(t.v in vars)) err(`variabel '${t.v}' belum dideklarasikan`);
        return vars[t.v];
      }
      if (t.k === 'op' && t.v === '(') {
        const a = or();
        const c = take();
        if (!c || c.v !== ')') err("kurung tutup ')' hilang");
        return a;
      }
      err(`token tidak dikenal: ${t.v}`);
    }

    function unary() {
      const t = peek();
      if (t && t.k === 'op' && (t.v === '!' || t.v === '-' || t.v === '+')) {
        take();
        const a = unary();
        if (t.v === '!') return { t: 'bool', v: !truthy(a) };
        return { t: a.t === 'float' ? 'float' : 'int', v: t.v === '-' ? -num(a) : num(a) };
      }
      return primary();
    }

    function mul() { let a = unary(), o; while ((o = optOp()) && '*/%'.includes(o)) { take(); a = arith(a, unary(), o); } return a; }
    function add() { let a = mul(), o; while ((o = optOp()) && (o === '+' || o === '-')) { take(); a = arith(a, mul(), o); } return a; }

    function rel() {
      let a = add(), o;
      while ((o = optOp()) && ['<', '>', '<=', '>='].includes(o)) {
        take();
        const b = add();
        if (a.t === 'string' || b.t === 'string') err('perbandingan hanya untuk angka');
        const x = num(a), y = num(b);
        a = { t: 'bool', v: o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y };
      }
      return a;
    }

    function eq() {
      let a = rel(), o;
      while ((o = optOp()) && (o === '==' || o === '!=')) {
        take();
        const b = rel();
        const same = a.t === 'string' || b.t === 'string' ? a.v === b.v : num(a) === num(b);
        a = { t: 'bool', v: o === '==' ? same : !same };
      }
      return a;
    }

    function and() { let a = eq(); while (optOp() === '&&') { take(); a = { t: 'bool', v: truthy(a) && truthy(eq()) }; } return a; }
    function or() { let a = and(); while (optOp() === '||') { take(); a = { t: 'bool', v: truthy(a) || truthy(and()) }; } return a; }

    const res = or();
    if (p < tok.length) err(`token berlebih: ${tok[p].v}`);
    return res;
  }

  function printf(args) {
    const parts = splitArgs(args);
    if (!parts.length) err('printf butuh format teks');
    const fmt = evalExpr(parts[0]);
    if (fmt.t !== 'string') err('argumen pertama printf harus teks dalam tanda kutip ganda');
    const vals = parts.slice(1).map(evalExpr);
    let k = 0, res = '', i = 0;
    while (i < fmt.v.length) {
      const c = fmt.v[i];
      if (c !== '%') { res += c; i++; continue; }
      if (fmt.v[i + 1] === '%') { res += '%'; i += 2; continue; }
      const m = fmt.v.slice(i).match(/^%(?:[0-9]+)?(?:\.(\d+))?([diufcsp])/);
      if (!m) { res += c; i++; continue; }
      if (k >= vals.length) err('argumen printf kurang');
      const v = vals[k++], prec = m[1] !== undefined ? +m[1] : 6;
      if ('diu'.includes(m[2])) res += Math.trunc(num(v));
      else if (m[2] === 'f') res += num(v).toFixed(prec);
      else if (m[2] === 'c') res += String.fromCharCode(Math.trunc(num(v)));
      else if (m[2] === 's') { if (v.t !== 'string') err('%s butuh teks (string)'); res += v.v; }
      else res += num(v);
      i += m[0].length;
    }
    return res + '\n';
  }

  const code = String(src)
    .replace(/\/\/[^\n]*/g, '')
    .replace(/^\s*#.*$/gm, '')
    .replace(/\b(?:int|void)\s+main\s*\([^)]*\)\s*\{?/g, '')
    .replace(/^\s*[{}]\s*$/gm, '')
    .replace(/\breturn\b[^;\n]*;?/g, '');

  for (const raw of code.split(/[;\n]/)) {
    const st = raw.trim();
    if (!st) continue;
    let m;
    if ((m = st.match(/^printf\s*\(([\s\S]*)\)$/))) { out += printf(m[1]); continue; }
    if ((m = st.match(/^(int|float|double|char|bool)\s+([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*(?:=\s*([\s\S]+))?$/))) {
      const type = m[1] === 'double' ? 'float' : m[1];
      const name = m[2], arr = m[3], init = m[4];
      if (type === 'char' && !arr && init && !/^'/.test(init.trim())) err("char hanya muat satu karakter — pakai kutip tunggal, misalnya 'A'");
      vars[name] = coerce(type === 'char' && arr ? 'string' : type, init ? evalExpr(init) : null);
      continue;
    }
    if ((m = st.match(/^([A-Za-z_]\w*)\s*=\s*([\s\S]+)$/))) {
      const name = m[1];
      if (!(name in vars)) err(`variabel '${name}' belum dideklarasikan`);
      vars[name] = coerce(vars[name].t, evalExpr(m[2]));
      continue;
    }
    err(`pernyataan tidak dikenali: ${st}`);
  }
  return out || 'Program dijalankan (tidak ada keluaran).';
}

// 5. Code Playground
function playground() {
  app.innerHTML = `
  <div class="min-h-screen bg-[#F5F8FC] p-6 md:p-8 max-w-6xl mx-auto flex flex-col">
    <header class="flex items-center justify-between mb-6">
      <a href="#dashboard" class="btn btn-light px-4 py-2 text-xs">&larr; Kembali</a>
      <h1 class="text-xl font-extrabold text-[#141D38]">Code Playground</h1>
      <span class="w-20"></span>
    </header>

    <div class="grid lg:grid-cols-[0.8fr_1.2fr] gap-6 flex-1 items-start">
      <div class="card p-6">
        <div class="flex items-center gap-2.5 mb-3">
          <span class="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 grid place-items-center text-sm">💡</span>
          <b class="text-sm text-[#141D38]">Petunjuk</b>
        </div>
        <p class="text-xs leading-5 text-slate-500 mb-4">
          Buat variabel bertipe integer yang menyimpan umur kamu!
        </p>
        <div class="dotted p-3 rounded-2xl bg-[#F8FAFF] mb-5">
          <img src="assets/playground.jpg" class="w-full h-44 object-contain rounded-xl" alt="Ilustrasi coding">
        </div>
        <button id="exampleBtn" class="btn btn-light w-full py-2.5">📄 Contoh Kode</button>
      </div>

      <div class="space-y-4">
        <div class="codebox">
          <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-700/60">
            <div class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
            </div>
            <span class="text-[11px] text-slate-400">main.c</span>
            <button id="runBtn" class="btn btn-primary px-4 py-1.5 text-[11px]">&#9654; Run Code</button>
          </div>
          <div class="flex gap-3">
            <div class="text-slate-500 text-xs select-none leading-6 text-right pr-2">1<br>2<br>3<br>4</div>
            <textarea id="codeArea" class="w-full h-36 bg-transparent outline-none resize-none text-xs leading-6 text-blue-100 font-mono" spellcheck="false">int umur = 16;
printf("Umur = %d", umur);</textarea>
          </div>
        </div>

        <div class="bg-[#151E35] text-slate-200 rounded-2xl p-4">
          <div class="text-[11px] text-slate-400 mb-2">&gt; Output</div>
          <pre id="codeOutput" class="bg-[#1E2946] rounded-xl p-3 text-xs font-mono text-white">Umur = 16</pre>
        </div>

        <div class="flex items-center justify-between pt-2">
          <button id="resetBtn" class="btn btn-light px-5 py-2.5">&#8635; Reset</button>
          <a href="#games" class="btn bg-[#141D38] text-white px-6 py-2.5">Lanjut &rarr;</a>
        </div>
      </div>
    </div>
  </div>`;

  const area = document.getElementById('codeArea');
  const out = document.getElementById('codeOutput');
  const runBtn = document.getElementById('runBtn');

  async function compileC(src) {
    const hasMain = /\bmain\s*\(/.test(src);
    const code = hasMain
      ? src
      : `#include <stdio.h>\n#include <stdlib.h>\n#include <stdbool.h>\nint main(void) {\n${src}\nreturn 0;\n}`;
    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler: 'gcc-head-c', code })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();
    const msg = [d.compiler_error, d.program_output, d.program_error].filter(Boolean).join('\n').trim();
    return msg || 'Program dijalankan (tidak ada keluaran).';
  }

  const run = async () => {
    const src = area.value;
    if (!src.trim()) { out.textContent = ''; return; }
    runBtn.disabled = true;
    out.textContent = '⏳ Menjalankan kode...';
    try {
      out.textContent = await compileC(src);
    } catch {
      try { out.textContent = runC(src); }
      catch (e) { out.textContent = 'Error: ' + e.message; }
    } finally {
      runBtn.disabled = false;
    }
  };
  runBtn.onclick = run;
  document.getElementById('exampleBtn').onclick = () => {
    area.value = '#include <stdio.h>\n\nint main() {\n  int umur = 16;\n  printf("Umur saya %d tahun", umur);\n  return 0;\n}';
    run();
  };
  document.getElementById('resetBtn').onclick = () => {
    area.value = '';
    out.textContent = '';
  };
}

// 6. Mini Games - Sortir Data
function games() {
  const items = [
    { val: '42', type: 'Integer' },
    { val: '3.14', type: 'Float' },
    { val: "'A'", type: 'Character' },
    { val: '"Halo"', type: 'String' },
    { val: 'true', type: 'Boolean' }
  ];
  const buckets = [
    { type: 'Integer', icon: '#', cls: 'border-blue-400 bg-blue-50/70 text-blue-600' },
    { type: 'Float', icon: '%', cls: 'border-amber-400 bg-amber-50/70 text-amber-600' },
    { type: 'Character', icon: 'T', cls: 'border-purple-400 bg-purple-50/70 text-purple-600' },
    { type: 'String', icon: '99', cls: 'border-emerald-400 bg-emerald-50/70 text-emerald-600' },
    { type: 'Boolean', icon: 'o', cls: 'border-orange-400 bg-orange-50/70 text-orange-600' }
  ];

  app.innerHTML = `
  <div class="min-h-screen bg-[#F5F8FC] p-6 md:p-8 max-w-6xl mx-auto flex flex-col">
    <header class="flex items-center justify-between mb-10">
      <a href="#dashboard" class="btn btn-light px-4 py-2 text-xs">&larr; Kembali</a>
      <div class="flex items-center gap-2.5">
        <span class="bg-[#FEF3C7] text-amber-800 px-3.5 py-1.5 rounded-full text-xs font-bold">★ Score: <span id="gameScore">100</span></span>
        <span class="bg-white border border-slate-200 text-[#141D38] px-3.5 py-1.5 rounded-full text-xs font-bold">⏱ Time: 00:45</span>
      </div>
    </header>

    <div class="text-center max-w-4xl mx-auto w-full flex-1 flex flex-col justify-center">
      <h1 class="text-2xl font-extrabold text-[#141D38]">Sortir Data!</h1>
      <p class="text-xs text-slate-500 mt-1.5">Kelompokkan data sesuai tipenya, ya!</p>

      <div id="dragPool" class="flex flex-wrap justify-center gap-3 my-6">
        ${items.map(it => `
          <button draggable="true" data-type="${it.type}" class="drag-chip bg-white border border-slate-200 shadow-sm rounded-full px-5 py-2 text-xs font-bold text-[#141D38] cursor-grab">
            ${it.val}
          </button>`).join('')}
      </div>

      <p class="text-[11px] text-slate-400 mb-5">Seret setiap kartu ke kotak tipe data yang tepat</p>

      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        ${buckets.map(b => `
          <div data-bucket="${b.type}" class="drop-zone border-2 border-dashed ${b.cls} rounded-2xl p-6 flex flex-col items-center justify-center min-h-[150px] transition">
            <div class="w-10 h-10 rounded-xl bg-white shadow-sm grid place-items-center font-bold text-base mb-2.5">${b.icon}</div>
            <div class="text-xs font-bold">${b.type}</div>
          </div>`).join('')}
      </div>

      <div>
        <a href="#quiz" class="btn btn-primary px-7 py-3">Selesai, lanjut ke kuis &rarr;</a>
      </div>
    </div>
  </div>`;

  let dragged = null;
  document.querySelectorAll('.drag-chip').forEach(chip => {
    chip.addEventListener('dragstart', () => { dragged = chip; });
  });
  document.querySelectorAll('.drop-zone').forEach(zone => {
    zone.addEventListener('dragover', e => e.preventDefault());
    zone.addEventListener('drop', e => {
      e.preventDefault();
      if (!dragged) return;
      if (dragged.dataset.type === zone.dataset.bucket) {
        dragged.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-700');
        zone.appendChild(dragged);
      }
      dragged = null;
    });
  });
}

// 7. Kuis Evaluasi
function quiz() {
  const questions = [
    { q: 'Apa tipe data yang paling tepat untuk menyimpan teks "Hello World"?', opts: ['Integer', 'Float', 'String', 'Boolean'], ans: 'String', topic: 'String' },
    { q: 'Tipe data manakah yang digunakan untuk menyimpan bilangan bulat seperti 42 atau -7?', opts: ['Float', 'Integer', 'Character', 'Boolean'], ans: 'Integer', topic: 'Integer' },
    { q: 'Untuk menyimpan angka desimal seperti 3.14 dalam bahasa C, tipe data yang tepat adalah...', opts: ['int', 'char', 'float', 'bool'], ans: 'float', topic: 'Float' },
    { q: "Penulisan nilai bertipe Character (char) dalam bahasa C yang benar adalah...", opts: ['"A"', "'A'", 'A', '(A)'], ans: "'A'", topic: 'Character' },
    { q: 'Tipe data Boolean hanya memiliki dua kemungkinan nilai, yaitu...', opts: ['0 dan 100', 'true dan false', 'huruf dan angka', 'positif dan negatif'], ans: 'true dan false', topic: 'Boolean' },
    { q: 'Format specifier yang digunakan pada printf() untuk mencetak nilai Integer adalah...', opts: ['%f', '%c', '%s', '%d'], ans: '%d', topic: 'Integer' },
    { q: 'Jika kita mendeklarasikan float nilai = 8.5;, maka 8.5 termasuk tipe data...', opts: ['Integer', 'Float', 'String', 'Character'], ans: 'Float', topic: 'Float' },
    { q: 'Manakah contoh deklarasi variabel Character yang benar di bahasa C?', opts: ["char huruf = 'Z';", 'char huruf = "Z";', 'int huruf = Z;', 'string huruf = Z;'], ans: "char huruf = 'Z';", topic: 'Character' },
    { q: 'Tipe data String di bahasa C direpresentasikan sebagai...', opts: ['Satu angka bulat', 'Kumpulan karakter (array of char)', 'Nilai logika benar/salah', 'Angka desimal'], ans: 'Kumpulan karakter (array of char)', topic: 'String' },
    { q: 'Hasil dari ekspresi perbandingan (10 > 5) bertipe data...', opts: ['Integer', 'Float', 'Boolean', 'String'], ans: 'Boolean', topic: 'Boolean' }
  ];

  let idx = 0;
  const userAnswers = Array(questions.length).fill(null);

  function render() {
    const cur = questions[idx];
    const pct = Math.round(((idx + 1) / questions.length) * 100);
    const selected = userAnswers[idx];

    app.innerHTML = `
    <div class="min-h-screen bg-[#F5F8FC] p-6 md:p-8 max-w-5xl mx-auto">
      <header class="flex items-center justify-between mb-6">
        <a href="#dashboard" class="btn btn-light px-4 py-2 text-xs">&larr; Kembali</a>
        <span class="bg-white border border-slate-200 px-4 py-1.5 rounded-full text-xs font-bold text-[#141D38]">${idx + 1}/${questions.length} Soal</span>
      </header>

      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 grid place-items-center text-lg">📋</div>
        <div>
          <h1 class="text-xl font-extrabold text-[#141D38]">Kuis Evaluasi</h1>
          <p class="text-xs text-slate-500">Uji pemahamanmu tentang Tipe Data!</p>
        </div>
      </div>

      <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden mb-6">
        <div class="h-full bg-amber-500 rounded-full transition-all" style="width:${pct}%"></div>
      </div>

      <div class="grid md:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
        <div class="card p-6 md:p-7">
          <h2 class="text-base font-bold text-[#141D38] leading-6 mb-5">
            ${idx + 1}. ${cur.q}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" id="quizOpts">
            ${cur.opts.map(opt => `
              <label class="answer ${selected === opt ? 'selected' : ''}" data-opt="${opt}">
                <input type="radio" name="q${idx}" value="${opt}" ${selected === opt ? 'checked' : ''} class="accent-blue-600">
                <span class="font-semibold text-[#141D38]">${opt}</span>
              </label>`).join('')}
          </div>
        </div>

        <div class="dotted p-4 rounded-2xl bg-white">
          <img src="assets/quiz.jpg" class="w-full h-56 object-contain rounded-xl" alt="Ilustrasi kuis">
        </div>
      </div>

      <div class="flex items-center justify-between mt-8">
        <button id="skipBtn" class="btn btn-light px-5 py-2.5">Lewati Soal</button>
        <button id="nextBtn" class="btn btn-primary px-6 py-2.5">${idx === questions.length - 1 ? 'Selesai &rarr;' : 'Selanjutnya &rarr;'}</button>
      </div>
    </div>`;

    document.querySelectorAll('#quizOpts .answer').forEach(el => {
      el.onclick = () => {
        userAnswers[idx] = el.dataset.opt;
        document.querySelectorAll('#quizOpts .answer').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
        el.querySelector('input').checked = true;
      };
    });

    const advance = () => {
      if (idx < questions.length - 1) {
        idx++;
        render();
      } else {
        const correct = questions.filter((q, i) => userAnswers[i] === q.ans).length;
        const score = Math.round((correct / questions.length) * 100);
        const topics = {};
        questions.forEach((q, i) => {
          const t = topics[q.topic] || (topics[q.topic] = { c: 0, n: 0 });
          t.n++;
          if (userAnswers[i] === q.ans) t.c++;
        });
        localStorage.setItem('lastQuizTopics', JSON.stringify(topics));
        localStorage.setItem('lastQuizScore', String(score));
        location.hash = 'result';
      }
    };

    document.getElementById('skipBtn').onclick = advance;
    document.getElementById('nextBtn').onclick = advance;
  }

  render();
}

// 8. Halaman Hasil
function result() {
  const nama = myName().split(' ')[0];
  const skor = lastScore();
  const colors = {
    Integer: ['bg-blue-500', 'bg-blue-100'],
    Float: ['bg-amber-500', 'bg-amber-100'],
    Character: ['bg-purple-500', 'bg-purple-100'],
    String: ['bg-emerald-500', 'bg-emerald-100'],
    Boolean: ['bg-orange-500', 'bg-orange-100']
  };
  const topics = JSON.parse(localStorage.getItem('lastQuizTopics') || '{}');
  const breakdown = Object.keys(topics).map(k => [k, Math.round((topics[k].c / topics[k].n) * 100), ...colors[k]]);
  const skorHtml = skor === null ? '—' : `${skor}<span class="text-lg text-slate-400 font-bold"> / 100</span>`;

  app.innerHTML = `
  <div class="min-h-screen bg-[#F5F8FC] p-6 md:p-10 max-w-4xl mx-auto flex flex-col items-center justify-center">
    <div class="w-11 h-11 rounded-full bg-amber-400 text-white grid place-items-center text-lg shadow-sm mb-3">🏆</div>
    <h1 class="text-2xl font-extrabold text-[#141D38]">Hebat, ${nama}!</h1>
    <p class="text-xs text-slate-500 mt-1 mb-7">${skor === null ? 'Kerjakan kuis untuk melihat hasilmu.' : 'Kamu berhasil menyelesaikan kuis ini!'}</p>

    <div class="grid md:grid-cols-2 gap-5 w-full mb-5">
      <div class="dotted p-3 rounded-2xl bg-white">
        <img src="assets/result.jpg" class="w-full h-44 object-contain rounded-xl" alt="Ilustrasi hasil">
      </div>
      <div class="card p-6 flex flex-col items-center justify-center">
        <div class="text-4xl font-extrabold text-[#141D38]">${skorHtml}</div>
        <span class="mt-3 px-4 py-1 rounded-full bg-[#FEF3C7] text-amber-800 text-xs font-bold">${skor === null ? 'Belum ada nilai' : skor >= 75 ? 'Great Job!' : 'Terus Berlatih'}</span>
      </div>
    </div>

    <div class="card p-6 w-full mb-7">
      <h2 class="text-sm font-bold text-[#141D38] mb-4">Ringkasan Jawaban</h2>
      ${breakdown.length ? `<div class="space-y-3.5">
        ${breakdown.map(([label, pct, bar, track]) => `
          <div class="grid grid-cols-[90px_1fr_40px] items-center gap-4 text-xs">
            <span class="font-semibold text-[#141D38]">${label}</span>
            <div class="h-2.5 rounded-full ${track} overflow-hidden">
              <div class="h-full rounded-full ${bar}" style="width:${pct}%"></div>
            </div>
            <span class="text-right font-bold text-slate-500">${pct}%</span>
          </div>`).join('')}
      </div>` : '<p class="text-xs text-slate-400">Belum ada jawaban tersimpan.</p>'}
    </div>

    <div class="flex gap-3">
      <a href="#quiz" class="btn btn-light px-6 py-2.5">&#8635; Ulangi Kuis</a>
      <a href="#dashboard" class="btn btn-primary px-6 py-2.5">⊞ Kembali ke Dashboard</a>
    </div>
  </div>`;
}

// 9. Dashboard Guru
function teacherDash() {
  const bars = [
    ['Int', 85, 'bg-blue-500'],
    ['Float', 75, 'bg-amber-500'],
    ['Char', 58, 'bg-purple-500'],
    ['String', 85, 'bg-emerald-500'],
    ['Bool', 65, 'bg-orange-500']
  ];
  const acts = [
    ['Andi', 'menyelesaikan Kuis', '2 menit lalu'],
    ['Siti', 'bermain Mini Games', '5 menit lalu'],
    ['Rizky', 'menyelesaikan Materi', '10 menit lalu']
  ];

  shell('teacher', `
    <header class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Dashboard Guru</h1>
        <p class="text-xs text-slate-500 mt-1">Pantau progres belajar siswa Anda</p>
      </div>
      <select class="bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold text-[#141D38] outline-none">
        <option>Semua Kelas</option><option>X RPL 1</option><option>X RPL 2</option>
      </select>
    </header>

    <div class="grid md:grid-cols-3 gap-4 mb-5">
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 grid place-items-center text-lg">👥</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Total Siswa</div><div class="text-xl font-extrabold text-[#141D38]">32</div></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 grid place-items-center text-lg">🏆</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Rata-rata Skor</div><div class="text-xl font-extrabold text-[#141D38]">82%</div></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 grid place-items-center text-lg">📊</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Topik Tersulit</div><div class="text-xl font-extrabold text-[#141D38]">Character</div></div>
      </div>
    </div>

    <div class="grid lg:grid-cols-[1.4fr_0.9fr] gap-5">
      <div class="card p-6">
        <div class="flex items-baseline gap-2 mb-6">
          <h2 class="text-sm font-bold text-[#141D38]">Progres Kelas</h2>
          <span class="text-[11px] text-slate-400">(grafik contoh)</span>
        </div>
        <div class="grid grid-cols-5 gap-4 items-end h-52 pt-4 border-b border-slate-100">
          ${bars.map(([lbl, h, cls]) => `
            <div class="flex flex-col items-center h-full justify-end">
              <div class="w-full max-w-[56px] ${cls} rounded-t-xl" style="height:${h}%"></div>
            </div>`).join('')}
        </div>
        <div class="grid grid-cols-5 gap-4 text-center text-[11px] font-bold text-[#141D38] mt-3">
          ${bars.map(([lbl]) => `<span>${lbl}</span>`).join('')}
        </div>
      </div>

      <div class="card p-6">
        <h2 class="text-sm font-bold text-[#141D38] mb-5">Aktivitas Terbaru</h2>
        <div class="space-y-4">
          ${acts.map(([who, what, time]) => `
            <div class="flex items-center gap-3">
              <span class="w-9 h-9 rounded-full bg-[#EDF3FF] text-slate-500 grid place-items-center text-xs">👤</span>
              <div class="text-xs">
                <div><b class="text-[#141D38]">${who}</b> <span class="text-slate-600">${what}</span></div>
                <div class="text-[10px] text-slate-400 mt-0.5">${time}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `);
}

// 10. Data Siswa (Guru)
function studentsPage() {
  const rows = [
    ['AP', 'bg-blue-100 text-blue-700', 'Amel Putri', '0084512011', 'X RPL 1', '4/5', 80, 'String', 'bg-emerald-50 text-emerald-700', '85/100', 'Tuntas', 'bg-emerald-50 text-emerald-700'],
    ['AN', 'bg-emerald-100 text-emerald-700', 'Andi Pratama', '0084512014', 'X RPL 1', '5/5', 100, 'Boolean', 'bg-orange-50 text-orange-700', '92/100', 'Tuntas', 'bg-emerald-50 text-emerald-700'],
    ['SN', 'bg-amber-100 text-amber-700', 'Siti Nurhaliza', '0084512019', 'X RPL 2', '3/5', 60, 'Float', 'bg-amber-50 text-amber-700', '78/100', 'Tuntas', 'bg-emerald-50 text-emerald-700'],
    ['RR', 'bg-purple-100 text-purple-700', 'Rizky Ramadhan', '0084512023', 'X RPL 1', '4/5', 80, 'Integer', 'bg-blue-50 text-blue-700', '88/100', 'Tuntas', 'bg-emerald-50 text-emerald-700'],
    ['DL', 'bg-orange-100 text-orange-700', 'Dewi Lestari', '0084512028', 'X TKJ 1', '2/5', 40, 'Character', 'bg-purple-50 text-purple-700', '64/100', 'Perlu Bimbingan', 'bg-amber-50 text-amber-700'],
    ['BS', 'bg-blue-100 text-blue-700', 'Bima Saputra', '0084512031', 'X RPL 2', '5/5', 100, 'String', 'bg-emerald-50 text-emerald-700', '90/100', 'Tuntas', 'bg-emerald-50 text-emerald-700']
  ];

  shell('students', `
    <header class="flex flex-wrap items-center justify-between gap-4 mb-5">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Data Siswa</h1>
        <p class="text-xs text-slate-500 mt-1">Kelola daftar siswa dan pantau progres belajar per kelas</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select class="bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold text-[#141D38] outline-none">
          <option>Semua Kelas</option><option>X RPL 1</option><option>X RPL 2</option><option>X TKJ 1</option>
        </select>
        <button class="btn btn-primary px-5 py-2.5">👤+ Tambah Siswa</button>
      </div>
    </header>

    <div class="mb-4">
      <input class="bg-white border border-slate-200 rounded-full px-4 py-2 text-xs w-64 outline-none" placeholder="🔍  Cari nama atau NISN siswa...">
    </div>

    <div class="flex gap-2 mb-5">
      <button class="px-4 py-1.5 rounded-full bg-[#141D38] text-white text-xs font-bold">Semua (32)</button>
      <button class="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-bold">Aktif (28)</button>
      <button class="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-bold">Perlu Bimbingan (4)</button>
    </div>

    <div class="card overflow-x-auto">
      <table>
        <thead>
          <tr><th>Siswa</th><th>Kelas</th><th>Progres Materi</th><th>Topik Terakhir</th><th>Skor Kuis</th><th>Status</th><th class="text-right">Aksi</th></tr>
        </thead>
        <tbody>
          ${rows.map(([av, avCls, name, nisn, cls, prog, pct, topic, tCls, score, status, sCls]) => `
            <tr>
              <td>
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-full ${avCls} grid place-items-center text-[10px] font-bold">${av}</span>
                  <div><div class="font-bold text-[#141D38]">${name}</div><div class="text-[10px] text-slate-400">NISN ${nisn}</div></div>
                </div>
              </td>
              <td class="text-slate-600">${cls}</td>
              <td>
                <div class="flex items-center gap-2">
                  <div class="progress w-20"><span style="width:${pct}%"></span></div>
                  <span class="text-[10px] text-slate-500">${prog}</span>
                </div>
              </td>
              <td><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${tCls}">${topic}</span></td>
              <td class="font-bold text-[#141D38]">${score}</td>
              <td><span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${sCls}">${status}</span></td>
              <td class="text-right font-bold text-[#141D38]">Lihat Detail</td>
            </tr>`).join('')}
        </tbody>
      </table>
      <div class="flex items-center justify-between px-4 py-3 border-t border-slate-100 text-[11px] text-slate-400">
        <span>Menampilkan 1-6 dari 32 siswa</span>
        <div class="flex items-center gap-1.5">
          <button class="btn btn-light px-3 py-1 text-[11px]">Sebelumnya</button>
          <button class="w-7 h-7 rounded-full bg-[#141D38] text-white text-[11px] font-bold">1</button>
          <button class="w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-600 text-[11px] font-bold">2</button>
          <button class="btn btn-light px-3 py-1 text-[11px]">Berikutnya</button>
        </div>
      </div>
    </div>
  `);
}

// 11. Laporan (Guru)
function reports() {
  const mastery = [
    ['Integer', 92, 'bg-blue-500', 'bg-blue-100'],
    ['Float', 84, 'bg-amber-500', 'bg-amber-100'],
    ['Character', 68, 'bg-purple-500', 'bg-purple-100'],
    ['String', 90, 'bg-emerald-500', 'bg-emerald-100'],
    ['Boolean', 81, 'bg-orange-500', 'bg-orange-100']
  ];
  const classes = [
    ['Kelas X RPL 1', '12 siswa • 11 tuntas', '85%', 'text-blue-600'],
    ['Kelas X RPL 2', '10 siswa • 9 tuntas', '81%', 'text-emerald-600'],
    ['Kelas X TKJ 1', '10 siswa • 8 tuntas', '79%', 'text-orange-600']
  ];

  shell('reports', `
    <header class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Laporan Pembelajaran</h1>
        <p class="text-xs text-slate-500 mt-1">Rekapitulasi nilai kuis, penguasaan topik, dan keaktifan kelas</p>
      </div>
      <div class="flex items-center gap-2.5">
        <select class="bg-white border border-slate-200 rounded-full px-4 py-2 text-xs font-bold text-[#141D38] outline-none">
          <option>Semester Ganjil 2026</option>
        </select>
        <button class="btn btn-primary px-5 py-2.5">⬇ Unduh Laporan</button>
      </div>
    </header>

    <div class="grid md:grid-cols-3 gap-4 mb-5">
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 grid place-items-center text-lg">✔</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Tingkat Ketuntasan</div><div class="text-xl font-extrabold text-[#141D38]">87%</div></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 grid place-items-center text-lg">⏱</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Rata-rata Waktu Kuis</div><div class="text-xl font-extrabold text-[#141D38]">12m 30d</div></div>
      </div>
      <div class="card p-5 flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 grid place-items-center text-lg">⌨</div>
        <div><div class="text-[11px] text-slate-400 font-semibold">Partisipasi Playground</div><div class="text-xl font-extrabold text-[#141D38]">94%</div></div>
      </div>
    </div>

    <div class="grid lg:grid-cols-[1.3fr_0.9fr] gap-5 mb-5">
      <div class="card p-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-sm font-bold text-[#141D38]">Penguasaan per Tipe Data</h2>
          <span class="px-3 py-1 rounded-full bg-purple-50 text-purple-600 text-[10px] font-bold">Perlu Review: Character</span>
        </div>
        <div class="space-y-4">
          ${mastery.map(([lbl, pct, bar, track]) => `
            <div class="grid grid-cols-[80px_1fr_36px] items-center gap-3 text-xs">
              <span class="font-semibold text-[#141D38]">${lbl}</span>
              <div class="h-2.5 rounded-full ${track} overflow-hidden"><div class="h-full rounded-full ${bar}" style="width:${pct}%"></div></div>
              <span class="text-right font-bold text-[#141D38]">${pct}%</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="card p-6">
        <h2 class="text-sm font-bold text-[#141D38] mb-4">Perbandingan Kelas</h2>
        <div class="space-y-3">
          ${classes.map(([name, sub, pct, cls]) => `
            <div class="bg-[#F8FAFF] border border-slate-100 rounded-xl p-3.5 flex items-center justify-between">
              <div><div class="text-xs font-bold text-[#141D38]">${name}</div><div class="text-[10px] text-slate-400 mt-0.5">${sub}</div></div>
              <span class="text-sm font-extrabold ${cls}">${pct}</span>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="card p-6">
      <h2 class="text-sm font-bold text-[#141D38] mb-3">Rekap Evaluasi Terbaru</h2>
      <table>
        <thead><tr><th>Aktivitas</th><th>Tanggal</th><th>Peserta</th><th>Rata-rata Skor</th></tr></thead>
        <tbody>
          <tr><td class="font-bold text-[#141D38]">Kuis Evaluasi Tipe Data (20 Soal)</td><td class="text-slate-500">12 Des 2026</td><td class="text-slate-600">32 siswa</td><td class="font-bold text-emerald-600">82/100</td></tr>
          <tr><td class="font-bold text-[#141D38]">Mini Games: Sortir Data!</td><td class="text-slate-500">10 Des 2026</td><td class="text-slate-600">30 siswa</td><td class="font-bold text-blue-600">91/100</td></tr>
        </tbody>
      </table>
    </div>
  `);
}

// 12. Pengaturan (Guru & Siswa)
function settings() {
  const isGuru = myRole() === 'Guru';
  const prefs = [
    ['Tampilkan pembahasan setelah kuis selesai', 'Siswa dapat melihat jawaban benar langsung di Halaman Hasil', true],
    ['Izinkan siswa mengulang Kuis Evaluasi', 'Nilai tertinggi akan dicatat otomatis di Laporan Pembelajaran', true],
    ['Ringkasan progres mingguan via email', 'Kirim laporan keaktifan kelas setiap hari Senin pagi', false]
  ];

  shell('settings', `
    <header class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-extrabold text-[#141D38]">Pengaturan</h1>
        <p class="text-xs text-slate-500 mt-1">Kelola profil ${isGuru ? 'guru, preferensi kelas, dan notifikasi laporan' : 'akun dan preferensi belajar'}</p>
      </div>
      <button id="saveSettings" class="btn btn-primary px-5 py-2.5">&#10003; Simpan Perubahan</button>
    </header>

    <div class="space-y-5 max-w-4xl">
      <div class="card p-6">
        <div class="flex items-center justify-between pb-5 border-b border-slate-100">
          <div class="flex items-center gap-3.5">
            <span class="w-12 h-12 rounded-full bg-blue-100 text-blue-700 grid place-items-center font-bold text-sm">${initials()}</span>
            <div>
              <div class="text-sm font-bold text-[#141D38]">${myName()}</div>
              <div class="text-[11px] text-slate-400">${isGuru ? 'Guru Informatika' : 'Siswa'} • SMAN 1 Nusantara</div>
            </div>
          </div>
          <button class="btn btn-light px-4 py-2 text-xs">Ubah Foto</button>
        </div>

        <div class="grid sm:grid-cols-2 gap-4 mt-5">
          <label class="text-[11px] font-bold text-[#141D38]">Nama Lengkap<input class="field mt-1.5" value="${myName()}"></label>
          <label class="text-[11px] font-bold text-[#141D38]">Email Sekolah<input class="field mt-1.5" value="${myEmail()}"></label>
          <label class="text-[11px] font-bold text-[#141D38]">Mata Pelajaran<input class="field mt-1.5" value="Dasar Pemrograman C"></label>
          <label class="text-[11px] font-bold text-[#141D38]">${isGuru ? 'KKM (Nilai Minimum Ketuntasan)' : 'Kelas'}<input class="field mt-1.5" value="${isGuru ? '75' : 'X RPL 1'}"></label>
        </div>
      </div>

      <div class="card p-6">
        <h2 class="text-sm font-bold text-[#141D38] mb-4">Preferensi Evaluasi &amp; Notifikasi</h2>
        <div class="divide-y divide-slate-100">
          ${prefs.map(([title, sub, checked]) => `
            <label class="flex items-center justify-between py-3.5 cursor-pointer">
              <div><div class="text-xs font-bold text-[#141D38]">${title}</div><div class="text-[11px] text-slate-400 mt-0.5">${sub}</div></div>
              <input type="checkbox" ${checked ? 'checked' : ''} class="w-4 h-4 accent-[#141D38] rounded">
            </label>`).join('')}
        </div>
      </div>

      <div class="card p-6">
        <h2 class="text-sm font-bold text-[#141D38]">Keamanan Akun</h2>
        <p class="text-[11px] text-slate-400 mt-1 mb-4">Perbarui kata sandi secara berkala untuk menjaga keamanan data kelas</p>
        <div class="flex gap-3">
          <button class="btn btn-light px-5 py-2">Ubah Kata Sandi</button>
          <button id="logoutBtn" class="btn btn-light text-[#8D1B2D] border-red-200 px-5 py-2">↪ Keluar Akun</button>
        </div>
      </div>
    </div>
  `);

  document.getElementById('logoutBtn').onclick = () => {
    localStorage.removeItem('user');
    location.hash = 'login';
  };
  document.getElementById('saveSettings').onclick = () => {
    alert('Perubahan berhasil disimpan!');
  };
}

function route() {
  const p = location.hash.slice(1) || 'dashboard';
  if (p === 'login') return auth('masuk');
  if (p === 'register') return auth('daftar');
  if (p === 'result') return result();
  if (p === 'dashboard') return (location.search.includes('guru') || myRole() === 'Guru') ? teacherDash() : dashboard();
  const map = { materi: lesson, playground, games, quiz, students: studentsPage, teacher: teacherDash, reports, settings, progress };
  (map[p] || dashboard)();
}

window.addEventListener('hashchange', route);
route();
