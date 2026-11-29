<?php

namespace App\Models\Concerns;

trait HasLocalizedFields
{
    public function localized(string $field): ?string
    {
        $locale = app()->getLocale();
        $fallback = config('app.fallback_locale');

        return $this->getAttribute("{$field}_{$locale}")
            ?? $this->getAttribute("{$field}_{$fallback}");
    }
}
