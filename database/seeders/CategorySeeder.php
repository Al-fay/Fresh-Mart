<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['id' => 'sayur-buah',    'name_id' => 'Sayur & Buah',    'name_en' => 'Fresh Produce',  'subtitle_id' => 'Segar Petani',         'subtitle_en' => 'Farm Harvest',       'icon' => 'nutrition'],
            ['id' => 'daging-halal',  'name_id' => 'Daging Halal',    'name_en' => 'Halal Meat',     'subtitle_id' => 'Sapi & Unggas',        'subtitle_en' => 'Beef & Poultry',     'icon' => 'kebab_dining'],
            ['id' => 'ikan-segar',    'name_id' => 'Ikan Segar',      'name_en' => 'Fresh Seafood',  'subtitle_id' => 'Tangkapan Hari Ini',   'subtitle_en' => 'Daily Catch',        'icon' => 'phishing'],
            ['id' => 'sembako',       'name_id' => 'Sembako',         'name_en' => 'Pantry Staples', 'subtitle_id' => 'Beras, Minyak, Gula',  'subtitle_en' => 'Rice, Oil, Sugar',   'icon' => 'kitchen'],
            ['id' => 'susu-telur',    'name_id' => 'Susu & Telur',    'name_en' => 'Dairy & Eggs',   'subtitle_id' => 'Organik Nutrisi',      'subtitle_en' => 'Organic Nutrition',  'icon' => 'egg'],
            ['id' => 'roti-olahan',   'name_id' => 'Roti Olahan',     'name_en' => 'Artisan Bakery', 'subtitle_id' => 'Panggang Tiap Pagi',   'subtitle_en' => 'Baked Daily',        'icon' => 'bakery_dining'],
            ['id' => 'bumbu-dapur',   'name_id' => 'Bumbu Dapur',     'name_en' => 'Spices & Herbs', 'subtitle_id' => 'Rempah Nusantara',     'subtitle_en' => 'Local Spices',       'icon' => 'soup_kitchen'],
            ['id' => 'minuman-sehat', 'name_id' => 'Minuman Sehat',   'name_en' => 'Healthy Drinks', 'subtitle_id' => 'Jus & Camilan',        'subtitle_en' => 'Juice & Snacks',     'icon' => 'local_cafe'],
        ];

        foreach ($categories as $index => $category) {
            Category::updateOrCreate(
                ['id' => $category['id']],
                $category + ['sort_order' => $index + 1],
            );
        }
    }
}
