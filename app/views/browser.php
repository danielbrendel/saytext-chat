<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>Browse servers</div>
	            <div>Check out available public servers</div>
            </div>

            <div class="saytext-chat-server-list"></div>

            @include('comps/_all.php')
		</div>
	</div>
</div>

<script>
	document.addEventListener('DOMContentLoaded', function() {
		window.fetchServerList(document.querySelector('.saytext-chat-server-list'));
	});
</script>