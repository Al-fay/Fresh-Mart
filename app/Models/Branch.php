<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

#[Table('branches', key: 'id', keyType: 'string', incrementing: false)]
#[Fillable([
    'id',
    'name',
    'city',
    'address',
    'phone',
    'whatsapp',
    'hours',
    'service_area',
    'rating',
    'review_count',
    'facilities',
    'is_flagship',
])]
class Branch extends Model
{
    protected function casts(): array
    {
        return [
            'rating' => 'decimal:1',
            'review_count' => 'integer',
            'facilities' => 'array',
            'is_flagship' => 'boolean',
        ];
    }

    #[Scope]
    protected function inCity(Builder $query, string $city): void
    {
        $query->where('city', $city);
    }
}
