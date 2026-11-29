<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Table('categories', key: 'id', keyType: 'string', incrementing: false)]
#[Fillable([
    'id',
    'name_id',
    'name_en',
    'subtitle_id',
    'subtitle_en',
    'icon',
    'sort_order',
])]
class Category extends Model
{
    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
        ];
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'category_id');
    }
}
