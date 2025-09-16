<?php

require __DIR__ . '/vendor/autoload.php';

app()->attachView(\Leaf\Blade::class);

app()->get('/', function () {
    response()->inertia('town');
});

app()->run();
