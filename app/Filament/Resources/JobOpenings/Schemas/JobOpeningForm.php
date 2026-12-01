<?php

namespace App\Filament\Resources\JobOpenings\Schemas;

use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class JobOpeningForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->label('Judul Posisi')
                    ->maxLength(255)
                    ->required()
                    ->live(onBlur: true)
                    ->afterStateUpdated(function (?string $state, Set $set, string $operation) {
                        if ($operation === 'create') {
                            $set('id', 'job-' . Str::slug($state ?? ''));
                        }
                    })
                    ->validationMessages([
                        'required' => 'Judul posisi wajib diisi',
                    ]),

                TextInput::make('id')
                    ->label('Slug Lowongan')
                    ->helperText('Contoh: job-qc, job-baker. Tidak bisa diubah setelah dibuat')
                    ->maxLength(50)
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->disabledOn('edit')
                    ->validationMessages([
                        'required' => 'Slug wajib diisi',
                        'unique' => 'Slug sudah digunakan',
                    ]),

                Select::make('department')
                    ->label('Departemen')
                    ->options([
                        'Operasional Toko' => 'Operasional Toko',
                        'Rantai Dingin & Gudang' => 'Rantai Dingin & Gudang',
                        'Bakery & Fresh' => 'Bakery & Fresh',
                        'Layanan Pelanggan' => 'Layanan Pelanggan',
                    ])
                    ->required(),

                Select::make('type')
                    ->label('Tipe Pekerjaan')
                    ->options([
                        'Penuh Waktu' => 'Penuh Waktu',
                        'Paruh Waktu' => 'Paruh Waktu',
                        'Magang' => 'Magang',
                    ])
                    ->required(),

                TextInput::make('location')
                    ->label('Lokasi Penempatan')
                    ->placeholder('Contoh: Yogyakarta, Solo & Semarang')
                    ->maxLength(255)
                    ->required(),

                Textarea::make('summary')
                    ->label('Ringkasan Pekerjaan')
                    ->rows(4)
                    ->required(),

                Repeater::make('requirements')
                    ->label('Persyaratan')
                    ->simple(
                        TextInput::make('requirement')
                            ->placeholder('Contoh: Siap bekerja pada sistem shift')
                            ->required(),
                    )
                    ->addActionLabel('Tambah persyaratan')
                    ->minItems(1)
                    ->defaultItems(1)
                    ->reorderable()
                    ->columnSpanFull(),

                Toggle::make('is_active')
                    ->label('Lowongan Aktif')
                    ->helperText('Matikan untuk menyembunyikan lowongan dari website')
                    ->default(true),
            ]);
    }
}
