<!doctype html>
<html lang="{{ getLocale() }}">
	<head>
		<meta charset="utf-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">

		<meta name="author" content="{{ env('APP_AUTHOR') }}">
		<meta name="description" content="{{ $serverinfo->sv_name }}">

		<meta property="og:title" content="{{ $serverinfo->sv_name }}">
		<meta property="og:description" content="{{ $serverinfo->sv_topic->text }}">
		<meta property="og:url" content="{{ url($_SERVER['REQUEST_URI']) }}">
		<meta property="og:image" content="{{ $serverinfo->sv_preview }}">
		
		<title>{{ $serverinfo->sv_name }}</title>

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

			document.addEventListener('DOMContentLoaded', function() {
				window.chatServerHost = '{{ $serverhost }}';
				window.chatServerInfo = {!! json_encode($serverinfo) !!};
				window.chatFetchDelay = {{ env('APP_DELAY_FETCH', 10000) }};
				window.chatOnlineDelay = {{ env('APP_DELAY_ONLINE', 10000) }};
				window.speakBetweenDelay = {{ env('APP_SPEAK_DELAY', 100) }};
				window.chatMaxBackgrounds = {{ $max_backgrounds ?? 1 }};
				window.enableScripting = {{ ((env('APP_ENABLESCRIPTING', false)) ? 'true' : 'false') }}

				@if (!empty($username))
				localStorage.setItem('cl_name', '{{ $username }}');
				@endif

				@if (!empty($userteam))
				localStorage.setItem('cl_team', '{{ $userteam }}');
				@endif

				if (window.innerWidth < 768) {
					window.toggleUserList();
				}

				window.smileyPack = {!! ((isset($smileys)) ? $smileys : '[]') !!};
			});
		</script>
		<script src="{{ asset('js/chat.js', true) }}"></script>
	</body>
</html>