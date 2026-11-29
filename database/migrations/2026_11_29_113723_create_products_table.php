<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->string('id', 50)->primary(); // hl-wortel, pop-tomat, ...
            $table->string('category_id', 50);
            $table->string('name_id');
            $table->string('name_en');
            $table->text('description_id');
            $table->text('description_en');
            $table->string('origin');
            $table->string('badge')->nullable();
            $table->enum('badge_tone', ['primary', 'secondary', 'tertiary', 'primary-container'])->nullable();
            $table->text('nutrition_note');
            $table->text('storage_note');
            $table->decimal('rating', 2, 1)->default(0);
            $table->text('image_url')->nullable();
            $table->string('fallback_icon', 50);
            $table->boolean('is_featured_highlight')->default(false);
            $table->json('tags')->nullable();           // ["Favorit Keluarga", "Organik Lokal", "Pilihan Ibu Bijak"]
            $table->string('unit_label');
            $table->json('certifications')->nullable(); // ["Halal MUI", "BPOM RI", ...]
            $table->timestamps();

            $table->foreign('category_id')
                ->references('id')->on('categories')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            $table->index('category_id');
            $table->index('is_featured_highlight');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
