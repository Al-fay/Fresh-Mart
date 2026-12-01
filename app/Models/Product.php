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
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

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
    'unit_label',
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

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    public function certifications(): BelongsToMany
    {
        return $this->belongsToMany(Certification::class);
    }

    #[Scope]
    protected function withTag(Builder $query, string $slug): void
    {
        $query->whereHas('tags', fn(Builder $q) => $q->where('slug', $slug));
    }

    protected $appends = ['image_src'];

    protected function imageSrc(): Attribute
    {
        return Attribute::get(function () {
            $path = $this->image_url;

            if (blank($path)) {
                return null;
            }

            return Str::startsWith($path, ['http://', 'https://'])
                ? $path
                : Storage::disk('public')->url($path);
        });
    }
}
