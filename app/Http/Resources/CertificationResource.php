<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CertificationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'nameId' => $this->name_id,
            'nameEn' => $this->name_en,
            'productsCount' => (int) ($this->products_count ?? 0),
        ];
    }
}
