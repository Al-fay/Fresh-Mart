<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CategoryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nameId' => $this->name_id,
            'nameEn' => $this->name_en,
            'subtitleId' => $this->subtitle_id,
            'subtitleEn' => $this->subtitle_en,
            'icon' => $this->icon,
        ];
    }
}
