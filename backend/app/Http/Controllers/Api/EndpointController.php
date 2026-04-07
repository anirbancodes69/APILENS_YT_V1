<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEndpointRequest;
use App\Http\Requests\UpdateEndpointRequest;
use App\Models\Endpoint;
use Illuminate\Http\Request;

class EndpointController extends Controller
{
    public function index(Request $request)
    {
    $endpoints = Endpoint::where('project_id', $request->project_id)
        ->with(['logs' => function ($q) {
            $q->latest()->limit(5);
        }])
        ->latest()
        ->paginate(10);

    return response()->json($endpoints);
    }

    public function store(StoreEndpointRequest $request)
    {
        $data = $request->validated();

        $data['next_run_at'] = now(); // run immediately


        $data['project_id'] = $request->user()->projects->first()->id;

        $endpoint = Endpoint::create($data);

        return response()->json([
            'message' => 'Endpoint created successfully',
            'data' => $endpoint
        ], 201);
    }

    public function show(Endpoint $endpoint)
    {
        return response()->json($endpoint);
    }

    public function update(UpdateEndpointRequest $request, Endpoint $endpoint)
    {
        $endpoint->update($request->validated());

        return response()->json([
            'message' => 'Endpoint updated successfully',
            'data' => $endpoint
        ]);
    }

    public function destroy(Endpoint $endpoint)
    {
        $endpoint->delete();

        return response()->json([
            'message' => 'Endpoint deleted successfully'
        ]);
    }
}
