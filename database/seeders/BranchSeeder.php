<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\Facility;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BranchSeeder extends Seeder
{
    public function run(): void
    {
        $facilityIds = Facility::pluck('id', 'slug');

        foreach ($this->branches() as $data) {
            $facilities = $data['facilities'];
            unset($data['facilities']);

            $branch = Branch::updateOrCreate(['id' => $data['id']], $data);

            $branch->facilities()->sync(
                collect($facilities)
                    ->map(fn(string $name) => $facilityIds[Str::slug($name)])
                    ->all()
            );
        }
    }

    private function branches(): array
    {
        return [
            [
                'id' => 'kaliurang',
                'name' => 'FreshMart Kaliurang (Flagship)',
                'city' => 'Yogyakarta',
                'address' => 'Jl. Kaliurang Km 8.5, Sinduharjo, Ngaglik, Sleman, D.I. Yogyakarta',
                'phone' => '(0274) 889-123',
                'whatsapp' => '+62 811-2345-678',
                'hours' => '07.00 - 22.00 WIB',
                'service_area' => 'Sleman Utara & Sekitarnya',
                'rating' => 4.9,
                'review_count' => 4280,
                'is_flagship' => true,
                'facilities' => ['In-Store Bakery', 'Counter Daging Halal', 'Cold-Chain Storage', 'Parkir Luas'],
            ],
            [
                'id' => 'seturan',
                'name' => 'FreshMart Seturan Raya',
                'city' => 'Yogyakarta',
                'address' => 'Jl. Seturan Raya No. 48, Caturtunggal, Depok, Sleman, D.I. Yogyakarta',
                'phone' => '(0274) 487-210',
                'whatsapp' => '+62 811-2345-679',
                'hours' => '07.30 - 22.00 WIB',
                'service_area' => 'Depok, Sleman & Yogyakarta Timur',
                'rating' => 4.9,
                'review_count' => 3150,
                'is_flagship' => false,
                'facilities' => ['Salad Bar Hidroponik', 'Counter Daging Halal', 'Pojok Produk UMKM'],
            ],
            [
                'id' => 'gejayan',
                'name' => 'FreshMart Affandi Gejayan',
                'city' => 'Yogyakarta',
                'address' => 'Jl. Affandi (Gejayan) No. 112, Santren, Depok, Sleman',
                'phone' => '(0274) 542-880',
                'whatsapp' => '+62 811-2345-680',
                'hours' => '08.00 - 22.00 WIB',
                'service_area' => 'Yogyakarta Kota & Depok',
                'rating' => 4.8,
                'review_count' => 2140,
                'is_flagship' => false,
                'facilities' => ['Pojok UMKM Lokal', 'In-Store Bakery', 'Area Parkir Ramah Keluarga'],
            ],
            [
                'id' => 'solo-baru',
                'name' => 'FreshMart Solo Baru',
                'city' => 'Solo',
                'address' => 'Jl. Ir. Soekarno No. 28, Madegondo, Grogol, Sukoharjo, Jawa Tengah',
                'phone' => '(0271) 622-910',
                'whatsapp' => '+62 811-2345-681',
                'hours' => '08.00 - 22.00 WIB',
                'service_area' => 'Solo Raya & Sukoharjo',
                'rating' => 4.9,
                'review_count' => 1620,
                'is_flagship' => false,
                'facilities' => ['Cold-Chain Ikan Segar', 'In-Store Bakery', 'Parkir Luas'],
            ],
            [
                'id' => 'magelang',
                'name' => 'FreshMart Magelang Sentral',
                'city' => 'Magelang',
                'address' => 'Jl. Jenderal Sudirman No. 176, Magelang Selatan, Kota Magelang',
                'phone' => '(0293) 314-500',
                'whatsapp' => '+62 811-2345-682',
                'hours' => '07.30 - 21.30 WIB',
                'service_area' => 'Magelang & Lereng Merbabu',
                'rating' => 4.8,
                'review_count' => 980,
                'is_flagship' => false,
                'facilities' => ['Hub Panen Kopeng', 'Counter Daging Halal', 'Ruang Menyusui'],
            ],
            [
                'id' => 'semarang',
                'name' => 'FreshMart Tembalang Semarang',
                'city' => 'Semarang',
                'address' => 'Jl. Prof. Soedarto No. 88, Tembalang, Kota Semarang, Jawa Tengah',
                'phone' => '(024) 746-3210',
                'whatsapp' => '+62 811-2345-683',
                'hours' => '08.00 - 22.00 WIB',
                'service_area' => 'Semarang Selatan & Tembalang',
                'rating' => 4.9,
                'review_count' => 1290,
                'is_flagship' => false,
                'facilities' => ['In-Store Bakery', 'Salad Bar Hidroponik', 'Pojok Rempah Nusantara'],
            ],
        ];
    }
}
