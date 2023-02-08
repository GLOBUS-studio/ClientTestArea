<?php

/*
    GLOBUS.studio p3128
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
        echo \Template::instance()->render('template.htm');
    }
);

$f3->route('POST /',
    function() {
        $file = $this->f3->get('POST.attachments');
        $web = \Web::instance();
        $formFieldName = "file-input";
        $files = $web->receive(function($file,$formFieldName){
           var_dump($file);
        });       
    }
);

// download attach file
$f3->route('PUT /upload/@filename',
	function() use($web) { $web->receive(); }
);

$f3->run();