<?php

use App\Http\Controllers\Api\EndpointController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('endpoints', EndpointController::class);
    Route::apiResource('projects', ProjectController::class);
});
