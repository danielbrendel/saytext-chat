<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>{{ env('APP_NAME') }}</div>
	            <div>{{ env('APP_DESCRIPTION') }}</div>
            </div>

            <div class="saytext-chat-index-settings">
                <p>Enter your default username</p>
                <input class="chat-input-element" type="text" onchange="localStorage.setItem('cl_name', this.value);" placeholder="Enter your username here..."/>
            </div>

            @include('comps/_all.php')
		</div>
	</div>
</div>
