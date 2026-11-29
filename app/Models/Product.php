<?php

namespace App\Models;

use App\Models\Concerns\HasLocalizedFields;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Table('products', key: 'id', keyType: 'string', incrementing: false)]
#[Fillable([
    'id',
    'category_id',
    'name_id',
    'name_en',
    'description_id',
    'description_en',
    'origin',
    'badge',
    'badge_tone',
    'nutrition_note',
    'storage_note',
    'rating',
    'image_url',
    'fallback_icon',
    'is_featured_highlight',
    'tags',
    'unit_label',
    'certifications',
])]
class Product extends Model
{
    use HasLocalizedFields;

    protected function name(): Attribute
    {
        return Attribute::get(fn() => $this->localized('name'));
    }

    protected function description(): Attribute
    {
        return Attribute::get(fn() => $this->localized('description'));
    }
    protected function casts(): array
    {
        return [
            'rating' => 'decimal:1',
            'is_featured_highlight' => 'boolean',
            'tags' => 'array',
            'certifications' => 'array',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id');
    }

    #[Scope]
    protected function featured(Builder $query): void
    {
        $query->where('is_featured_highlight', true);
    }

    #[Scope]
    protected function inCategory(Builder $query, string $categoryId): void
    {
        if ($categoryId !== 'all') {
            $query->where('category_id', $categoryId);
        }
    }

    #[Scope]
    protected function withTag(Builder $query, string $tag): void
    {
        $query->whereJsonContains('tags', $tag);
    }
}
