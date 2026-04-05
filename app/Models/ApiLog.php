<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ApiLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'endpoint_id',
        'status_code',
        'response_time',
        'success',
        'error_message',
    ];

    protected $casts = [
        'success' => 'boolean',
    ];

    /**
     * Relationships
     */
    public function endpoint()
    {
        return $this->belongsTo(Endpoint::class);
    }
}
