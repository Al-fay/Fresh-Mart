<?php

namespace App\Filament\Resources\Products\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Components\Wizard;
use Filament\Schemas\Components\Wizard\Step;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class ProductForm
{
    public static function steps(): array
    {
        return [

            Step::make('Informasi Produk')
                ->description('Informasi dasar produk')
                ->icon('heroicon-o-shopping-bag')
                ->schema([
                    TextInput::make('name_id')
                        ->label('Nama Indonesia')
                        ->maxLength(100)
                        ->required()
                        ->live(onBlur: true)
                        ->afterStateUpdated(function (?string $state, Set $set, string $operation) {
                            if ($operation === 'create') {
                                $set('id', Str::slug($state ?? ''));
                            }
                        })
                        ->validationMessages([
                            'required' => 'Nama Indonesia wajib diisi',
                        ]),

                    TextInput::make('name_en')
                        ->label('Nama Inggris')
                        ->maxLength(100)
                        ->required()
                        ->validationMessages([
                            'required' => 'Nama Inggris wajib diisi',
                        ]),

                    TextInput::make('id')
                        ->label('Slug Produk')
                        ->helperText('Contoh: hl-wortel, pop-tomat. Tidak bisa diubah setelah dibuat')
                        ->maxLength(50)
                        ->required()
                        ->unique(ignoreRecord: true)
                        ->disabledOn('edit')
                        ->validationMessages([
                            'required' => 'Slug wajib diisi',
                            'unique' => 'Slug sudah digunakan',
                        ]),

                    Select::make('category_id')
                        ->label('Kategori')
                        ->relationship('category', 'name_id')
                        ->searchable()
                        ->preload()
                        ->required()
                        ->validationMessages([
                            'required' => 'Kategori wajib dipilih',
                        ]),
                ]),

            Step::make('Deskripsi Produk')
                ->description('Deskripsi dan asal produk')
                ->icon('heroicon-o-document-text')
                ->schema([
                    Textarea::make('description_id')
                        ->label('Deskripsi Indonesia')
                        ->rows(5)
                        ->required(),

                    Textarea::make('description_en')
                        ->label('Deskripsi Inggris')
                        ->rows(5)
                        ->required(),

                    TextInput::make('origin')
                        ->label('Asal Produk')
                        ->placeholder('Contoh: Jawa Tengah')
                        ->maxLength(255)
                        ->required(),
                ]),

            Step::make('Informasi Tambahan')
                ->description('Nutrisi dan penyimpanan')
                ->icon('heroicon-o-information-circle')
                ->schema([
                    Textarea::make('nutrition_note')
                        ->label('Catatan Nutrisi')
                        ->rows(4)
                        ->required(),

                    Textarea::make('storage_note')
                        ->label('Cara Penyimpanan')
                        ->rows(4)
                        ->required(),

                    TextInput::make('unit_label')
                        ->label('Label Satuan')
                        ->placeholder('Contoh: Kemasan 500g, 1 Sisir Pilihan')
                        ->required()
                        ->maxLength(255),
                ]),

            // BARU: relasi ke master data
            Step::make('Tag & Sertifikasi')
                ->description('Label dan sertifikasi produk')
                ->icon('heroicon-o-tag')
                ->schema([
                    Select::make('tags')
                        ->label('Tag')
                        ->relationship(
                            name: 'tags',
                            titleAttribute: 'name_id',
                            modifyQueryUsing: fn($query) => $query->where('is_active', true),
                        )
                        ->multiple()
                        ->searchable()
                        ->preload(),

                    Select::make('certifications')
                        ->label('Sertifikasi')
                        ->relationship(
                            name: 'certifications',
                            titleAttribute: 'name_id',
                            modifyQueryUsing: fn($query) => $query->where('is_active', true),
                        )
                        ->multiple()
                        ->searchable()
                        ->preload(),
                ]),

            Step::make('Media dan Tampilan')
                ->description('Gambar, badge, dan rating')
                ->icon('heroicon-o-photo')
                ->schema([
                    TextInput::make('badge')
                        ->label('Badge')
                        ->placeholder('Contoh: Organik, Terlaris'),

                    Select::make('badge_tone')
                        ->label('Warna Badge')
                        ->options([
                            'primary' => 'Primary',
                            'secondary' => 'Secondary',
                            'tertiary' => 'Tertiary',
                            'primary-container' => 'Primary Container',
                        ])
                        ->placeholder('Pilih warna badge'),

                    TextInput::make('rating')
                        ->label('Rating')
                        ->numeric()
                        ->step(0.1)
                        ->minValue(0)
                        ->maxValue(5)
                        ->default(0)
                        ->required(),

                    FileUpload::make('image_url')
                        ->label('Gambar Produk')
                        ->helperText('Format JPG, PNG, atau WebP. Maksimal 2 MB')
                        ->image()
                        ->disk('public')
                        ->directory('products')
                        ->visibility('public')
                        ->maxSize(2048)
                        ->imagePreviewHeight('160')
                        ->openable()
                        ->downloadable(),

                    TextInput::make('fallback_icon')
                        ->label('Fallback Icon')
                        ->helperText('Nama Material Symbols, contoh: nutrition, kebab_dining, egg')
                        ->maxLength(50)
                        ->required(),

                    Toggle::make('is_featured_highlight')
                        ->label('Featured Highlight')
                        ->helperText('Tampilkan produk sebagai highlight')
                        ->default(false),
                ]),
        ];
    }

    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Wizard::make(self::steps())
                    ->columnSpanFull()
                    ->persistStepInQueryString(),
            ]);
    }
}
