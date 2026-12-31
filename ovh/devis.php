<?php
// Reçoit les demandes de visite du site et les envoie par email à Glo Shine.
// Tourne sur l'hébergement OVH (PHP). Aucune donnée n'est enregistrée sur le serveur.
const DESTINATAIRE = 'contact.gloshine@gmail.com';
const EXPEDITEUR = 'site@gloshinecleaning.be';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function repondre(int $code, array $data): void {
  http_response_code($code);
  echo json_encode($data);
  exit;
}

function texte($valeur, int $max): string {
  if (!is_string($valeur)) return '';
  // Pas de retour à la ligne dans les champs courts : empêche l'injection d'en-têtes.
  return mb_substr(trim($valeur), 0, $max);
}

function ligne($valeur, int $max): string {
  return str_replace(["\r", "\n"], ' ', texte($valeur, $max));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') repondre(405, ['error' => 'method']);

$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body)) repondre(400, ['error' => 'invalid']);

// Champ invisible rempli : robot. On répond comme si tout allait bien, sans rien envoyer.
if (ligne($body['website'] ?? '', 200) !== '') repondre(200, ['ok' => true]);

$d = [
  'Nom' => ligne($body['name'] ?? '', 120),
  'Téléphone' => ligne($body['phone'] ?? '', 40),
  'Email' => ligne($body['email'] ?? '', 200),
  'Commune' => ligne($body['commune'] ?? '', 80),
  'Type de logement' => ligne($body['logement'] ?? '', 80),
  'Message' => texte($body['message'] ?? '', 2000),
];
$emailOk = $d['Email'] === '' || filter_var($d['Email'], FILTER_VALIDATE_EMAIL);
$valide = $d['Nom'] && $d['Téléphone'] && $d['Commune'] && $d['Type de logement'] && $emailOk;
if (!$valide || ($body['consent'] ?? false) !== true) repondre(400, ['error' => 'invalid']);

$lignes = [];
foreach ($d as $cle => $val) $lignes[] = $cle . ' : ' . ($val === '' ? '-' : $val);
$lignes[] = '';
$lignes[] = 'Consentement donné le ' . date('d/m/Y à H:i') . ' (formulaire du site gloshinecleaning.be).';
$corps = "Nouvelle demande de visite gratuite\n\n" . implode("\n", $lignes) . "\n";

$sujet = '=?UTF-8?B?' . base64_encode('Demande de visite : ' . $d['Nom'] . ' (' . $d['Commune'] . ')') . '?=';
$entetes = [
  'From: Site Glo Shine <' . EXPEDITEUR . '>',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];
if ($d['Email'] !== '') $entetes[] = 'Reply-To: ' . $d['Email'];

$envoye = mail(DESTINATAIRE, $sujet, $corps, implode("\r\n", $entetes), '-f' . EXPEDITEUR);
if (!$envoye) repondre(502, ['error' => 'upstream']);
repondre(200, ['ok' => true]);
