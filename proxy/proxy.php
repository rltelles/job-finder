<?php
// proxy.php — Encaminha buscas para APIs públicas de vagas
// Fontes: Gupy, GitHub BR, Himalayas, Remotive, Jobicy (nenhuma chave necessária)
// Em produção, coloque em public_html/jobfinder/proxy.php

if (function_exists('apache_setenv')) {
    apache_setenv('no-gzip', '1');
}
ini_set('zlib.output_compression', 'Off');

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(array('error' => 'Metodo nao permitido'));
    exit;
}

$sources = array(
    'himalayas' => array(
        'url' => 'https://himalayas.app/jobs/api/search',
        'params' => array(
            'q', 'country', 'worldwide', 'exclude_worldwide', 'seniority',
            'employment_type', 'company', 'timezone', 'sort', 'page',
        ),
    ),
    'remotive' => array(
        'url' => 'https://remotive.com/api/remote-jobs',
        'params' => array('search', 'limit', 'category', 'company_name'),
    ),
    'jobicy' => array(
        'url' => 'https://jobicy.com/api/v2/remote-jobs',
        'params' => array('count', 'tag', 'geo', 'industry'),
    ),
    'gupy' => array(
        'url' => 'https://employability-portal.gupy.io/api/v1/jobs',
        'params' => array('jobName', 'limit', 'offset', 'workplaceType'),
    ),
    'github' => array(
        'url' => 'https://api.github.com/search/issues',
        'params' => array('q', 'per_page', 'page', 'sort'),
    ),
);

$source = isset($_GET['source']) ? $_GET['source'] : 'himalayas';
if (!isset($sources[$source])) {
    http_response_code(400);
    echo json_encode(array('error' => 'Fonte invalida'));
    exit;
}

$config = $sources[$source];
$params = array();
foreach ($config['params'] as $key) {
    if (isset($_GET[$key]) && $_GET[$key] !== '') {
        $params[$key] = $_GET[$key];
    }
}

$url = $config['url'];
if (!empty($params)) {
    $url .= '?' . http_build_query($params);
}

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, array(
    'Accept: application/json',
    'User-Agent: JobFinder/1.0 (https://github.com/job-finder-github)',
));
curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 20);
curl_setopt($ch, CURLOPT_TIMEOUT, 45);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

$response    = curl_exec($ch);
$http_status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curl_error  = curl_error($ch);
curl_close($ch);

if ($curl_error) {
    http_response_code(502);
    echo json_encode(array('error' => 'Erro de conexao: ' . $curl_error));
    exit;
}

http_response_code($http_status ? $http_status : 502);
echo $response ? $response : json_encode(array('error' => 'Resposta vazia da API'));
