/*
    app.js
*/

window.playAudio = function(soundfile) {
    if (!window.soundEnable) {
        return;
    }

    let audio = new Audio(window.chatServerHost + '/snd/' + soundfile);
    audio.onloadeddata = function() {
        audio.play();
    };
};

window.connectServer = function(serverhost) {
    location.href = window.location.origin + '/chat?host=' + serverhost;
};

window.bindMenuItemSounds = function() {
    let menuItems = document.querySelectorAll('.saytext-chat-menu-item');
    if (menuItems) {
        menuItems.forEach(function(elem) {
            elem.addEventListener('mouseover', function() {
                window.playAudio('hover.wav');
            });

            elem.addEventListener('click', function() {
                window.playAudio('click.wav');
            });
        });
    }
};

window.addIndexPageLinkToMenu = function() {
    const parentElem = document.querySelector('.saytext-chat-menu');
    if (parentElem) {
        const childElem = document.createElement('div');
        childElem.classList.add('saytext-chat-menu-item');
        childElem.innerHTML = '<a href="javascript:void(0);" onclick="location.href = window.location.origin;">Start</a>';
        parentElem.insertBefore(childElem, parentElem.childNodes[0]);
    }
};

document.addEventListener('DOMContentLoaded', function() {
    window.chatterName = localStorage.getItem('cl_name');
    if ((typeof window.chatterName === 'string') && (window.chatterName.length > 0)) {
        const indexSettingsElem = document.querySelector('.saytext-chat-index-settings');
        if (indexSettingsElem) {
            indexSettingsElem.children[0].value = window.chatterName;
        }
    }

    window.bindMenuItemSounds();

    if ((!window.serverHostOnly) && (!window.mainMenuIndex)) {
        window.addIndexPageLinkToMenu();
    }
});