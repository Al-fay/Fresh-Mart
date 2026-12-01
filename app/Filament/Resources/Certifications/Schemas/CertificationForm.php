<?php

namespace App\Filament\Resources\Certifications\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class CertificationForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name_id')
                    ->label('Nama Indonesia')
                    ->maxLength(255)
                    ->required()
                    ->live(onBlur: true)
                    ->afterStateUpdated(function (?string $state, Set $set, string $operation) {
                        // Slug otomatis hanya saat membuat data baru
                        if ($operation === 'create') {
                            $set('slug', Str::slug($state ?? ''));
                        }
                    })
                    ->validationMessages([
                        'required' => 'Nama Indonesia wajib diisi',
                    ]),

                TextInput::make('name_en')
                    ->label('Nama Inggris')
                    ->maxLength(255)
                    ->required()
                    ->validationMessages([
                        'required' => 'Nama Inggris wajib diisi',
                    ]),

                TextInput::make('slug')
                    ->label('Slug')
                    ->helperText('Contoh: halal-mui')
                    ->maxLength(100)
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->validationMessages([
                        'required' => 'Slug wajib diisi',
                        'unique' => 'Slug sudah digunakan',
                    ]),

                Toggle::make('is_active')
                    ->label('Aktif')
                    ->helperText('Nonaktifkan agar tidak muncul di pilihan baru, tanpa menghapus data')
                    ->default(true),
            ]);
    }
}
