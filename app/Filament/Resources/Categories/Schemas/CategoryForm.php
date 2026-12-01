<?php

namespace App\Filament\Resources\Categories\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class CategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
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

                TextInput::make('subtitle_id')
                    ->label('Subtitle Indonesia')
                    ->maxLength(255)
                    ->required()
                    ->validationMessages([
                        'required' => 'Subtitle Indonesia wajib diisi',
                    ]),

                TextInput::make('subtitle_en')
                    ->label('Subtitle Inggris')
                    ->maxLength(255)
                    ->required()
                    ->validationMessages([
                        'required' => 'Subtitle Inggris wajib diisi',
                    ]),

                TextInput::make('id')
                    ->label('Slug')
                    ->helperText('Contoh: sayur-buah. Tidak bisa diubah setelah dibuat')
                    ->maxLength(50)
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->disabledOn('edit')
                    ->validationMessages([
                        'required' => 'Slug wajib diisi',
                        'unique' => 'Slug sudah digunakan',
                    ]),

                TextInput::make('icon')
                    ->label('Ikon')
                    ->helperText('Nama Material Symbols, contoh: nutrition, egg, bakery_dining')
                    ->maxLength(50)
                    ->required(),

                TextInput::make('sort_order')
                    ->label('Urutan Tampil')
                    ->numeric()
                    ->integer()
                    ->minValue(0)
                    ->default(0)
                    ->required(),
            ]);
    }
}
