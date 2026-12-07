<?php
/*
  Endpoint del formulario de contacto para hosting compartido (Hostinger).

  El sitio es una SPA estatica, asi que este archivo es la unica pieza de
  servidor: recibe el JSON que manda src/pages/Contacto.jsx y lo entrega por
  mail() al buzon del estudio.

  Requisito en Hostinger: la cuenta hola@connectastudio.com debe existir en
  Emails -> Cuentas de correo. El remitente (From) tiene que ser una direccion
  del propio dominio o el servidor rechaza el envio; por eso el correo de la
  persona va en Reply-To y no en From.
*/

declare(strict_types=1);

const MAIL_TO      = 'hola@connectastudio.com';
const MAIL_FROM    = 'no-reply@connectastudio.com';
const SITE_NAME    = 'Connectastudio';
const MIN_MESSAGE  = 20;
const MAX_FIELD    = 5000;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function fail(int $code, string $message) {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'Metodo no permitido.');
}

$raw = file_get_contents('php://input');
if ($raw === false || $raw === '' || strlen($raw) > 20000) {
    fail(400, 'Peticion vacia o demasiado grande.');
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    fail(400, 'No pudimos leer los datos del formulario.');
}

/*
  Honeypot: un campo invisible que las personas nunca rellenan y los bots si.
  Respondemos 200 a proposito para no darle pistas al bot de que fue detectado.
*/
if (!empty($data['website'])) {
    echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
    exit;
}

$clean = static function ($value) {
    if (!is_string($value)) return '';
    // Quita caracteres de control (incluye \r y \n) que permitirian inyectar cabeceras.
    $value = preg_replace('/[\x00-\x1F\x7F]/u', '', $value) ?? '';
    return trim(mb_substr($value, 0, MAX_FIELD));
};

$name    = $clean($data['name']    ?? '');
$email   = $clean($data['email']   ?? '');
$company = $clean($data['company'] ?? '');
$service = $clean($data['service'] ?? '');
$budget  = $clean($data['budget']  ?? '');
$timeline = $clean($data['timeline'] ?? '');
// El mensaje conserva los saltos de linea: va en el cuerpo, nunca en una cabecera.
$message = is_string($data['message'] ?? null)
    ? trim(mb_substr(str_replace("\r\n", "\n", $data['message']), 0, MAX_FIELD))
    : '';

$errors = [];
if ($name === '')  $errors['name']  = 'Necesitamos tu nombre.';
if ($email === '') $errors['email'] = 'Necesitamos un email para responderte.';
elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Ese email no parece valido.';
if ($message === '') $errors['message'] = 'Cuentanos algo del proyecto.';
elseif (mb_strlen($message) < MIN_MESSAGE) $errors['message'] = 'Un poco mas de contexto nos ayuda.';

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'errors' => $errors], JSON_UNESCAPED_UNICODE);
    exit;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'desconocida';
$fecha = date('d/m/Y H:i:s');

// Idioma en el que la persona rellenó el formulario. Sirve para saber en qué
// idioma conviene responderle.
$lang = (($data['lang'] ?? 'es') === 'en') ? 'Ingles' : 'Espanol';

$body = "Nuevo mensaje desde el formulario de " . SITE_NAME . "\n"
      . str_repeat('=', 46) . "\n\n"
      . "Nombre:      {$name}\n"
      . "Email:       {$email}\n"
      . "Empresa:     " . ($company !== '' ? $company : '(no indicada)') . "\n"
      . "Servicio:    " . ($service !== '' ? $service : '(no indicado)') . "\n"
      . "Presupuesto: " . ($budget  !== '' ? $budget  : '(no indicado)') . "\n"
      . "Plazo:       " . ($timeline !== '' ? $timeline : '(no indicado)') . "\n"
      . "Idioma web:  {$lang}\n\n"
      . "Mensaje:\n{$message}\n\n"
      . str_repeat('-', 46) . "\n"
      . "Enviado el {$fecha} desde IP {$ip}\n";

/*
  El asunto y el nombre del remitente se codifican en UTF-8 porque las cabeceras
  de correo solo admiten ASCII; sin esto los acentos llegan rotos.
*/
// Plazo y presupuesto en el asunto para priorizar sin abrir el correo.
$subject = mb_encode_mimeheader(implode(' | ', array_filter(["Nuevo contacto web: {$name}", $timeline, $budget])), 'UTF-8');
$fromName = mb_encode_mimeheader(SITE_NAME . ' Web', 'UTF-8');

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    "From: {$fromName} <" . MAIL_FROM . '>',
    "Reply-To: {$email}",
    'X-Mailer: PHP/' . phpversion(),
];

// El quinto argumento fija el remitente del sobre; Hostinger lo exige para no marcar como spam.
$sent = @mail(MAIL_TO, $subject, $body, implode("\r\n", $headers), '-f' . MAIL_FROM);

if (!$sent) {
    error_log('[contact.php] mail() fallo para ' . $email);
    fail(500, 'No pudimos enviar el mensaje. Escribenos a ' . MAIL_TO);
}

echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
