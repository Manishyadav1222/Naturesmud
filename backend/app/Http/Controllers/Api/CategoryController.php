<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $bypassCache = $request->has('nocache') ||
                       $request->has('_t') ||
                       $request->has('refresh') ||
                       $request->header('Cache-Control') === 'no-cache';

        $queryFn = function () {
            return Category::withCount(['products' => fn ($q) => $q->where('is_active', true)])
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('name')
                ->get();
        };

        $categories = $bypassCache
            ? $queryFn()
            : Cache::remember('categories_active_v1', 60, $queryFn);

        return response()
            ->json($categories)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function show(Category $category)
    {
        abort_unless($category->is_active, 404);

        return response()
            ->json($category->load(['products' => fn ($q) => $q->where('is_active', true)->orderByDesc('sold_count')->orderByDesc('id')]))
            ->header('Cache-Control', 'no-store, must-revalidate');
    }
}