/*
    server.js
*/

window.connectServer = function(serverhost) {
    location.href = window.location.origin + '/chat?host=' + serverhost;
};

window.fetchServerList = function(target) {
    window.ajaxRequest('post', window.serverListHost + '/api/serverlist/fetch', {}, function(response) {
        if (response.code == 200) {
            response.data.forEach(function(elem) {
                target.innerHTML += window.renderServerItem(elem);
            });
        } else {
            console.error(response.msg);
        }
    });
};

window.renderServerItem = function(elem) {
    let html = `
        <a href="javascript:void(0);" onclick="window.playAudio('click.wav'); setTimeout(function() { location.href = window.location.origin + '/chat?host=` + elem.host + `'; }, 500);" onmouseover="window.playAudio('hover.wav');">
            <div class="saytext-chat-server-item" style="background-image: url('` + elem.sv_preview + `');">
                <div class="saytext-chat-server-item-count">` + elem.users.split(',').length + ` chatters</div>

                <div class="saytext-chat-server-item-info">
                    <div class="saytext-chat-server-item-info-name">` + elem.sv_name + `</div>
                    <div class="saytext-chat-server-item-info-topic">` + window.bb2html(elem.sv_topic) + `</div>
                </div>
            </div>
        </a>
    `;

    return html;
};
