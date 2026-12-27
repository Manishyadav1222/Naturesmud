<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\BlogPost;
use App\Models\Page;
use App\Models\Recipe;

class ContentController extends Controller
{
    public function banners()
    {
        return response()->json(
            Banner::where('is_active', true)->orderBy('sort_order')->get()
        );
    }

    public function blogPosts(\Illuminate\Http\Request $request)
    {
        $perPage = min(max((int) ($request->per_page ?? 20), 1), 500);
        $query = BlogPost::where('is_published', true);
        
        if ($request->category) {
            $query->where('category', $request->category);
        }
        
        // Allow filtering by featured posts
        if ($request->has('featured') && filter_var($request->featured, FILTER_VALIDATE_BOOLEAN)) {
            $query->where('is_featured', true);
        }
        
        return response()
            ->json(
                $query->latest('published_at')
                    ->latest('id')
                    ->paginate($perPage)
            )
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function blogPost(BlogPost $post)
    {
        abort_unless($post->is_published, 404);
        $post->increment('views_count');

        return response()
            ->json($post)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function recipes(\Illuminate\Http\Request $request)
    {
        $perPage = min(max((int) ($request->per_page ?? 20), 1), 500);
        return response()
            ->json(
                Recipe::where('is_published', true)
                    ->when($request->category, fn ($q) => $q->where('category', $request->category))
                    ->latest('updated_at')
                    ->latest('id')
                    ->paginate($perPage)
            )
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function recipe(Recipe $recipe)
    {
        abort_unless($recipe->is_published, 404);

        return response()
            ->json($recipe)
            ->header('Cache-Control', 'no-store, must-revalidate');
    }

    public function page(string $slug)
    {
        $page = Page::where('slug', $slug)->where('is_published', true)->firstOrFail();

        return response()->json($page);
    }
}