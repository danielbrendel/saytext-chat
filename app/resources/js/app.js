/*
    app.js
*/

import './../js/global.js';
import './../js/server.js';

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

window.fetchNews = function(target) {
    window.ajaxRequest('post', window.serverListHost + '/api/news', {}, function(response) {
        if (response.code == 200) {
            target.innerHTML = window.bb2html(response.news);
        } else {
            target.innerHTML = '<u>Error fetching news: ' + response.msg + '</u>';
        }
    });
};

document.addEventListener('DOMContentLoaded', function() {
    window.bindMenuItemSounds();
});