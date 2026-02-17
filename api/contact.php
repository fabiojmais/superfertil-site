<?php
/**
 * SUPERFERTIL FERTILIZANTES - Formulário de Contato
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

error_reporting(0);
ini_set('display_errors', 0);

function sanitize($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

function validatePhone($phone) {
    $phone = preg_replace('/[^0-9]/', '', $phone);
    return (strlen($phone) >= 10 && strlen($phone) <= 11);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Método não permitido']);
    exit;
}

if (!empty($_POST['website'])) {
    echo json_encode(['success' => false, 'message' => 'Spam detectado']);
    exit;
}

$nome = isset($_POST['nome']) ? sanitize($_POST['nome']) : '';
$telefone = isset($_POST['telefone']) ? sanitize($_POST['telefone']) : '';
$email = isset($_POST['email']) ? sanitize($_POST['email']) : '';
$assunto = isset($_POST['assunto']) ? sanitize($_POST['assunto']) : '';
$mensagem = isset($_POST['mensagem']) ? sanitize($_POST['mensagem']) : '';
$privacidade = isset($_POST['privacidade']) ? true : false;

$erros = [];

if (empty($nome)) {
    $erros[] = 'Nome é obrigatório';
} elseif (strlen($nome) < 3) {
    $erros[] = 'Nome deve ter pelo menos 3 caracteres';
}

if (empty($telefone)) {
    $erros[] = 'Telefone é obrigatório';
} elseif (!validatePhone($telefone)) {
    $erros[] = 'Telefone inválido';
}

if (empty($email)) {
    $erros[] = 'E-mail é obrigatório';
} elseif (!validateEmail($email)) {
    $erros[] = 'E-mail inválido';
}

if (empty($assunto)) {
    $erros[] = 'Assunto é obrigatório';
}

if (empty($mensagem)) {
    $erros[] = 'Mensagem é obrigatória';
} elseif (strlen($mensagem) < 10) {
    $erros[] = 'Mensagem deve ter pelo menos 10 caracteres';
}

if (!$privacidade) {
    $erros[] = 'Você deve concordar com a política de privacidade';
}

if (!empty($erros)) {
    echo json_encode(['success' => false, 'message' => implode(', ', $erros)]);
    exit;
}

$assuntoEmail = "Superfertil - Novo Contato: " . ucfirst($assunto);
$corpoEmail = "
<html>
<head>
    <title>Novo Contato - Superfertil Fertilizantes</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #C41E3A, #228B22); color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; margin-top: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #C41E3A; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>Superfertil Fertilizantes</h1>
            <p>Novo contato via website</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Nome:</div>
                <div>{$nome}</div>
            </div>
            <div class='field'>
                <div class='label'>Telefone:</div>
                <div>{$telefone}</div>
            </div>
            <div class='field'>
                <div class='label'>E-mail:</div>
                <div>{$email}</div>
            </div>
            <div class='field'>
                <div class='label'>Assunto:</div>
                <div>" . ucfirst($assunto) . "</div>
            </div>
            <div class='field'>
                <div class='label'>Mensagem:</div>
                <div>" . nl2br($mensagem) . "</div>
            </div>
            <div class='field'>
                <div class='label'>Data/Hora:</div>
                <div>" . date('d/m/Y H:i:s') . "</div>
            </div>
        </div>
        <div class='footer'>
            <p>Este e-mail foi enviado através do formulário de contato do site Superfertil</p>
            <p>CNPJ: 08.241.313/0001-43</p>
        </div>
    </div>
</body>
</html>
";

$headers = "MIME-Version: 1.1" . PHP_EOL;
$headers .= "Content-type: text/html; charset=utf-8" . PHP_EOL;
$headers .= "From: Superfertil Fertilizantes <noreply@superfertil.com.br>" . PHP_EOL;
$headers .= "Reply-To: {$nome} <{$email}>" . PHP_EOL;
$headers .= "X-Mailer: PHP/" . phpversion();

$para = "contato@superfertil.com.br";
$cc = "comercial@superfertil.com.br";

$enviado = false;

if (function_exists('mail')) {
    $enviado = @mail($para, $assuntoEmail, $corpoEmail, $headers);
    
    if ($enviado && !empty($cc)) {
        @mail($cc, $assuntoEmail, $corpoEmail, $headers);
    }
}

$logData = [
    'data' => date('Y-m-d H:i:s'),
    'nome' => $nome,
    'telefone' => $telefone,
    'email' => $email,
    'assunto' => $assunto,
    'mensagem' => $mensagem,
    'ip' => $_SERVER['REMOTE_ADDR']
];

$logFile = __DIR__ . '/contatos.log';
$logEntry = json_encode($logData, JSON_UNESCAPED_UNICODE) . PHP_EOL;
@file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

if ($enviado) {
    echo json_encode([
        'success' => true,
        'message' => 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
    ]);
} else {
    echo json_encode([
        'success' => true,
        'message' => 'Mensagem registrada com sucesso! Entraremos em contato em breve.'
    ]);
}
?>