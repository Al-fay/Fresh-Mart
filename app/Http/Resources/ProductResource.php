<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $imageUrl = $this->resolveImageUrl();

        return [
            'id' => $this->id,
            'name' => $this->name_id,
            'nameEn' => $this->name_en,
            'category' => $this->category_id,
            'origin' => $this->origin,
            'badge' => $this->when(filled($this->badge), $this->badge),
            'badgeTone' => $this->when(filled($this->badge_tone), $this->badge_tone),
            'description' => $this->description_id,
            'descriptionEn' => $this->description_en,
            'nutritionNote' => $this->nutrition_note,
            'storageNote' => $this->storage_note,
            'rating' => (float) $this->rating,
            'imageUrl' => $this->when(filled($imageUrl), $imageUrl),
            'fallbackIcon' => $this->fallback_icon,
            'isFeaturedHighlight' => (bool) $this->is_featured_highlight,
            'tags' => $this->whenLoaded('tags', fn() => $this->tags->pluck('name_id')->values(), []),
            'unitLabel' => $this->unit_label,
            'certifications' => $this->whenLoaded('certifications', fn() => $this->certifications->pluck('name_id')->values(), []),
        ];
    }

    private function resolveImageUrl(): ?string
    {
        $path = $this->image_url;

        if (blank($path)) {
            return null;
        }

        return Str::startsWith($path, ['http://', 'https://'])
            ? $path
            : Storage::disk('public')->url($path);
    }
}
