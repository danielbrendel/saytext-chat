<h1 align="center">
    SayText Chat
</h1>

<p align="center">
    Chat like you're playing oldschool CS again<br/>
    (C) 2026 - 2027 by Daniel Brendel<br/>
    <a href="https://www.danielbrendel.com">www.danielbrendel.com</a>
</p>

<p align="center">
    <img src="https://img.shields.io/badge/web-php-green" alt="web-php"/>
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="license-mit"/>
    <img src="https://img.shields.io/badge/nostalgia-yes-orange" alt="nostalgia-yes"/>
    <img src="https://img.shields.io/badge/maintained-yes-violet" alt="maintained-yes"/>
</p>

<p align="center">
    <img src="public/img/preview.png" />
</p>

## Table of contents

- [Description](#description)
- [Features](#features)
- [Commands](#commands)
- [Installation](#installation)
- [Available settings](#available-settings)
- [Available BBCodes](#available-bbcodes)
- [License](#license)
- [Disclaimer](#disclaimer)

## Description

SayText Chat is a simple self-hostable retro chat app that revives the feeling of playing oldschool CS again. Likewise to oldschool chat platforms, the system works without logins/accounts. If someone claims a username, the name will remain claimed for a specified amount of time. The backend and frontend are able to work decoupled, so you can either connect to a different remote host or chat locally.

## Features

- Send text messages
- Send radio commands
- Send speech commands
- Send leetspeak text
- Send smileys
- Audio words
- Mention users via `@` prefix
- Switch teams (CT, T, SPEC)
- View online count
- View online users
- Toggle sound
- Switch backgrounds
- User scripts
- API endpoint
- Serverlist adding
- Decoupled backend and frontend
- Responsive design
- Progressive Web App
- Basic docker setup

## Commands

The following commands are available

1. `/radio`
Issue a radio command. 
```shell
/radio gogogo
```

2. `/speak`
Issue a VOX speech command
```shell
/speak access denied
```

3. `/leet`
Send a chat message translated to leetspeak
```shell
/leet Owned by a pro-gamer.
```

4. `/switchbg`
Switch to a different background image (randomly selected)
```shell
/switchbg
```

5. `/sound`
Toggle sound or check sound status
```shell
/sound on|off|status
```

6. `/timestamps`
Toggle timestamps for chat or check timestamps status
```shell
/timestamps on|off|status
```

7. `/say`
A command to send a regular chat message
```shell
/say Hello world!
```

8. `/echo`
A command to print text to the chat window
```shell
/echo Hello console!
```

9. `/sleep`
Sleeps for the provided amount of milliseconds (synchronously)
```
/sleep 2000
```

10. `/audio`
Plays a sound file locally
```
/audio soundfile.wav
```

## Installation

The recommended way to install the project is using Docker.

1. Clone the repository
    ```bash
    git clone https://github.com/danielbrendel/saytext-chat
    ```

2. Edit your prefered settings in the `docker-compose.yml`

3. Pull the image
    ```bash
    docker compose pull
    ```

4. Launch all containers
    ```bash
    docker compose up -d
    ```

5. The app should now be available on [http://localhost:8080](http://localhost:8080).

You should also set up a cronjob that performs a request on the following endpoint in order to clear messages older than specified via `APP_NAMERESERVETIME`.

```
POST /chat/clear
```

Furthermore, the following API endpoints are available

```
# Fetch server status information
POST /api/status

# Check if a username is available
POST /api/checkname?username=your-name-here
```

If you want to add your server to a global server list, and you have set `APP_SERVERLISTHOST`, then you also need to set up a cronjob to perform a request to the following endpoint. It is advised to perform this request every five minutes.

```
POST /api/serverlist
```

## Available settings

This section covers all available app settings with default values.

| Setting  | Description | Default |
| ------------- | ------------- | ----- |
| APP_SERVERNAME  | Set your prefered chat server name  | "SayText Chat Server" |
| APP_SERVERTOPIC  | Set your prefered chat server topic  | "Welcome to this SayText Chat server" |
| APP_SERVERPREVIEW | Set your prefered chat server preview image relative to /public/img folder | "preview.png" |
| APP_DELAY_FETCH  | Duration in milliseconds when to check for new chat content  | 10000 |
| APP_DELAY_ONLINE  | Duration in milliseconds when to check for amount of people online  | 10000 |
| APP_RESOURCEHOST  | Set the resource provider URL for docker deployment  | "https://resources.saytextchat.com" |
| APP_SERVERLISTHOST | Set this if you want your server to be added to a global list | "https://www.saytextchat.com" |
| APP_NAMERESERVETIME | Specifies how long a claimed username is reserved in hours | 24 |
| APP_SERVERONLY | If set to true, the app functions as a server host only | false |
| APP_TOKENFILTERS | Set regular expressions to be added to the filter table (docker only) | "" |
| APP_ENABLEPWA | Specify whether PWA feature shall be enabled or not | false |
| APP_ENABLESCRIPTING | Specify whether user scripts shall be enabled or not | false |
| APP_DEBUG  | Enable or disable app debug mode  | true |
| APP_UPDATEDEPS  | Set to true if composer packages shall be updated upon container start  | false |
| APP_TIMEZONE  | Set your prefered time zone  | UTC |
| LOG_ENABLE  | Whether app logging shall be enabled or not  | true |

## Available BBCodes

You can specify the following BBCodes for the server topic

| Name  | Description | Example |
| ------------- | ------------- | ----- |
| Bold | Make an expression appear bold  | [b]This text is bold[/b] |
| Italic | Make an expression appear italic  | [i]This text is italic[/i] |
| Underline | Make an expression appear underlined  | [u]This text is underlined[/u] |
| Strikethrough | Make an expression appear striked-through  | [s]This text is striked-through[/s] |
| Color (hex) | Colorize an expression using hex codes  | [color=#00f203]This text is colored[/color] |
| Color (RGB) | Colorize an expression using RGB values  | [color=rgb(100, 50, 230)]This text is colored[/color] |

## Audio words

Audio words are text messages with only a single word. If there is an audio file (WAV) available in the `snd/chat` asset folder, then it will be played. This can be funny in certain situations when a specific sound file matches the current mood of the chat.

## License

This project is maintained under the MIT license. Please see [LICENSE.TXT](LICENSE.txt) for more information.

## Disclaimer

This project is fan-made, and is not affiliated with Valve Corporation or any of their properties.
