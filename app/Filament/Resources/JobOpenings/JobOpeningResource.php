<?php

namespace App\Filament\Resources\JobOpenings;

use App\Filament\Resources\JobOpenings\Pages\CreateJobOpening;
use App\Filament\Resources\JobOpenings\Pages\EditJobOpening;
use App\Filament\Resources\JobOpenings\Pages\ListJobOpenings;
use App\Filament\Resources\JobOpenings\Pages\ViewJobOpening;
use App\Filament\Resources\JobOpenings\Schemas\JobOpeningForm;
use App\Filament\Resources\JobOpenings\Schemas\JobOpeningInfolist;
use App\Filament\Resources\JobOpenings\Tables\JobOpeningsTable;
use App\Models\JobOpening;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Override;

class JobOpeningResource extends Resource
{
    protected static ?string $model = JobOpening::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::Briefcase;

    protected static ?string $navigationLabel = 'Karir';

    protected static ?string $pluralModelLabel = 'Lowongan Kerja';

    protected static ?string $modelLabel = 'Lowongan Kerja';

    protected static ?string $breadcrumb = 'Lowongan Kerja';

    protected static ?string $recordTitleAttribute = 'title';

    public static function getGloballySearchableAttributes(): array
    {
        return [
            'title',
            'department',
            'location',
            'type',
            'summary',
            'requirements',
        ];
    }

    public static function form(Schema $schema): Schema
    {
        return JobOpeningForm::configure($schema);
    }

    #[Override]
    public static function infolist(Schema $schema): Schema
    {
        return JobOpeningInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return JobOpeningsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListJobOpenings::route('/'),
            'create' => CreateJobOpening::route('/create'),
            'view' => ViewJobOpening::route('/{record}'),
            'edit' => EditJobOpening::route('/{record}/edit'),
        ];
    }
}
