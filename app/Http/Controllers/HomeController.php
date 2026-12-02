<?php

namespace App\Http\Controllers;

use App\Http\Resources\BranchResource;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\CertificationResource;
use App\Http\Resources\JobOpeningResource;
use App\Http\Resources\ProductResource;
use App\Http\Resources\TestimonialResource;
use App\Models\Branch;
use App\Models\Category;
use App\Models\Certification;
use App\Models\JobOpening;
use App\Models\Product;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $products = Product::query()
            ->with([
                'tags' => fn($query) => $query->where('is_active', true),
                'certifications' => fn($query) => $query->where('is_active', true),
            ])
            ->orderByDesc('is_featured_highlight')
            ->orderBy('created_at')
            ->orderBy('id')
            ->get();

        $featured = $products->where('is_featured_highlight', true)->take(4)->values();
        $showcase = $products->where('is_featured_highlight', false)->sortByDesc('created_at')->take(8)->values();

        $categories = Category::query()->orderBy('sort_order')->get();

        $certifications = Certification::query()
            ->where('is_active', true)
            ->whereHas('products')
            ->withCount('products')
            ->orderBy('name_id')
            ->get();

        $branches = Branch::query()
            ->with(['facilities' => fn($query) => $query->where('is_active', true)])
            ->orderByDesc('is_flagship')
            ->orderBy('created_at')
            ->orderBy('id')
            ->get();

        $branchesCount = $branches->count();

        $jobOpenings = JobOpening::query()
            ->where('is_active', true)
            ->orderBy('created_at')
            ->orderBy('id')
            ->get();

        $testimonials = Testimonial::query()
            ->where('is_published', true)
            ->oldest()
            ->get();

        return Inertia::render('welcome', [
            'categories' => CategoryResource::collection($categories)->resolve(),
            'certifications' => CertificationResource::collection($certifications)->resolve(),
            'products' => ProductResource::collection($products)->resolve(),
            'featuredProducts' => ProductResource::collection($featured)->resolve(),
            'showcaseProducts' => ProductResource::collection($showcase)->resolve(),
            'branches' => BranchResource::collection($branches)->resolve(),
            'branchesCount' => $branchesCount,
            'jobOpenings' => JobOpeningResource::collection($jobOpenings)->resolve(),
            'testimonials' => TestimonialResource::collection($testimonials)->resolve(),
        ]);
    }
}
