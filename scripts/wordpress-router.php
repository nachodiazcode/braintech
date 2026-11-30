<?php
/**
 * Router for PHP's built-in server. Pretty permalinks need this because
 * that server does not read .htaccess.
 */
$root = $_SERVER['DOCUMENT_ROOT'];
$path = parse_url( $_SERVER['REQUEST_URI'], PHP_URL_PATH );
$file = $root . rawurldecode( (string) $path );

if ( '/' !== $path && is_file( $file ) ) {
	return false;
}

if ( is_dir( $file ) ) {
	$index = rtrim( $file, '/' ) . '/index.php';
	if ( is_file( $index ) ) {
		require $index;
		return true;
	}
}

require $root . '/index.php';
