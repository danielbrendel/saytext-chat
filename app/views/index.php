<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>{{ env('APP_NAME') }}</div>
	            <div>{{ env('APP_DESCRIPTION') }}</div>
            </div>

            <div class="saytext-chat-index-news"></div>

            @include('comps/_all.php')
		</div>
	</div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        window.fetchNews(document.querySelector('.saytext-chat-index-news'));
    });
</script>