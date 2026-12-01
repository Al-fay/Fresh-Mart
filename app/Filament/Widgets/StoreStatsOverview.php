<?php

namespace App\Filament\Widgets;

use App\Models\Branch;
use App\Models\Category;
use App\Models\JobOpening;
use App\Models\Product;
use App\Models\Testimonial;
use Filament\Support\Icons\Heroicon;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StoreStatsOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected function getStats(): array
    {
        $totalProducts = Product::count();
        $featuredProducts = Product::where('is_featured_highlight', true)->count();
        $totalBranches = Branch::count();
        $totalCities = Branch::distinct()->count('city');

        return [
            Stat::make('Total Produk', $totalProducts)
                ->description("{$featuredProducts} produk featured")
                ->descriptionIcon(Heroicon::Star)
                ->color('success'),

            Stat::make('Kategori', Category::count())
                ->description('Kategori produk')
                ->descriptionIcon(Heroicon::Squares2x2)
                ->color('info'),

            Stat::make('Cabang', $totalBranches)
                ->description("Tersebar di {$totalCities} daerah")
                ->descriptionIcon(Heroicon::MapPin)
                ->color('primary'),

            Stat::make('Lowongan Aktif', JobOpening::where('is_active', true)->count())
                ->description('Tayang di halaman karier')
                ->descriptionIcon(Heroicon::Briefcase)
                ->color('warning'),

            Stat::make('Testimoni Tayang', Testimonial::where('is_published', true)->count())
                ->description('Tampil di website')
                ->descriptionIcon(Heroicon::ChatBubbleLeftRight)
                ->color('gray'),
        ];
    }
}
