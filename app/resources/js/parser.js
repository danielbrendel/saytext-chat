/*
    parser.js
*/

window.scriptAliases = [];
window.scriptBinds = [];

window.handleAlias = function(elem) {
    for (let i = 0; i < window.scriptAliases.length; i++) {
        if (window.scriptAliases[i].name === elem.args[0]) {
            window.scriptAliases[i].body = elem.args[1];
        }
    }

    window.scriptAliases.push({ name: elem.args[0], body: elem.args[1] });
};

window.findAlias = function(name) {
    for (let i = 0; i < window.scriptAliases.length; i++) {
        if (window.scriptAliases[i].name === name) {
            return window.scriptAliases[i].body;
        }
    }

    return null;
};

window.handleBind = function(elem) {
    for (let i = 0; i < window.scriptBinds.length; i++) {
        if (window.scriptBinds[i].key === elem.args[0]) {
            window.scriptBinds[i].body = elem.args[1];
        }
    }

    window.scriptBinds.push({ key: elem.args[0], body: elem.args[1] });
};

window.findBind = function(key) {
    for (let i = 0; i < window.scriptBinds.length; i++) {
        if (window.scriptBinds[i].key === key) {
            return window.scriptBinds[i].body;
        }
    }

    return null;
};

window.parseScript = function(expression) {
    if (typeof expression !== 'string') {
        return null;
    }

    let result = [];

    let inQuotes = false;
    let doContinue = true;
    let curExpression = '';
    let curTokens = [];

    let lines = expression.split('\n');

    const finishCmd = function() {
        curTokens.push(curExpression);
        if ((curTokens.length > 0) && (curTokens[0].length > 0) && (curTokens[0] !== ' ')) {
            cmdArgs = [];
            for (let j = 1; j < curTokens.length; j++) { cmdArgs.push(curTokens[j]); }
            result.push({ cmd: curTokens[0], args: cmdArgs });
        }
        curTokens = [];
        curExpression = '';
    };
    
    lines.forEach(function(line) {
        line += '\n';
        doContinue = true;
        inQuotes = false;
        curExpression = '';
        curTokens = [];

        for (let i = 0; i < line.length; i++) {
            if (line[i] === '"') {
                inQuotes = !inQuotes;
                continue;
            }

            if ((!inQuotes) && ((line[i] === '/') && (line[i + 1] === '/'))) {
                doContinue = false;
                finishCmd();
            }

            if ((line[i] === ' ') && (line[i + 1] === ' ')) {
                continue;
            }

            if (doContinue) {
                if ((line[i] === ' ') && (!inQuotes) && (curExpression.length > 0)) {
                    curTokens.push(curExpression.trim());
                    curExpression = '';
                    continue;
                }

                if (((line[i] === ';') || (line[i] === '\n')) && (!inQuotes)) {
                    finishCmd();
                    continue;
                }

                curExpression += line[i];
            }

            if (!doContinue) {
                break;
            }
        }
    });

    finishCmd();
    
    return result;
};

window.handleCommand = function(elem, callback = function(cmd, args) {}) {
    if (elem.cmd === 'alias') {
        window.handleAlias(elem);
    } else if (elem.cmd === 'bind') {
        window.handleBind(elem);
    } else {
        callback(elem.cmd, elem.args);
    }
};

window.execScript = function(script, callback = function(cmd, args) {}) {
    const cmds = window.parseScript(script);
    if (Array.isArray(cmds)) {
        cmds.forEach(function(cmd) {
            window.handleCommand(cmd, callback);
        });

        return true;
    }

    return false;
};