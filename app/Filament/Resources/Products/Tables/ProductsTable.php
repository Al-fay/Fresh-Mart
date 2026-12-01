<?php

namespace App\Filament\Resources\Products\Tables;

use App\Models\Product;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Enums\RecordActionsPosition;
use Filament\Tables\Table;

class ProductsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name_id')->label('Nama ID')->searchable(),
                TextColumn::make('name_en')->label('Nama EN')->searchable(),
                ToggleColumn::make('is_featured_highlight')->label('Sorotan Unggulan'),
                ImageColumn::make('image_url')
                    ->label('Gambar')
                    ->imageSize(80)
                    ->square()
                    ->checkFileExistence(false)
                    ->extraImgAttributes([
                        'class' => 'cursor-zoom-in',
                    ])
            ])
            ->filters([
                //
            ])
            ->recordActions([
                ViewAction::make(),
                EditAction::make(),
            ], position: RecordActionsPosition::BeforeColumns)
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
