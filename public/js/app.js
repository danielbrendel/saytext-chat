/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./app/resources/js/app.js"
/*!*********************************!*\
  !*** ./app/resources/js/app.js ***!
  \*********************************/
() {

eval("{/*\r\n    app.js\r\n*/\r\n\r\nwindow.playAudio = function(soundfile) {\r\n    if (!window.soundEnable) {\r\n        return;\r\n    }\r\n\r\n    let audio = new Audio(window.chatServerHost + '/snd/' + soundfile);\r\n    audio.onloadeddata = function() {\r\n        audio.play();\r\n    };\r\n};\r\n\r\nwindow.connectServer = function(serverhost) {\r\n    location.href = window.location.origin + '/chat?host=' + serverhost;\r\n};\r\n\r\nwindow.bindMenuItemSounds = function() {\r\n    let menuItems = document.querySelectorAll('.saytext-chat-menu-item');\r\n    if (menuItems) {\r\n        menuItems.forEach(function(elem) {\r\n            elem.addEventListener('mouseover', function() {\r\n                window.playAudio('hover.wav');\r\n            });\r\n\r\n            elem.addEventListener('click', function() {\r\n                window.playAudio('click.wav');\r\n            });\r\n        });\r\n    }\r\n};\r\n\r\nwindow.addIndexPageLinkToMenu = function() {\r\n    const parentElem = document.querySelector('.saytext-chat-menu');\r\n    if (parentElem) {\r\n        const childElem = document.createElement('div');\r\n        childElem.classList.add('saytext-chat-menu-item');\r\n        childElem.innerHTML = '<a href=\"javascript:void(0);\" onclick=\"location.href = window.location.origin;\">Start</a>';\r\n        parentElem.insertBefore(childElem, parentElem.childNodes[0]);\r\n    }\r\n};\r\n\r\ndocument.addEventListener('DOMContentLoaded', function() {\r\n    window.chatterName = localStorage.getItem('cl_name');\r\n    if ((typeof window.chatterName === 'string') && (window.chatterName.length > 0)) {\r\n        const indexSettingsElem = document.querySelector('.saytext-chat-index-settings');\r\n        if (indexSettingsElem) {\r\n            indexSettingsElem.children[0].value = window.chatterName;\r\n        }\r\n    }\r\n\r\n    window.bindMenuItemSounds();\r\n\r\n    if ((!window.serverHostOnly) && (!window.mainMenuIndex)) {\r\n        window.addIndexPageLinkToMenu();\r\n    }\r\n});\n\n//# sourceURL=webpack://asatruphp/./app/resources/js/app.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./app/resources/js/app.js"]();
/******/ 	
/******/ })()
;