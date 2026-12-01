<?php

namespace App\Filament\Widgets;

use App\Models\Branch;
use Filament\Widgets\ChartWidget;
use Illuminate\Support\Str;

class BranchReviewsChart extends ChartWidget
{
    protected static ?int $sort = 3;

    protected ?string $heading = 'Ulasan per Cabang';

    protected ?string $maxHeight = '300px';

    protected int|string|array $columnSpan = 1;

    protected function getData(): array
    {
        $branches = Branch::query()
            ->orderByDesc('review_count')
            ->get(['name', 'review_count']);

        return [
            'datasets' => [
                [
                    'label' => 'Jumlah Ulasan',
                    'data' => $branches->pluck('review_count')->all(),
                    'backgroundColor' => '#16a34a',
                    'borderRadius' => 6,
                ],
            ],
            'labels' => $branches
                ->map(fn(Branch $branch) => Str::of($branch->name)->after('FreshMart ')->toString())
                ->all(),
        ];
    }

    protected function getType(): string
    {
        return 'bar';
    }
}
