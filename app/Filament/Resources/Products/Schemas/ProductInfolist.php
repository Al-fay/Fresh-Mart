<?php

namespace App\Filament\Resources\Products\Schemas;

use Filament\Infolists\Components\IconEntry;
use Filament\Infolists\Components\ImageEntry;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

class ProductInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Produk')
                    ->icon(Heroicon::OutlinedShoppingBag)
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextEntry::make('name_id')
                            ->label('Nama Indonesia'),

                        TextEntry::make('name_en')
                            ->label('Nama Inggris'),

                        TextEntry::make('id')
                            ->label('Slug Produk')
                            ->badge()
                            ->color('gray')
                            ->copyable(),

                        TextEntry::make('category.name_id')
                            ->label('Kategori')
                            ->badge(),

                        TextEntry::make('origin')
                            ->label('Asal Produk'),

                        TextEntry::make('unit_label')
                            ->label('Label Satuan'),
                    ]),

                Section::make('Deskripsi')
                    ->icon(Heroicon::OutlinedDocumentText)
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextEntry::make('description_id')
                            ->label('Deskripsi Indonesia'),

                        TextEntry::make('description_en')
                            ->label('Deskripsi Inggris'),

                        TextEntry::make('nutrition_note')
                            ->label('Catatan Nutrisi'),

                        TextEntry::make('storage_note')
                            ->label('Cara Penyimpanan'),
                    ]),

                Section::make('Tag & Sertifikasi')
                    ->icon(Heroicon::OutlinedTag)
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextEntry::make('tags.name_id')
                            ->label('Tag')
                            ->badge()
                            ->color('success')
                            ->placeholder('Belum ada tag'),

                        TextEntry::make('certifications.name_id')
                            ->label('Sertifikasi')
                            ->badge()
                            ->color('info')
                            ->placeholder('Belum ada sertifikasi'),
                    ]),

                Section::make('Media & Tampilan')
                    ->icon(Heroicon::OutlinedPhoto)
                    ->columns(3)
                    ->columnSpanFull()
                    ->schema([
                        ImageEntry::make('image_url')
                            ->label('Gambar')
                            ->imageHeight(160)
                            ->imageWidth(240)
                            ->checkFileExistence(false)
                            ->placeholder('Tidak ada gambar'),

                        TextEntry::make('badge')
                            ->label('Badge')
                            ->badge()
                            ->color(fn(?string $state, $record): string => match ($record->badge_tone) {
                                'primary' => 'primary',
                                'secondary' => 'gray',
                                'tertiary' => 'warning',
                                'primary-container' => 'info',
                                default => 'gray',
                            })
                            ->placeholder('Tanpa badge'),

                        TextEntry::make('rating')
                            ->label('Rating')
                            ->numeric(decimalPlaces: 1)
                            ->icon(Heroicon::Star)
                            ->iconColor('warning'),

                        TextEntry::make('fallback_icon')
                            ->label('Fallback Icon'),

                        IconEntry::make('is_featured_highlight')
                            ->label('Featured Highlight')
                            ->boolean(),

                        TextEntry::make('badge_tone')
                            ->label('Warna Badge')
                            ->placeholder('-'),
                    ]),

                Section::make('Riwayat')
                    ->columns(2)
                    ->columnSpanFull()
                    ->collapsed()
                    ->schema([
                        TextEntry::make('created_at')
                            ->label('Dibuat')
                            ->dateTime('d M Y, H:i'),

                        TextEntry::make('updated_at')
                            ->label('Terakhir diubah')
                            ->dateTime('d M Y, H:i'),
                    ]),
            ]);
    }
}
