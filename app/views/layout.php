<!doctype html>
<html lang="{{ getLocale() }}">
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">

		<meta name="author" content="{{ env('APP_AUTHOR') }}">
		<meta name="description" content="{{ env('APP_NAME') }}">

		<meta property="og:title" content="{{ env('APP_NAME') }}">
		<meta property="og:description" content="{{ env('APP_DESCRIPTION') }}">
		<meta property="og:url" content="{{ url($_SERVER['REQUEST_URI']) }}">
		<meta property="og:image" content="{{ asset('img/preview.png') }}">
		
		<title>{{ env('APP_NAME') }}</title>

		<link rel="stylesheet" type="text/css" href="{{ asset('css/app.css', true) }}"/>
        <link rel="icon" type="image/png" href="{{ asset('img/icons/logo.png') }}"/>

		@if (env('APP_ENABLEPWA', false))
		<link rel="manifest" href="{{ asset('manifest.json') }}"/>
		@endif
	</head>
	
	<body style="background-image: url('{{ asset('img/backgrounds/background0.png') }}');">
		{%content%}

		<script>
			@if (env('APP_ENABLEPWA', false))
			window.onload = function() {
                if ('serviceWorker' in navigator) {
                    navigator.serviceWorker.register('./serviceworker.js', { scope: '/' })
                        .then(function(registration){
                            window.serviceWorkerEnabled = true;
                        }).catch(function(err){
                            window.serviceWorkerEnabled = false;
                            console.error(err);
                        });
                }
            };
			@endif

			window.mainMenuIndex = {{ (parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) === '/') ? 'true' : 'false' }};
			window.serverHostOnly = {{ (env('APP_SERVERONLY', false)) ? 'true' : 'false' }};
			window.serverListHost = '{{ ((env('APP_SERVERLISTHOST')) ?? '') }}';
		</script>
		<script src="{{ asset('js/app.js', true) }}"></script>
	</body>
</html>