<?php

namespace App\Filament\Resources\JobOpenings\Schemas;

use Filament\Infolists\Components\IconEntry;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;

class JobOpeningInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([

                Section::make('Informasi Lowongan')
                    ->description('Informasi dasar mengenai posisi pekerjaan yang dibuka.')
                    ->icon(Heroicon::OutlinedBriefcase)
                    ->iconColor('primary')
                    ->columns(2)
                    ->columnSpanFull()
                    ->compact()
                    ->schema([
                        TextEntry::make('id')
                            ->label('ID Lowongan')
                            ->icon(Heroicon::OutlinedHashtag)
                            ->copyable()
                            ->color('gray'),

                        TextEntry::make('title')
                            ->label('Nama Posisi')
                            ->icon(Heroicon::OutlinedBriefcase)
                            ->weight('bold')
                            ->size('lg')
                            ->color('primary'),
                    ]),

                Section::make('Detail Pekerjaan')
                    ->description('Lokasi, departemen, dan jenis pekerjaan.')
                    ->icon(Heroicon::OutlinedBuildingOffice2)
                    ->iconColor('info')
                    ->columns(3)
                    ->columnSpanFull()
                    ->compact()
                    ->schema([
                        TextEntry::make('department')
                            ->label('Departemen')
                            ->icon(Heroicon::OutlinedBuildingOffice)
                            ->placeholder('Belum ditentukan')
                            ->weight('medium'),

                        TextEntry::make('location')
                            ->label('Lokasi Kerja')
                            ->icon(Heroicon::OutlinedMapPin)
                            ->placeholder('Belum ditentukan')
                            ->weight('medium'),

                        TextEntry::make('type')
                            ->label('Tipe Pekerjaan')
                            ->badge()
                            ->color('info')
                            ->icon(Heroicon::OutlinedClock)
                            ->placeholder('Belum ditentukan'),
                    ]),

                Section::make('Ringkasan & Persyaratan')
                    ->description('Gambaran pekerjaan dan kualifikasi yang dibutuhkan.')
                    ->icon(Heroicon::OutlinedDocumentText)
                    ->iconColor('success')
                    ->columns(2)
                    ->columnSpanFull()
                    ->schema([
                        TextEntry::make('summary')
                            ->label('Ringkasan Pekerjaan')
                            ->placeholder('Belum ada ringkasan pekerjaan.')
                            ->prose()
                            ->columnSpanFull(),

                        TextEntry::make('requirements')
                            ->label('Persyaratan Kandidat')
                            ->placeholder('Belum ada persyaratan.')
                            ->prose()
                            ->columnSpanFull(),

                        TextEntry::make('is_active')
                            ->label('Keterangan Status')
                            ->badge()
                            ->formatStateUsing(fn($state) => $state ? 'Aktif' : 'Tidak Aktif')
                            ->color(fn($state) => $state ? 'success' : 'danger'),
                    ]),

                Section::make('Riwayat Aktivitas')
                    ->description('Informasi waktu pembuatan dan perubahan data.')
                    ->icon(Heroicon::OutlinedClock)
                    ->iconColor('gray')
                    ->columns(2)
                    ->columnSpanFull()
                    ->collapsed()
                    ->schema([
                        TextEntry::make('created_at')
                            ->label('Tanggal Dibuat')
                            ->dateTime('d F Y, H:i')
                            ->icon(Heroicon::OutlinedCalendarDays)
                            ->color('gray'),

                        TextEntry::make('updated_at')
                            ->label('Terakhir Diperbarui')
                            ->dateTime('d F Y, H:i')
                            ->icon(Heroicon::OutlinedArrowPath)
                            ->color('gray'),
                    ]),
            ]);
    }
}
