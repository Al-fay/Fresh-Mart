<?php

namespace App\Filament\Resources\Users\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Data Pengguna')
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextInput::make('name')
                            ->label('Nama')
                            ->maxLength(255)
                            ->required()
                            ->validationMessages([
                                'required' => 'Nama wajib diisi',
                            ]),

                        TextInput::make('email')
                            ->label('Email')
                            ->email()
                            ->maxLength(255)
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->validationMessages([
                                'required' => 'Email wajib diisi',
                                'email' => 'Format email tidak valid',
                                'unique' => 'Email sudah digunakan',
                            ]),

                        DateTimePicker::make('email_verified_at')
                            ->label('Email Diverifikasi Pada')
                            ->helperText('Kosongkan jika email belum diverifikasi')
                            ->seconds(false),
                    ]),

                Section::make('Kata Sandi')
                    ->description(fn(string $operation): ?string => $operation === 'edit'
                        ? 'Kosongkan jika tidak ingin mengubah kata sandi'
                        : null)
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextInput::make('password')
                            ->label('Kata Sandi')
                            ->password()
                            ->revealable()
                            ->minLength(8)
                            ->same('passwordConfirmation')
                            ->required(fn(string $operation): bool => $operation === 'create')
                            ->dehydrated(fn(?string $state): bool => filled($state))
                            ->validationMessages([
                                'required' => 'Kata sandi wajib diisi',
                                'min' => 'Kata sandi minimal 8 karakter',
                                'same' => 'Konfirmasi kata sandi tidak cocok',
                            ]),

                        TextInput::make('passwordConfirmation')
                            ->label('Konfirmasi Kata Sandi')
                            ->password()
                            ->revealable()
                            ->required(fn(string $operation): bool => $operation === 'create')
                            ->dehydrated(false),
                    ]),
            ]);
    }
}
