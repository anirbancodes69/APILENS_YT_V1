<?php

namespace App\Services;

use App\Models\Endpoint;
use App\Models\ApiLog;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Carbon;

class ApiMonitorService
{
    public function monitor(Endpoint $endpoint): void
    {
        $startTime = microtime(true);

        try {
            $request = Http::timeout(10);

            // Apply headers
            if (!empty($endpoint->headers)) {
                $request = $request->withHeaders($endpoint->headers);
            }

            // Apply auth
            if ($endpoint->auth_type === 'bearer') {
                $request = $request->withToken($endpoint->auth_value);
            }

            if ($endpoint->auth_type === 'basic') {
                [$username, $password] = explode(':', $endpoint->auth_value);
                $request = $request->withBasicAuth($username, $password);
            }

            // Send request
            $response = $this->sendRequest($request, $endpoint);

            $responseTime = (microtime(true) - $startTime) * 1000;

            $success = $response->status() == $endpoint->expected_status;

            ApiLog::create([
                'endpoint_id' => $endpoint->id,
                'status_code' => $response->status(),
                'response_time' => (int) $responseTime,
                'success' => $success,
                'error_message' => null,
            ]);

        } catch (\Throwable $e) {

            $responseTime = (microtime(true) - $startTime) * 1000;

            ApiLog::create([
                'endpoint_id' => $endpoint->id,
                'status_code' => null,
                'response_time' => (int) $responseTime,
                'success' => false,
                'error_message' => $e->getMessage(),
            ]);
        }

        // Schedule next run
        $endpoint->update([
            'next_run_at' => Carbon::now()->addSeconds($endpoint->interval_seconds)
        ]);
    }

    private function sendRequest($request, Endpoint $endpoint)
    {
        return match ($endpoint->method) {
            'GET' => $request->get($endpoint->url),
            'POST' => $request->post($endpoint->url, $endpoint->body ?? []),
            'PUT' => $request->put($endpoint->url, $endpoint->body ?? []),
            'PATCH' => $request->patch($endpoint->url, $endpoint->body ?? []),
            'DELETE' => $request->delete($endpoint->url),
        };
    }
}