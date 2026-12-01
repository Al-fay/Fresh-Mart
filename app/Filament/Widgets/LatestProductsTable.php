<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\Products\ProductResource;
use App\Models\Product;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;

class LatestProductsTable extends TableWidget
{
    protected static ?int $sort = 4;

    protected static ?string $heading = 'Produk Terbaru';

    protected int|string|array $columnSpan = 'full';

    public function table(Table $table): Table
    {
        return $table
            ->query(
                Product::query()
                    ->with('category') // eager load, cegah N+1
                    ->latest()
                    ->limit(5)
            )
            ->columns([
                ImageColumn::make('image_url')
                    ->label('Gambar')
                    ->disk('public')
                    ->square(),

                TextColumn::make('name_id')
                    ->label('Nama'),

                TextColumn::make('category.name_id')
                    ->label('Kategori')
                    ->badge(),

                TextColumn::make('rating')
                    ->label('Rating')
                    ->numeric(decimalPlaces: 1),

                IconColumn::make('is_featured_highlight')
                    ->label('Featured')
                    ->boolean(),

                TextColumn::make('created_at')
                    ->label('Ditambahkan')
                    ->since(),
            ])
            ->recordUrl(fn(Product $record): string => ProductResource::getUrl('view', ['record' => $record]))
            ->paginated(false);
    }
}
