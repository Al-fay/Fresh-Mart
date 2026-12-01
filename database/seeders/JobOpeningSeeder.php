<?php

namespace Database\Seeders;

use App\Models\JobOpening;
use Illuminate\Database\Seeder;

class JobOpeningSeeder extends Seeder
{
    public function run(): void
    {
        $jobs = [
            [
                'id' => 'job-qc',
                'title' => 'Fresh Produce Quality Control',
                'department' => 'Rantai Dingin & Gudang',
                'location' => 'Hub Distribusi Sleman & Kopeng',
                'type' => 'Penuh Waktu',
                'summary' => 'Memastikan standar kesegaran, suhu rantai dingin, dan penyortiran hasil panen subuh dari petani mitra sebelum dikirim ke 15+ cabang.',
                'requirements' => [
                    'Pendidikan min. D3/S1 Pertanian, Teknologi Pangan, atau relevan',
                    'Memahami standar keamanan pangan & penanganan pascapanen',
                    'Siap bekerja pada shift pagi (04.30 - 12.30 WIB)',
                ],
            ],
            [
                'id' => 'job-shopper',
                'title' => 'Asisten Toko & Pramuniaga Segar',
                'department' => 'Operasional Toko',
                'location' => 'Yogyakarta, Solo & Semarang',
                'type' => 'Penuh Waktu',
                'summary' => 'Menjaga tata letak lorong sayur, buah, dan produk harian tetap rapi, higienis, serta membantu keluarga memilih bahan pangan terbaik.',
                'requirements' => [
                    'Ramah, teliti terhadap kesegaran buah/sayur, dan komunikatif',
                    'Memiliki kepedulian tinggi terhadap kebersihan area gerai',
                    'Bersedia bekerja dalam sistem shift operasional gerai',
                ],
            ],
            [
                'id' => 'job-baker',
                'title' => 'Artisan Baker & Pastry Staff',
                'department' => 'Bakery & Fresh',
                'location' => 'Cabang Kaliurang & Seturan',
                'type' => 'Penuh Waktu',
                'summary' => 'Memproduksi roti gandum utuh, croissant mentega, dan roti hangat harian sejak pukul 05.00 pagi sesuai resep standar halal FreshMart.',
                'requirements' => [
                    'Pengalaman min. 1 tahun di bakery / tata boga',
                    'Menjaga higienitas dapur dan ketepatan takaran bahan',
                    'Bersedia bekerja dalam sistem shift',
                ],
            ],
            [
                'id' => 'job-cs',
                'title' => 'Kasir & Layanan Pelanggan',
                'department' => 'Layanan Pelanggan',
                'location' => 'Seluruh Cabang FreshMart',
                'type' => 'Magang',
                'summary' => 'Memberikan pelayanan kasir yang cepat, ramah, serta membantu informasi layanan dan garansi kesegaran produk bagi pelanggan.',
                'requirements' => [
                    'Min. SMA/SMK atau mahasiswa aktif untuk program magang',
                    'Berpenampilan rapi, jujur, dan berorientasi pada pelayanan keluarga',
                    'Mampu mengoperasikan sistem POS retail modern',
                ],
            ],
        ];

        foreach ($jobs as $job) {
            JobOpening::updateOrCreate(['id' => $job['id']], $job + ['is_active' => true]);
        }
    }
}
