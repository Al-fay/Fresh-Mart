<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Branch */
class BranchResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'city' => $this->city,
            'address' => $this->address,
            'phone' => $this->phone,
            'whatsapp' => $this->whatsapp,
            'hours' => $this->hours,
            'serviceArea' => $this->service_area,
            'rating' => (float) $this->rating,
            'reviewCount' => (int) $this->review_count,
            'facilities' => $this->whenLoaded('facilities', fn() => $this->facilities->pluck('name_id')->values(), []),
            'isFlagship' => (bool) $this->is_flagship,
        ];
    }
}
