/*
    chat.js
*/

import './../sass/app.scss';
import './../js/global.js';
import './../js/parser.js';

window.chatSessionToken = null;

window.chatFetchDelay = 10000;
window.chatOnlineDelay = 10000;
window.lastMessageId = null;
window.speakBetweenDelay = 100;

window.messageHistory = [];

window.welcomeMessages = [
    {
        message: 'Okay, let\'s go!',
        sound: 'welcome1.wav'
    },

    {
        message: 'Go, go, go!',
        sound: 'welcome2.wav'
    },

    {
        message: 'Lock and load!',
        sound: 'welcome3.wav'
    },

    {
        message: 'Alright, let\'s move out!',
        sound: 'welcome4.wav'
    }
];

window.radioCommands = [
    {
        audio: 'affirmative',
        message: 'Affirmative!'
    },

    {
        audio: 'assistance',
        message: 'Taking fire, need assistance!'
    },

    {
        audio: 'blow',
        message: 'Get out of there, it\'s gonna blow!'
    },

    {
        audio: 'enemydown',
        message: 'Enemy down!'
    },

    {
        audio: 'fallback',
        message: 'Team, fall back!'
    },

    {
        audio: 'follow',
        message: 'Follow me!'
    },

    {
        audio: 'gogogo',
        message: 'Go go go!'
    },

    {
        audio: 'hole',
        message: 'Fire in the hole!'
    },

    {
        audio: 'negative',
        message: 'Negative!'
    },

    {
        audio: 'position',
        message: 'Hold this position!'
    },

    {
        audio: 'regroup',
        message: 'Regroup, team!'
    },

    {
        audio: 'report',
        message: 'Report in, team!'
    },

    {
        audio: 'roger',
        message: 'Roger that!'
    },

    {
        audio: 'rush',
        message: 'Storm the front!'
    },

    {
        audio: 'sector',
        message: 'Sector clear!'
    },

    {
        audio: 'spotted',
        message: 'Enemy spotted!'
    },

    {
        audio: 'takepoint',
        message: 'You take the point!'
    }
];

window.joinChatServer = function(username, cb = function(result) {}) {
    window.ajaxRequest('post', window.chatServerHost + '/chat/join', { username: username }, function(response) {
        if (response.code == 200) {
            window.chatSessionToken = response.token;
            window.setCookieValue('chat_session', response.token);

            cb({ code: 200, msg: 'success' });
        } else {
            cb({ code: response.code, msg: response.msg });
        }
    });
};

window.addChatMessage = function(user, message, team, style) {
    let chat = document.querySelector('.saytext-chat-content');

    if (message.content.startsWith('/radio ')) {
        const radio = message.content.substr(message.content.indexOf(' ') + 1);
        const item = window.findRadioCommand(radio);

        if (item) {
            message.content = '(RADIO) ' + item.message;
            style = 'chat-style-notice';

            if (window.lastMessageId !== null) {
                window.playAudio(item.audio + '.wav');
            }
        } else {
            window.listRadioCommands();
        }
    } else if (message.content.startsWith('/speak ')) {
        const phrase = message.content.substr(message.content.indexOf(' ') + 1);

        if (phrase) {
            message.content = '(VOICE) ' + window.ucfirst(phrase) + '.';
            style = 'chat-style-notice';

            if ((window.lastMessageId !== null) && (window.soundEnable)) {
                window.speakText(phrase);
            }
        }
    }

    let highlight = false;
    let mentions = message.content.match(/@\w+/g);
    if ((Array.isArray(mentions)) && (mentions.length > 0)) {
        const selfName = (window.currentUsername?.toLowerCase() ?? '');
        highlight = (mentions.map(v => v.toLowerCase()).includes('@' + selfName)) && (user.toLowerCase() !== selfName);
    }

    let msg = document.createElement('div');
    msg.classList.add(style);
    if (highlight) msg.classList.add('chat-style-highlight');
    if (message.content.indexOf('/me ') === 0) {
        msg.classList.add('chat-style-acting');
        msg.innerHTML= ((window.showTimestamps) ? '[' + message.date + ']' : '') + '[' + team.toUpperCase() + '] ' + user + ' ' + window.replaceSmileyCodes(window.bb2html(message.content.substr(4)));
    } else {
        msg.innerHTML= ((window.showTimestamps) ? '[' + message.date + ']' : '') + '[' + team.toUpperCase() + '] ' + user + ': ' + window.replaceSmileyCodes(window.bb2html(message.content));
    }
    chat.appendChild(msg);

    chat.scrollTop = chat.scrollHeight;

    if (highlight) {
        window.playAudio('notification.wav');
    }

    if ((window.checkValidAudioWord(message.content)) && (window.lastMessageId !== null)) {
        setTimeout(function() {
            const xhr = new XMLHttpRequest();

            xhr.open('HEAD', window.location.origin + '/snd/chat/' + message.content + '.wav', true);
            
            xhr.onreadystatechange = function () {
                if ((xhr.readyState === 4) && (xhr.status === 200)) {
                    window.playAudio('chat/' + message.content + '.wav');
                }
            };

            xhr.send();
        }, 10);
    }
};

window.addNoticeMessage = function(message, style = 'chat-style-notice') {
    let chat = document.querySelector('.saytext-chat-content');

    let msg = document.createElement('div');
    msg.classList.add(style);
    msg.innerHTML = '** ' + message;
    chat.appendChild(msg);

    chat.scrollTop = chat.scrollHeight;
};

window.netChatMessage = function(user, team, msg) {
    window.ajaxRequest('post', window.chatServerHost + '/chat/message', { token: window.chatSessionToken, username: user, team: team, message: msg }, function(response) {
        if (response.code == 200) {
            window.fetchMessages();
        } else {
            window.addNoticeMessage('Error: ' + response.msg);
        }
    });
};

window.chatMessage = function() {
    const parent = document.querySelector('.saytext-chat-actions');
    const msg = parent.children[1].children[0].children[0].value;
    const user = parent.children[2].children[0].value;
    const team = parent.children[2].children[1].value;

    window.currentChatMessage = msg;
    window.currentUsername = user;
    window.currentTeam = team;

    if (window.localCommand(msg)) {
        return;
    }

    if (window.chatSessionToken === null) {
        window.joinChatServer(window.chatterName, function(result) {
            if (result.code == 200) {
                window.netChatMessage(user, team, msg);
            } else {
                window.removeCookie('chat_session');
                window.addNoticeMessage(result.msg);
            }
        });
    } else {
        window.netChatMessage(user, team, msg);
    }
};

window.validateMessage = function(msg) {
    for (let i = 0; i < window.messageHistory.length; i++) {
        const item = window.messageHistory[i];

        if (item.id === msg.id) {
            return false;
        }
    }

    window.messageHistory.push(msg);

    return true;
};

window.fetchMessages = function() {
    window.ajaxRequest('post', window.chatServerHost + '/chat/fetch', { from: window.lastMessageId }, function(response) {
        if (response.code == 200) {
            if (response.messages.length > 0) {
                response.messages.forEach(function(msg) {
                    if (window.validateMessage(msg)) {
                        if (msg.context === 'user') {
                            if (msg.message.indexOf('#') === 0) {
                                if (msg.message === '#UserJoin') {
                                    window.addNoticeMessage(msg.username + ' has joined the chat.');
                                } else if (msg.message === '#UserNameReclaim') {
                                    window.addNoticeMessage('The username ' + msg.username + ' has now been reclaimed.');
                                } else {
                                    window.addNoticeMessage(msg.message);
                                }
                            } else {
                                window.addChatMessage(msg.username, { content: msg.message, date: msg.date }, msg.team, 'chat-style-' + msg.team);
                            }
                        } else {
                            window.addNoticeMessage(msg.message);
                        }
                    }
                });

                window.lastMessageId = response.messages[response.messages.length - 1].id;
            }
        } else {
            console.error(response.msg);
        }
    });
}

window.onlineCount = function() {
    window.ajaxRequest('post', window.chatServerHost + '/chat/online', {}, function(response) {
        if (response.code == 200) {
            let elem = document.querySelector('.saytext-chat-online');
            if (elem) {
                if (response.count > 1) {
                    elem.innerHTML = `${response.count} chatters`;
                } else {
                    elem.innerHTML = `You're alone`;
                }
            }
        } else {
            window.addNoticeMessage('Error: ' + response.msg);
        }
    });
};

window.onlineUsers = function() {
    window.ajaxRequest('post', window.chatServerHost + '/chat/users', {}, function(response) {
        if (response.code == 200) {
            let elem = document.querySelector('.saytext-chat-list');
            if (elem) {
                elem.innerHTML = '';

                for (let i = 0; i < response.users.length; i++) {
                    let color = '#ffd000';
                    if (response.users[i].team == 'spec') {
                        color = '#ffffff';
                    } else if (response.users[i].team == 'ct') {
                        color = '#95c8ff';
                    } else if (response.users[i].team == 't') {
                        color = '#df4c4c';
                    }

                    let weight = (response.users[i].name.toLowerCase() === window.chatterName.toLowerCase()) ? 'bold' : 'inherit';

                    elem.innerHTML += `<div class="saytext-chat-list-item"><span style="color: ${color}; font-weight: ${weight};">${response.users[i].name}</span></div>`;
                }
            }
        } else {
            window.addNoticeMessage('Error: ' + response.msg);
        }
    });
};

window.findRadioCommand = function(token) {
    for (let i = 0; i < window.radioCommands.length; i++) {
        if (window.radioCommands[i].audio === token) {
            return window.radioCommands[i];
        }
    }

    return null;
};

window.listRadioCommands = function() {
    window.addNoticeMessage('List of available radio commands:');

    for (let i = 0; i < window.radioCommands.length; i++) {
        window.addNoticeMessage(window.radioCommands[i].audio + ' -> ' + window.radioCommands[i].message)
    }
};

window.speakText = function(text) {
    if (!window.soundEnable) {
        return;
    }

    const words = text.split(' ');
    window.spkSoundList = [];

    window.spkLoadedAudioCount = 0;
    window.spkRequiredAudioCount = words.length;

    for (let i = 0; i < words.length; i++) {
        const audio = new Audio(window.chatServerHost + '/snd/voice/' + words[i] + '.wav');
        audio.onloadeddata = function() { window.spkLoadedAudioCount++; };
        window.spkSoundList.push(audio);
    }

    window.spkCurrentAudioInterval = setInterval(function() {
        if (window.spkLoadedAudioCount === window.spkRequiredAudioCount) {
            window.speakList();

            clearInterval(window.spkCurrentAudioInterval);
        }
    }, 100);
};

window.speakList = function() {
    window.spkListCounter = 0;

    const cb = function() {
        window.spkSoundList[window.spkListCounter].onended = function() {
            window.spkListCounter++;

            if (window.spkListCounter < window.spkRequiredAudioCount) {
                setTimeout(cb, window.speakBetweenDelay);
            }
        };

        window.spkSoundList[window.spkListCounter].play();
    };

    setTimeout(cb, 10);
};

window.switchBackground = function() {
    const elem = document.querySelector('.saytext-chat');
    elem.style.backgroundImage = `url('${window.chatServerHost}/img/backgrounds/background${window.random(1, window.chatMaxBackgrounds)}.png')`;
};

window.replaceSmileyCodes = function(content) {
    for (let i = 0; i < window.smileyPack.length; i++) {
        content = content.replaceAll(window.smileyPack[i].code, '<img src="' + window.chatServerHost + '/img/smileys/' + window.smileyPack[i].asset + '" alt="' + window.smileyPack[i].code.substr(1, window.smileyPack[i].code.length - 2) + '"/>');
    }

    return content;
};

window.toggleSmileyPopup = function() {
    const elem = document.querySelector('.saytext-chat-smileys');
    if (elem) {
        if ((elem.style.display === '') || (elem.style.display === 'none')) {
            elem.style.display = 'inherit';
        } else {
            elem.style.display = 'none';
        }
    }
};

window.appendSmileyCode = function(token) {
    let elem = document.querySelector('.chat-input-element');
    if (elem) {
        elem.value += token;
    }
};

window.localCommand = function(expression) {
    if (expression.indexOf('/') === 0) {
        expression = expression.substr(1).trim();
        
        if (expression.indexOf('echo ') === 0) {
             window.addNoticeMessage(expression.substr(expression.indexOf(' ') + 1));

            return true;
        } else if (expression.indexOf('say ') === 0) {
            window.netChatMessage(window.currentUsername ?? localStorage.getItem('cl_name'), window.currentTeam ?? localStorage.getItem('cl_team'), expression.substr(expression.indexOf(' ') + 1));

            return true;
        } else if (expression === 'switchbg') {
            window.switchBackground();

            window.addNoticeMessage('Changed background image');

            return true;
        } else if (expression.indexOf('leet ') === 0) {
            const msg = window.leetspeak(expression.substr(expression.indexOf(' ') + 1));
            
            window.netChatMessage(window.currentUsername, window.currentTeam, msg);

            return true;
        } else if (expression.indexOf('sound ') === 0) {
            const value = expression.substr(expression.indexOf(' ') + 1).toLowerCase();
            let sndUpdate = true;

            if (value === 'on') {
                window.soundEnable = 1;
            } else if (value === 'off') {
                window.soundEnable = 0;
            } else if (value === 'status') {
                sndUpdate = false;
                window.addNoticeMessage(((window.soundEnable) ? 'Sound is currently enabled' : 'Sound is currently disabled'));
            } else {
                window.addNoticeMessage('Error: Choose either \'on\', \'off\' or \'status\'');
                sndUpdate = false;
            }

            if (sndUpdate) {
                localStorage.setItem('s_enable', window.soundEnable);
                window.addNoticeMessage('Sound is now: ' + ((window.soundEnable) ? 'On' : 'Off'));

                let sndIcon = document.querySelector('#saytext-chat-option-sound');
                if (sndIcon) {
                    sndIcon.src = window.chatServerHost + '/img/icons/sound_' + ((window.soundEnable) ? 'on' : 'off') + '.png';
                }
            }

            return true;
        } else if (expression.indexOf('timestamps ') === 0) {
            const value = expression.substr(expression.indexOf(' ') + 1).toLowerCase();
            let tmUpdate = true;

            if (value === 'on') {
                window.showTimestamps = 1;
            } else if (value === 'off') {
                window.showTimestamps = 0;
            } else if (value === 'status') {
                tmUpdate = false;
                window.addNoticeMessage(((window.showTimestamps) ? 'Timestamps are currently enabled' : 'Timestamps are currently disabled'));
            } else {
                window.addNoticeMessage('Error: Choose either \'on\', \'off\' or \'status\'');
                tmUpdate = false;
            }

            if (tmUpdate) {
                localStorage.setItem('cl_timestamps', window.showTimestamps);
                window.addNoticeMessage('Timestamps are now: ' + ((window.showTimestamps) ? 'On' : 'Off'));

                let tsIcon = document.querySelector('#saytext-chat-option-timestamps');
                if (tsIcon) {
                    tsIcon.src = window.chatServerHost + '/img/icons/timestamps_' + ((window.showTimestamps) ? 'on' : 'off') + '.png';
                }
            }

            return true;
        } else if (expression.indexOf('radio list') === 0) {
            window.addNoticeMessage('List of radio commands:');

            for (let i = 0; i < window.radioCommands.length; i++) {
                window.addNoticeMessage(`#${i + 1} [${window.radioCommands[i].audio}] ${window.radioCommands[i].message}`);
            }

            return true;
        } else if (expression.indexOf('sleep ') === 0) {
            const duration = parseInt(expression.substr(expression.indexOf(' ') + 1));

            window.sleep(duration);

            return true;
        } else if (expression.indexOf('audio ') === 0) {
            const soundFile = expression.substr(expression.indexOf(' ') + 1);

            window.playAudio(soundFile);

            return true;
        }
    }

    return false;
};

window.random = function(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
};

window.ucfirst = function(text) {
    return String(text).charAt(0).toUpperCase() + String(text).slice(1);
};

window.leetspeak = function(msg) {
    const alphabet = ["4", "8", "<", "|)", "3", "ƒ", "9", "]-[", "!", "_|", "|<", "£", "/\\/\\", "|\\|", "0", "|²", "q", "|2", "$", "7", "µ", "V", "\\/\\/", "}{", "¥", "z"];

    let result = '';

    for (let i = 0; i < msg.length; i++) {
        const c = msg[i].toLowerCase().charCodeAt() - 97;
        if ((c >= 0) && (c < alphabet.length)) {
            result += alphabet[c];
        } else {
            result += msg[i];
        }
    }

    return result;
};

window.toggleUserList = function() {
    const list = document.querySelector('.saytext-chat-right');
    const content = document.querySelector('.saytext-chat-left');

    if (list.style.display === 'none') {
        list.style.display = 'inline-block';
        list.style.width = '20%';

        content.style.width = '80%';
    } else {
        list.style.display = 'none';
        list.style.width = '0%';

        content.style.width = '100%';
    }
};

window.bindActionItemSounds = function() {
    let chatOptions = document.querySelectorAll('.saytext-chat-options-item');
    if (chatOptions) {
        chatOptions.forEach(function(elem) {
            elem.addEventListener('mouseover', function() {
                window.playAudio('hover.wav');
            });

            elem.addEventListener('click', function() {
                window.playAudio('click.wav');
            });
        });
    }

    let onlineIndicator = document.querySelector('.saytext-chat-online');
    if (onlineIndicator) {
        onlineIndicator.addEventListener('click', function() {
            window.playAudio('toggle.wav');
        });
    }

    let smileyItems = document.querySelectorAll('.saytext-chat-smileys-item');
    if (smileyItems) {
        smileyItems.forEach(function(elem) {
            elem.children[0].addEventListener('click', function() {
                window.appendSmileyCode(elem.children[0].dataset.smileycode);
                window.playAudio('add.wav');
                window.toggleSmileyPopup();
            });
        });
    }

    let teamSelection = document.querySelector('.chat-team-selection');
    if (teamSelection) {
        teamSelection.addEventListener('click', function() {
            window.playAudio('click.wav');
        });
    }
};

window.toggleScriptEditor = function() {
    const elem = document.querySelector('.saytext-chat-script-editor');
    if (elem) {
        if ((elem.style.display === '') || (elem.style.display === 'none')) {
            elem.style.display = 'inherit';
            elem.children[0].value = localStorage.getItem('cl_userscripts');
        } else {
            elem.style.display = 'none';
        }
    }
};

window.storeUserScripts = function(scripts) {
    localStorage.setItem('cl_userscripts', scripts);
    window.initUserScripts(true);
};

window.initUserScripts = function(reload = false) {
    if ((typeof window.enableScripting === 'undefined') || (!window.enableScripting)) {
        return;
    }

    const scripts = localStorage.getItem('cl_userscripts');

    const scriptCallback = function(cmd, args) {
        if (cmd.indexOf('/') === 0) {
            window.localCommand(cmd + ' ' + args.join(' '));
        } else {
            let alias = window.findAlias(cmd.trim());
            if (alias) {
                window.execScript(alias, scriptCallback);
            } else {
                console.error('Unknown command: ' + cmd);
            }
        }
    };

    if (reload) {
        window.scriptAliases = [];
        window.scriptBinds = [];
    }

    window.execScript(scripts, scriptCallback);

    if (!reload) {
        window.addEventListener('keydown', function(event) {
            const scriptBind = window.findBind(event.key);

            if (((event.ctrlKey) || (event.metaKey)) && (scriptBind)) {
                event.preventDefault();
                
                window.execScript(scriptBind, scriptCallback);
            }
        });
    }
};

window.checkValidAudioWord = function(text) {
  return /^[a-zA-Z0-9]+$/.test(text);
};

document.addEventListener('DOMContentLoaded', function() {
    window.chatterName = localStorage.getItem('cl_name');
    window.chatterTeam = localStorage.getItem('cl_team');
    window.soundEnable = localStorage.getItem('s_enable');
    window.showTimestamps = localStorage.getItem('cl_timestamps');

    window.chatSessionToken = window.getCookieValue('chat_session');

    if (window.chatterName !== null) {
        document.querySelector('.saytext-chat-actions-settings').children[0].value = window.chatterName;
    }

    if (window.chatterTeam !== null) {
        document.querySelector('.saytext-chat-actions-settings').children[1].value = window.chatterTeam;
    }

    if (window.soundEnable !== null) {
        window.soundEnable = parseInt(window.soundEnable);
    } else {
        window.soundEnable = 1;
    }

    let sndIcon = document.querySelector('#saytext-chat-option-sound');
    if (sndIcon) {
        sndIcon.src = window.chatServerHost + '/img/icons/sound_' + ((window.soundEnable) ? 'on' : 'off') + '.png';
    }

    if (window.showTimestamps !== null) {
        window.showTimestamps = parseInt(window.showTimestamps);
    } else {
        window.showTimestamps = 0;
    }

    let tsIcon = document.querySelector('#saytext-chat-option-timestamps');
    if (tsIcon) {
        tsIcon.src = window.chatServerHost + '/img/icons/timestamps_' + ((window.showTimestamps) ? 'on' : 'off') + '.png';
    }

    if (window.chatServerInfo.sv_name.length > 0) { window.addNoticeMessage(window.chatServerInfo.sv_name); }
    if (window.chatServerInfo.sv_topic.html.length > 0) { window.addNoticeMessage(window.chatServerInfo.sv_topic.html); }

    if ((window.chatterName !== null) && (window.chatSessionToken === null)) {
        window.joinChatServer(window.chatterName, function(result) {
            if (result.code != 200) {
                window.addNoticeMessage(result.msg);
            }
        });
    }

    const rndnum = window.random(0, window.welcomeMessages.length - 1);
    window.addNoticeMessage(window.welcomeMessages[rndnum].message);
    window.playAudio(window.welcomeMessages[rndnum].sound);

    window.bindActionItemSounds();
    window.initUserScripts();

    window.fetchTimer = setInterval(function() {
        window.fetchMessages();
    }, window.chatFetchDelay);

    window.onlineTimer = setInterval(function() {
        window.onlineCount();
    }, window.chatOnlineDelay);

    window.usersTimer = setInterval(function() {
        window.onlineUsers();
    }, window.chatOnlineDelay);

    setTimeout(function() {
        window.fetchMessages();
    }, 100);

    setTimeout(function() {
        window.onlineCount();
    }, 100);

    setTimeout(function() {
        window.onlineUsers();
    }, 100);
});
