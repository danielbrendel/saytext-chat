<div class="saytext-chat-menu">
    <div class="saytext-chat-menu-item">
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = '{{ url('/') }}'; }, 500);" onmouseover="window.playAudio('hover.wav');">Home</a>
    </div>

    <div class="saytext-chat-menu-item">
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = '{{ url('/settings') }}'; }, 500);" onmouseover="window.playAudio('hover.wav');">Settings</a>
    </div>

    <div class="saytext-chat-menu-item">
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = '{{ url('/chat') }}'; }, 500);" onmouseover="window.playAudio('hover.wav');">Local chat</a>
    </div>

    <div class="saytext-chat-menu-item">
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = '{{ url('/connect') }}'; }, 500);" onmouseover="window.playAudio('hover.wav');">Connect...</a>
    </div>

    <div class="saytext-chat-menu-item">
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = '{{ url('/browser') }}'; }, 500);" onmouseover="window.playAudio('hover.wav');">Browse servers</a>
    </div>
</div>