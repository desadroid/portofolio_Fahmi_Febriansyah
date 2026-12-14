<?php
/**
 * Public REST API for portfolio data
 * Author: Fahmi Febriansyah
 */

require_once __DIR__ . '/config.php';

// Parse route from query string or REQUEST_URI
$route = $_GET['route'] ?? '';
if (empty($route)) {
    $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    if (preg_match('#/api(?:/index\.php)?(?:/(.*))?$#', $uri, $matches)) {
        $route = $matches[1] ?? '';
    }
}
$route = trim($route, '/');
if ($route === 'index.php') {
    $route = '';
}
$method = $_SERVER['REQUEST_METHOD'];

// Portfolio Data
$portfolioData = [
    'profile' => [
        'name'        => 'Fahmi Febriansyah',
        'title'       => 'Web Developer & Lulusan S1 Teknik Informatika',
        'location'    => 'Bogor, Jawa Barat, Indonesia',
        'bio'         => 'Lulusan S1 Teknik Informatika Universitas Indraprasta PGRI dengan latar belakang SMK Rekayasa Perangkat Lunak. Berfokus pada pengembangan web, backend, integrasi REST API, dan implementasi sistem bisnis.',
        'contacts'    => [
            'email'    => 'fahmijha12@gmail.com',
            'whatsapp' => '089669709021',
            'github'   => 'https://github.com/Fahmi-febriansyah',
            'linkedin' => 'https://www.linkedin.com/in/fahmifebriansyah/'
        ],
        'education'   => [
            [
                'degree'      => 'S1 Teknik Informatika',
                'institution' => 'Universitas Indraprasta PGRI (Unindra)',
                'year'        => 'Lulus 2026',
                'focus'       => 'Rekayasa Perangkat Lunak, Struktur Data, Algoritma, Basis Data'
            ],
            [
                'degree'      => 'SMK Rekayasa Perangkat Lunak (RPL)',
                'institution' => 'SMK Bina Mandiri Multimedia Cileungsi',
                'year'        => '2020 - 2023',
                'focus'       => 'Dasar Pemrograman, HTML, CSS, JavaScript, PHP, MySQL'
            ]
        ]
    ],
    'experience' => [
        [
            'role'         => 'Owner & Web Developer',
            'organization' => 'Desadroid IT Consultant',
            'period'       => '2023 - 2025',
            'type'         => 'Business & Technology Consulting',
            'description'  => 'Layanan konsultasi teknologi dan penyedia software kustom untuk membantu digitalisasi operasional bisnis dan UMKM.',
            'responsibilities' => [
                'Menganalisis kebutuhan sistem klien dan merancang arsitektur aplikasi web.',
                'Mengembangkan aplikasi web dari frontend, backend, database hingga hosting.',
                'Memberikan konsultasi teknis dan pemeliharaan sistem.'
            ]
        ],
        [
            'role'         => 'Admin',
            'organization' => 'Bengkel DPM Ciangsana Bogor (Mobil)',
            'period'       => '2024',
            'type'         => 'Administrasi',
            'description'  => 'Bertugas di bagian administrasi Bengkel DPM Ciangsana Bogor.'
        ],
        [
            'role'         => 'Mitra Driver',
            'organization' => 'ShopeeFood Indonesia',
            'period'       => '2022 - 2025',
            'type'         => 'Operational Delivery',
            'description'  => 'Menjalankan operasional pengantaran makanan dengan fokus pada efisiensi waktu, manajemen rute, dan pelayanan prima.',
            'responsibilities' => [
                'Pengantaran pesanan tepat waktu dan koordinasi dengan merchant.',
                'Manajemen waktu antara jadwal operasional dan perkuliahan S1.',
                'Menjaga rating kepuasan pelanggan.'
            ]
        ]
    ],
    'skills' => [
        'web_and_backend' => [
            'HTML5', 'CSS3', 'JavaScript (ES6+)', 'PHP', 'MySQL', 'MongoDB', 'RESTful API'
        ],
        'operations' => [
            'Administrasi', 'Manajemen Dokumen Servis', 'Stock Inventory Management'
        ],
        'soft_skills' => [
            'Critical Thinking', 'Public Speaking', 'Komunikasi Efektif', 'Disiplin & Tangguh'
        ]
    ],
    'certificates' => [
        [
            'title'  => 'Introduction to Artificial Intelligence',
            'issuer' => 'IBM SkillsBuild',
            'date'   => 'Juni 2026',
            'code'   => 'ALM-COURSE_4058918'
        ],
        [
            'title'  => 'AI Ethics',
            'issuer' => 'IBM SkillsBuild',
            'date'   => 'Juni 2026',
            'code'   => 'ALM-COURSE_4058927'
        ],
        [
            'title'  => 'Introduction to Generative AI',
            'issuer' => 'IBM SkillsBuild',
            'date'   => 'Juni 2026',
            'code'   => 'ALM-COURSE_4058859'
        ],
        [
            'title'  => 'Juara 3 Web Developer Framework',
            'issuer' => 'SMK Bina Mandiri Multimedia',
            'date'   => 'Classmeeting Kejuruan RPL'
        ],
        [
            'title'  => 'Intro to Software Engineering',
            'issuer' => 'RevoU',
            'date'   => '25 September 2026',
            'code'   => 'CCSE-210926-01-1-00089'
        ]
    ]
];

// Routing Table
switch ($route) {
    case '':
    case 'index':
        jsonResponse([
            'message'   => 'Selamat datang di Public REST API Portofolio Fahmi Febriansyah',
            'endpoints' => [
                'GET /api/profile'                 => 'Data profil, biografi, dan pendidikan',
                'GET /api/experience'              => 'Daftar pengalaman kerja dan proyek',
                'GET /api/skills'                  => 'Daftar keahlian teknis dan operasional',
                'GET /api/certificates'            => 'Sertifikasi resmi dan penghargaan'
            ]
        ]);
        break;

    case 'profile':
        if ($method !== 'GET') jsonResponse(['error' => 'Method not allowed'], 405);
        jsonResponse($portfolioData['profile']);
        break;

    case 'experience':
        if ($method !== 'GET') jsonResponse(['error' => 'Method not allowed'], 405);
        jsonResponse($portfolioData['experience']);
        break;

    case 'skills':
        if ($method !== 'GET') jsonResponse(['error' => 'Method not allowed'], 405);
        jsonResponse($portfolioData['skills']);
        break;

    case 'certificates':
        if ($method !== 'GET') jsonResponse(['error' => 'Method not allowed'], 405);
        jsonResponse($portfolioData['certificates']);
        break;

    default:
        jsonResponse([
            'error'   => 'Endpoint tidak ditemukan',
            'route'   => $route,
            'hint'    => 'Gunakan /api/profile, /api/experience, /api/skills, atau /api/certificates'
        ], 404);
        break;
}
