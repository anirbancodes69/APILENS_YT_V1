<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('endpoints', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained()->cascadeOnDelete();

            $table->string('name');
            $table->text('url');
            $table->string('method', 10);

            $table->integer('expected_status')->default(200);

            $table->jsonb('headers')->nullable();
            $table->string('auth_type')->nullable(); // bearer/basic
            $table->text('auth_value')->nullable();

            $table->jsonb('body')->nullable();

            $table->integer('interval_seconds');
            $table->timestamp('next_run_at')->nullable();

            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['is_active', 'next_run_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('endpoints');
    }
};
