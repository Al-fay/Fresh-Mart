<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    public function run(): void
    {
        $testimonials = [
            [
                'quote' => 'Sayur brokoli dan bayamnya benar-benar renyah tanpa layu sama sekali. Biasanya belanja pagi jam 07.00 langsung disambut aroma roti hangat. Pelayanan kasirnya ramah sekali!',
                'initials' => 'NR',
                'name' => 'dr. Nurul Rahmawati',
                'role' => 'Pengunjung Cabang Kaliurang',
            ],
            [
                'quote' => 'Kebutuhan daging halal dan ayam probiotik untuk anak MPASI selalu saya percayakan di FreshMart. Potongannya bersih dan ada sertifikat halalnya yang jelas terpampang.',
                'initials' => 'DS',
                'name' => 'Dian Sastrohandoyo',
                'role' => 'Pengunjung Cabang Seturan',
            ],
            [
                'quote' => 'Swalayannya bersih, lorongnya tertata rapi, dan buah jeruk serta apelnya selalu dipilih yang segar mulus. Sangat nyaman belanja mingguan bersama keluarga di sini!',
                'initials' => 'BP',
                'name' => 'Bambang Prasetyo',
                'role' => 'Pelanggan Setia Sejak 2016',
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::updateOrCreate(
                ['initials' => $testimonial['initials'], 'name' => $testimonial['name']],
                $testimonial + ['is_published' => true],
            );
        }
    }
}
