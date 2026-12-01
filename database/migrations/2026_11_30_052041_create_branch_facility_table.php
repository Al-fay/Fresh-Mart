<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('branch_facility', function (Blueprint $table) {
            $table->string('branch_id', 50);
            $table->foreignId('facility_id')->constrained()->cascadeOnDelete();

            $table->foreign('branch_id')
                ->references('id')->on('branches')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            $table->primary(['branch_id', 'facility_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('branch_facility');
    }
};
