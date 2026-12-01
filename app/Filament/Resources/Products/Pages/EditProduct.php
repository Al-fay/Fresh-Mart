<?php

namespace App\Filament\Resources\Products\Pages;

use App\Filament\Resources\Products\ProductResource;
use App\Filament\Resources\Products\Schemas\ProductForm;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\CreateRecord\Concerns\HasWizard;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Support\Str;

class EditProduct extends EditRecord
{
    use HasWizard;

    protected static string $resource = ProductResource::class;

    protected function getSteps(): array
    {
        return ProductForm::steps();
    }

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $current = $this->record->image_url;

        if (blank($data['image_url'] ?? null) && Str::startsWith((string) $current, ['http://', 'https://'])) {
            $data['image_url'] = $current;
        }

        return $data;
    }
}
