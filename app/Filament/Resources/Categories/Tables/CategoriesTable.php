<?php

namespace App\Filament\Resources\Categories\Tables;

use App\Models\Category;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class CategoriesTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->label('Slug'),
                TextColumn::make('name_id')->label('Nama ID')->searchable()
                    ->description(fn(Category $record): string => $record->subtitle_id)
                    ->words(10),
                TextColumn::make('name_en')->label('Nama EN')->searchable()
                    ->description(fn(Category $record): string => $record->subtitle_en)
                    ->words(10),
                TextColumn::make('icon')->label('Icon'),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                EditAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
