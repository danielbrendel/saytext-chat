/*
    app.js
*/

import './../js/global.js';
import './../js/server.js';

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
});