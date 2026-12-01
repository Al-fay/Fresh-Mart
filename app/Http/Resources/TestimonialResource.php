<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TestimonialResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'quote' => $this->quote,
            'initials' => $this->initials,
            'name' => $this->name,
            'role' => $this->role,
        ];
    }
}
