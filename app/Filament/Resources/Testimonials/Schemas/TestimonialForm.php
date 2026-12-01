<?php

namespace App\Filament\Resources\Testimonials\Schemas;

use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class TestimonialForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->label('Nama')
                    ->maxLength(255)
                    ->required()
                    ->validationMessages([
                        'required' => 'Nama wajib diisi',
                    ]),

                TextInput::make('initials')
                    ->label('Inisial')
                    ->helperText('Tampil pada avatar, contoh: NR')
                    ->maxLength(5)
                    ->required(),

                TextInput::make('role')
                    ->label('Keterangan')
                    ->placeholder('Contoh: Pengunjung Cabang Kaliurang')
                    ->maxLength(255)
                    ->required(),

                Textarea::make('quote')
                    ->label('Testimoni')
                    ->helperText('Tulis tanpa tanda kutip, karena tanda kutip ditambahkan di tampilan')
                    ->rows(5)
                    ->required()
                    ->columnSpanFull(),

                Toggle::make('is_published')
                    ->label('Tayangkan di website')
                    ->default(true),
            ]);
    }
}
