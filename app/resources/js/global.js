/*
    global.js
*/

window.axios = require('axios');
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

window.getCookieValue = function (name, def = null) {
    let cookies = document.cookie.split(';');

    for (let i = 0; i < cookies.length; i++) {
        if (cookies[i].indexOf(name) !== -1) {
            return cookies[i].substr(cookies[i].indexOf('=') + 1);
        }
    }

    return def;
};

window.setCookieValue = function(name, value) {
    let expDate = new Date(Date.now() + 1000 * 60 * 60 * 24);
    document.cookie = name + '=' + value + '; path=/; expires=' + expDate.toUTCString() + ';';
};

window.removeCookie = function(name) {
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
};

window.ajaxRequest = function(method, url, data = {}, successfunc = function(data){}, finalfunc = function(){}, config = {}) {
    let func = window.axios.get;
    if (method == 'post') {
        func = window.axios.post;
    } else if (method == 'patch') {
        func = window.axios.patch;
    } else if (method == 'delete') {
        func = window.axios.delete;
    }

    func(url, data, config)
        .then(function(response){
            successfunc(response.data);
        })
        .catch(function (error) {
            console.log(error);
        })
        .finally(function(){
                finalfunc();
            }
        );
};

window.playAudio = function(soundfile) {
    const soundEnable = parseInt(localStorage.getItem('s_enable'));
    if (!soundEnable) {
        return;
    }

    const baseUrl = window.chatServerHost || window.location.origin;

    let audio = new Audio(baseUrl + '/snd/' + soundfile);
    audio.onloadeddata = function() {
        audio.play();
    };
};

window.bb2html = function(input) {
    const rules = [
        { search: /\[b\](.*?)\[\/b\]/gis, replace: '<b>$1</b>' },
        { search: /\[i\](.*?)\[\/i\]/gis, replace: '<i>$1</i>' },
        { search: /\[u\](.*?)\[\/u\]/gis, replace: '<u>$1</u>' },
        { search: /\[s\](.*?)\[\/s\]/gis, replace: '<s>$1</s>' },
        { search: /\[color=(#[0-9a-fA-F]{3,6})\](.*?)\[\/color\]/gis, replace: '<span style="color: $1;">$2</span>' },
        { search: /\[color=(rgb\s*\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\))\](.*?)\[\/color\]/gis, replace: '<span style="color: $1;">$2</span>' }
    ];

    return rules.reduce((result, rule) => {
        return result.replace(rule.search, rule.replace);
    }, input);
};

window.sleep = function(duration) {
    let startDate = Date.now();
    let currentDate = Date.now();

    while (startDate + duration > currentDate) {
        currentDate = Date.now();
    }
};
