<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>Connect to server</div>
	            <div>Connect to a remote host to start chatting</div>
            </div>

            <div class="saytext-chat-connect-serverhost">
                <p>Enter hostname or IP address</p>
                <input class="chat-input-element connect-input-serverhost" type="text" placeholder="Enter hostname..."/>
				<button onclick="window.connectServer(document.querySelector('.connect-input-serverhost').value);">Connect</button>
            </div>

            @include('comps/_all.php')
		</div>
	</div>
</div>
