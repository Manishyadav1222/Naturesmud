<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (!Schema::hasColumn('orders', 'traffic_channel')) {
                $table->string('traffic_channel', 100)->nullable()->after('notes');
            }
            if (!Schema::hasColumn('orders', 'first_touch_channel')) {
                $table->string('first_touch_channel', 100)->nullable()->after('traffic_channel');
            }
            if (!Schema::hasColumn('orders', 'utm_source')) {
                $table->string('utm_source', 100)->nullable()->after('first_touch_channel');
            }
            if (!Schema::hasColumn('orders', 'utm_medium')) {
                $table->string('utm_medium', 100)->nullable()->after('utm_source');
            }
            if (!Schema::hasColumn('orders', 'utm_campaign')) {
                $table->string('utm_campaign', 120)->nullable()->after('utm_medium');
            }
            if (!Schema::hasColumn('orders', 'referrer_host')) {
                $table->string('referrer_host', 120)->nullable()->after('utm_campaign');
            }
            if (!Schema::hasColumn('orders', 'landing_page')) {
                $table->string('landing_page', 255)->nullable()->after('referrer_host');
            }
            if (!Schema::hasColumn('orders', 'self_reported_source')) {
                $table->string('self_reported_source', 100)->nullable()->after('landing_page');
            }
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $cols = array_filter([
                'traffic_channel',
                'first_touch_channel',
                'utm_source',
                'utm_medium',
                'utm_campaign',
                'referrer_host',
                'landing_page',
                'self_reported_source',
            ], fn ($c) => Schema::hasColumn('orders', $c));

            if (!empty($cols)) {
                $table->dropColumn($cols);
            }
        });
    }
};
