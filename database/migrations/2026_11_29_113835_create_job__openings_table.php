<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('job_openings', function (Blueprint $table) {
            $table->string('id', 50)->primary(); // job-qc, job-baker, ...
            $table->string('title');
            $table->enum('department', [
                'Operasional Toko',
                'Rantai Dingin & Gudang',
                'Bakery & Fresh',
                'Layanan Pelanggan',
            ]);
            $table->string('location');
            $table->enum('type', ['Penuh Waktu', 'Paruh Waktu', 'Magang']);
            $table->text('summary');
            $table->json('requirements');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index('department');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_openings');
    }
};
