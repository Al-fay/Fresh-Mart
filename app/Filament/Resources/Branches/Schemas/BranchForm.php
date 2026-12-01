<?php

namespace App\Filament\Resources\Branches\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class BranchForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Cabang')
                    ->columns(2)
                    ->schema([
                        TextInput::make('name')
                            ->label('Nama Cabang')
                            ->maxLength(255)
                            ->required()
                            ->live(onBlur: true)
                            ->afterStateUpdated(function (?string $state, Set $set, string $operation) {
                                if ($operation === 'create') {
                                    $set('id', Str::slug(Str::after($state ?? '', 'FreshMart')));
                                }
                            })
                            ->validationMessages([
                                'required' => 'Nama cabang wajib diisi',
                            ]),

                        TextInput::make('id')
                            ->label('Slug Cabang')
                            ->helperText('Contoh: kaliurang, solo-baru. Tidak bisa diubah setelah dibuat')
                            ->maxLength(50)
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->disabledOn('edit')
                            ->validationMessages([
                                'required' => 'Slug wajib diisi',
                                'unique' => 'Slug sudah digunakan',
                            ]),

                        TextInput::make('city')
                            ->label('Kota')
                            ->maxLength(100)
                            ->required(),

                        TextInput::make('service_area')
                            ->label('Area Layanan')
                            ->placeholder('Contoh: Sleman Utara & Sekitarnya')
                            ->maxLength(255)
                            ->required(),

                        Textarea::make('address')
                            ->label('Alamat Lengkap')
                            ->rows(3)
                            ->required()
                            ->columnSpanFull(),
                    ]),

                Section::make('Kontak & Jam Operasional')
                    ->columns(3)
                    ->schema([
                        TextInput::make('phone')
                            ->label('Telepon')
                            ->tel()
                            ->maxLength(30)
                            ->required(),

                        TextInput::make('whatsapp')
                            ->label('WhatsApp')
                            ->tel()
                            ->placeholder('+62 811-2345-678')
                            ->maxLength(30)
                            ->required(),

                        TextInput::make('hours')
                            ->label('Jam Operasional')
                            ->placeholder('07.00 - 22.00 WIB')
                            ->maxLength(50)
                            ->required(),
                    ]),

                Section::make('Rating & Fasilitas')
                    ->columns(2)
                    ->schema([
                        TextInput::make('rating')
                            ->label('Rating')
                            ->numeric()
                            ->step(0.1)
                            ->minValue(0)
                            ->maxValue(5)
                            ->default(0)
                            ->required(),

                        TextInput::make('review_count')
                            ->label('Jumlah Ulasan')
                            ->numeric()
                            ->integer()
                            ->minValue(0)
                            ->default(0)
                            ->required(),

                        Select::make('facilities')
                            ->label('Fasilitas')
                            ->relationship(
                                name: 'facilities',
                                titleAttribute: 'name_id',
                                modifyQueryUsing: fn($query) => $query->where('is_active', true),
                            )
                            ->multiple()
                            ->searchable()
                            ->preload()
                            ->columnSpanFull(),

                        Toggle::make('is_flagship')
                            ->label('Cabang Flagship')
                            ->default(false),
                    ]),
            ]);
    }
}
