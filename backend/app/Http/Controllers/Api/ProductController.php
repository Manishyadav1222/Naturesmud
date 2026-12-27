<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $bypassCache = $request->has('nocache') ||
                       $request->has('_t') ||
                       $request->has('t') ||
                       $request->has('refresh') ||
                       $request->header('Cache-Control') === 'no-cache';

        $perPage = min(max((int) ($request->per_page ?? 100), 1), 500);

        $queryFn = function () use ($request, $perPage) {
            return Product::query()
                ->select([
                    'id', 'category_id', 'name', 'slug', 'sku',
                    'description', 'short_description',
                    'price', 'compare_at_price', 'stock_quantity', 'low_stock_threshold',
                    'is_active', 'is_featured', 'is_best_seller', 'is_new',
                    'weight', 'unit', 'images',
                    'ingredients', 'nutrition_facts', 'benefits',
                    'usage_instructions', 'storage_instructions',
                    'meta_title', 'meta_description', 'meta_keywords',
                    'rating_avg', 'rating_count', 'views_count', 'sold_count',
                    'created_at', 'updated_at',
                ])
                ->with('category:id,name,slug')
                ->when($request->category, fn ($q) => $q->whereHas('category', fn ($q) => $q->where('slug', $request->category)))
                ->when($request->q, fn ($q) => $q->where(function ($sub) use ($request) {
                    $term = "%{$request->q}%";
                    $sub->where('name', 'like', $term)
                        ->orWhere('short_description', 'like', $term)
                        ->orWhere('description', 'like', $term)
                        ->orWhere('meta_keywords', 'like', $term);
                }))
                ->when($request->featured, fn ($q) => $q->where('is_featured', true))
                ->when($request->best_seller, fn ($q) => $q->where('is_best_seller', true))
                ->when($request->sort, function ($q) use ($request) {
                    match ($request->sort) {
                        'price_asc' => $q->orderBy('price'),
                        'price_desc' => $q->orderByDesc('price'),
                        'rating' => $q->orderByDesc('rating_avg'),
                        'newest' => $q->orderByDesc('created_at'),
                        default => $q->orderByDesc('sold_count'),
                    };
                }, fn ($q) => $q->orderByDesc('sold_count')->orderByDesc('id'))
                ->where('is_active', true)
                ->paginate($perPage);
        };

        if ($bypassCache) {
            $products = $queryFn();
        } else {
            $params = $request->except(['_t', 't', 'nocache', 'refresh']);
            $cacheKey = 'products_v1_' . md5(serialize($params));
            $products = Cache::remember($cacheKey, 15, $queryFn);
        }

        return response()
            ->json($products)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function show($product)
    {
        $item = $product instanceof Product
            ? $product
            : (is_numeric($product)
                ? Product::where('id', $product)->first()
                : Product::where('slug', $product)->first());

        if (!$item && !($product instanceof Product)) {
            $item = Product::where('id', (string)$product)->orWhere('slug', (string)$product)->first();
        }

        if (!$item || !$item->is_active) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $item->load('category:id,name,slug', 'reviews.user:id,name,avatar');
        $item->increment('views_count');

        return response()
            ->json($item)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function related(Request $request, $product)
    {
        $item = $product instanceof Product
            ? $product
            : (is_numeric($product)
                ? Product::where('id', $product)->first()
                : Product::where('slug', $product)->first());

        if (!$item && !($product instanceof Product)) {
            $item = Product::where('id', (string)$product)->orWhere('slug', (string)$product)->first();
        }

        if (!$item || !$item->is_active) {
            return response()->json([]);
        }

        $bypassCache = $request->has('nocache') || $request->has('_t') || $request->has('refresh');
        $queryFn = function () use ($item) {
            return Product::where('category_id', $item->category_id)
                ->where('id', '!=', $item->id)
                ->where('is_active', true)
                ->inRandomOrder()
                ->take(4)
                ->get();
        };

        $related = $bypassCache
            ? $queryFn()
            : Cache::remember("related_prod_{$item->category_id}_{$item->id}", 30, $queryFn);

        return response()
            ->json($related)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }
}