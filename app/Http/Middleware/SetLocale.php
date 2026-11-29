<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    private const SUPPORTED = ['id', 'en'];

    public function handle(Request $request, Closure $next): Response
    {
        $lang = $request->query('lang', $request->header('X-Lang', 'id'));

        app()->setLocale(in_array($lang, self::SUPPORTED, true) ? $lang : 'id');

        return $next($request);
    }
}
