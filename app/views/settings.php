<div class="menu-frame">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background1.png') }}');">
		<div class="saytext-chat-overlay">
            <div class="saytext-chat-index-header">
                <div>Settings</div>
	            <div>Configure default chat settings here</div>
            </div>

            <div class="saytext-chat-index-settings">
                <div class="saytext-chat-index-settings-item">
                    <p>Enter your default username</p>
                    <input class="chat-input-element" type="text" id="txtUserName" onchange="localStorage.setItem('cl_name', this.value);" placeholder="Enter your username here..."/>
                </div>

                <div class="saytext-chat-index-settings-item saytext-chat-index-settings-item-margin">
                    <input type="checkbox" id="chkTimestamps" onchange="localStorage.setItem('cl_timestamps', Number(this.checked)); window.playAudio('click.wav');" onmouseover="window.playAudio('hover.wav');"/>
                    <label for="chkTimestamps">Enable timestamps</label>
                </div>

                <div class="saytext-chat-index-settings-item">
                    <input type="checkbox" id="chkSound" onchange="localStorage.setItem('s_enable', Number(this.checked)); window.playAudio('click.wav');" onmouseover="window.playAudio('hover.wav');"/>
                    <label for="chkSound">Enable sound</label>
                </div>
            </div>

            @include('comps/_all.php')
		</div>
	</div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        document.getElementById('txtUserName').value = localStorage.getItem('cl_name');
        document.getElementById('chkTimestamps').checked = parseInt(localStorage.getItem('cl_timestamps'));
        document.getElementById('chkSound').checked = parseInt(localStorage.getItem('s_enable'));
    });
</script>
