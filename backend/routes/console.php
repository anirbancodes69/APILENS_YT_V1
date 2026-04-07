<?php

use App\Models\Endpoint;
use App\Services\ApiMonitorService;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::call(function () {
    $endpoints = Endpoint::where('is_active', true)
        ->where('next_run_at', '<=', now())
        ->limit(50) // safety limit
        ->get();

    $service = app(ApiMonitorService::class);

    foreach ($endpoints as $endpoint) {
        $service->monitor($endpoint);
    }

})->everyMinute();
