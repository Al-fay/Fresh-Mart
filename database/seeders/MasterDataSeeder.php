<?php

namespace Database\Seeders;

use App\Models\Certification;
use App\Models\Facility;
use App\Models\Tag;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class MasterDataSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedMaster(Tag::class, [
            'Favorit Keluarga'  => 'Family Favorite',
            'Organik Lokal'     => 'Local Organic',
            'Pilihan Ibu Bijak' => "Smart Mom's Choice",
        ]);

        $this->seedMaster(Certification::class, [
            'Panen Subuh'         => 'Dawn Harvest',
            'Bebas Pestisida'     => 'Pesticide-Free',
            'Petani Pemalang'     => 'Pemalang Farmers',
            'Sortir Grade A'      => 'Grade A Sorted',
            'Halal MUI'           => 'Halal MUI',
            'NKV Tersertifikasi'  => 'NKV Certified',
            'Rantai Dingin'       => 'Cold Chain',
            'Hidroponik Bersih'   => 'Clean Hydroponic',
            'Siap Santap'         => 'Ready to Eat',
            'Organik Lokal'       => 'Local Organic',
            'BPOM Fresh'          => 'BPOM Fresh',
            'Grade Export'        => 'Export Grade',
            'Matang Pohon'        => 'Tree-Ripened',
            'Bebas Pemutih'       => 'Bleach-Free',
            'Rantai Dingin 0-2°C' => 'Cold Chain 0-2°C',
            'Bebas Hormon'        => 'Hormone-Free',
            'BPOM MD'             => 'BPOM MD',
            'Uji Lab Murni'       => 'Lab-Tested Pure',
            'Tanpa Pengawet'      => 'No Preservatives',
            'RPH NKV'             => 'RPH NKV',
            'Tangkapan Harian'    => 'Daily Catch',
            'Tanpa Formalin'      => 'Formalin-Free',
            'BPOM RI'             => 'BPOM RI',
            'Petani Temanggung'   => 'Temanggung Farmers',
            'Grade A'             => 'Grade A',
            'P-IRT Terdaftar'     => 'P-IRT Registered',
            'Fresh Daily'         => 'Fresh Daily',
        ]);

        $this->seedMaster(Facility::class, [
            'In-Store Bakery'            => 'In-Store Bakery',
            'Counter Daging Halal'       => 'Halal Meat Counter',
            'Cold-Chain Storage'         => 'Cold-Chain Storage',
            'Parkir Luas'                => 'Spacious Parking',
            'Salad Bar Hidroponik'       => 'Hydroponic Salad Bar',
            'Pojok Produk UMKM'          => 'SME Products Corner',
            'Pojok UMKM Lokal'           => 'Local SME Corner',
            'Area Parkir Ramah Keluarga' => 'Family-Friendly Parking Area',
            'Cold-Chain Ikan Segar'      => 'Fresh Fish Cold Chain',
            'Hub Panen Kopeng'           => 'Kopeng Harvest Hub',
            'Ruang Menyusui'             => 'Nursing Room',
            'Pojok Rempah Nusantara'     => 'Nusantara Spice Corner',
        ]);
    }

    /**
     * @param  class-string  $model
     * @param  array<string, string>  $items  nama Indonesia => nama Inggris
     */
    private function seedMaster(string $model, array $items): void
    {
        foreach ($items as $nameId => $nameEn) {
            $model::updateOrCreate(
                ['slug' => Str::slug($nameId)],
                ['name_id' => $nameId, 'name_en' => $nameEn, 'is_active' => true],
            );
        }
    }
}
