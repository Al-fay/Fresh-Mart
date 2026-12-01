<?php

namespace App\Filament\Widgets;

use App\Models\Category;
use Filament\Widgets\ChartWidget;

class ProductsByCategoryChart extends ChartWidget
{
    protected static ?int $sort = 2;

    protected ?string $heading = 'Produk per Kategori';

    protected ?string $maxHeight = '300px';

    protected int|string|array $columnSpan = 1;

    protected function getData(): array
    {
        $categories = Category::query()
            ->withCount('products')
            ->orderBy('sort_order')
            ->get();

        return [
            'datasets' => [
                [
                    'label' => 'Jumlah Produk',
                    'data' => $categories->pluck('products_count')->all(),
                    'backgroundColor' => [
                        '#16a34a',
                        '#dc2626',
                        '#0284c7',
                        '#ca8a04',
                        '#9333ea',
                        '#ea580c',
                        '#0d9488',
                        '#db2777',
                    ],
                ],
            ],
            'labels' => $categories->pluck('name_id')->all(),
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}
