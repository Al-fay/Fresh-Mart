<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('branches', function (Blueprint $table) {
            $table->string('id', 50)->primary(); // kaliurang, seturan, ...
            $table->string('name');
            $table->string('city', 100);
            $table->text('address');
            $table->string('phone', 30);
            $table->string('whatsapp', 30);
            $table->string('hours', 50);
            $table->string('service_area');
            $table->decimal('rating', 2, 1)->default(0);
            $table->unsignedInteger('review_count')->default(0);
            $table->json('facilities')->nullable();
            $table->boolean('is_flagship')->default(false);
            $table->timestamps();

            $table->index('city');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('branches');
    }
};
