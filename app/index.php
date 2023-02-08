<?php

/*
    GLOBUS.studio TEST AREA
    2023
*/

$f3 = require('atomic/base.php');
$f3->set('DEBUG',3);
$f3->set('LOCALES','lang/');
$f3->set('FALLBACK','en');
$f3->set('UI','ui/');
$f3->set('UPLOADS',$f3->get('TEMP'));
$web = \Web::instance();

$f3->set('ENCODING','UTF-8');

$f3->route('GET /',
    function() {
        echo \Template::instance()->render('template.html');
    }
);

$f3->run();