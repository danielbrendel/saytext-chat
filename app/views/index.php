<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>{{ env('APP_NAME') }}</div>
	            <div>{{ env('APP_DESCRIPTION') }}</div>
            </div>

            <div class="saytext-chat-index-preview">
                <img src="{{ asset('img/preview.png') }}" alt="preview"/>
            </div>

            <div class="saytext-chat-menu">
                <div class="saytext-chat-menu-item">
                    <a href="{{ url('/chat') }}">Chat locally</a>
                </div>

                <div class="saytext-chat-menu-item">
                    <a href="{{ url('/connect') }}">Connect...</a>
                </div>

                <div class="saytext-chat-menu-item">
                    <a href="{{ url('/browser') }}">Browse servers</a>
                </div>
            </div>

            <div class="saytext-chat-info">&copy; 2026 - {{ date('Y') }} by {{ env('APP_AUTHOR') }}</div>
		</div>
	</div>
</div>
