<?php

class Chat extends \Asatru\Database\Model {
    const SYSTEM_TOKEN = 'system';

    /**
     * @param $from
     * @return mixed
     * @throws \Exception
     */
    public static function fetchMessages($from = null)
    {
        try {
            if ($from === null) {
                return static::raw('SELECT * FROM (SELECT * FROM `@THIS` ORDER BY id DESC LIMIT 10) AS temp ORDER BY id ASC') ;
            } else {
                return static::raw('SELECT * FROM `@THIS` WHERE id > ? ORDER BY id ASC', [$from]);
            }
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $username
     * @return string
     * @throws \Exception
     */
    public static function userJoin($username)
    {
        try {
            $username = trim($username);
            
            if (empty($username)) {
                throw new \Exception('Empty names are not allowed.');
            }

            if (Filter::check($username, 'username')) {
                throw new \Exception('The given name is not allowed.');
            }

            if (!static::isNameAvailable($username)) {
                throw new \Exception('Your name is already taken. Please try a different name.');
            }

            $token = Utils::generateToken();

            $prevname = static::raw('SELECT username FROM `@THIS` WHERE token <> ? AND username = ? ORDER BY id DESC LIMIT 1', [$token, $username])->first();

            static::raw('INSERT INTO `@THIS` (token, username, team, message) VALUES(?, ?, ?, ?)', [
                $token, $username, 'spec', '#UserJoin'
            ]);
            
            if ($prevname) {
                 static::raw('INSERT INTO `@THIS` (token, username, team, message) VALUES(?, ?, ?, ?)', [
                    $token, $username, 'spec', '#UserNameReclaim'
                ]);  
            }

            return $token;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $token
     * @param $username
     * @param $team
     * @param $message
     * @return void
     * @throws \Exception
     */
    public static function addMessage($token, $username, $team, $message)
    {
        try {
            $username = trim($username);

            if (!static::isValidToken($token)) {
                throw new \Exception('Invalid token provided.');
            }
  
            if (empty($username)) {
                throw new \Exception('Empty names are not allowed.');
            }

            if (!static::isNameAvailable($username, $token)) {
                throw new \Exception('Your name is already taken. Please try a different name.');
            }

            if (Filter::check($username, 'username')) {
                throw new \Exception('The given name is not allowed.');
            }

            if (empty($team)) {
                throw new \Exception('Please join a team before chatting.');
            }

            if (empty($message)) {
                throw new \Exception('Empty messages are not allowed.');
            }

            if (Filter::check($message, 'message')) {
                throw new \Exception('Your message contains unwanted tokens.');
            }

            $prior = static::raw('SELECT * FROM `@THIS` WHERE token = ? ORDER BY id DESC LIMIT 1 ', [$token])->first();
            if ($prior) {
                if (strtolower($prior->get('username')) !== strtolower($username)) {
                    static::addNotice('User ' . $prior->get('username') . ' changed name to ' . $username);
                }
                
                if (strtolower($prior->get('team')) !== strtolower($team)) {
                    static::addNotice('User ' . $username . ' changed team to ' . strtoupper($team));
                }
            }

            static::raw('INSERT INTO `@THIS` (token, username, team, message) VALUES(?, ?, ?, ?)', [
                $token, $username, $team, $message
            ]);
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $message
     * @return void
     * @throws \Exception
     */
    public static function addNotice($message)
    {
        try {
            $token = 'system';
            $username = 'system';
            $team = '';

            static::raw('INSERT INTO `@THIS` (token, username, team, message) VALUES(?, ?, ?, ?)', [
                $token, $username, $team, $message
            ]);
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $token
     * @return bool
     * @throws \Exception
     */
    public static function isValidToken($token)
    {
        try {
            $result = static::raw('SELECT * FROM `@THIS` WHERE token = ? LIMIT 1', [$token])->first();
            
            return $result !== null;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $username
     * @param $excltok
     * @return bool
     * @throws \Exception
     */
    public static function isNameAvailable($username, $excltok = null)
    {
        try {
            if ((!is_string($username)) || (empty($username))) {
                return false;
            }

            if ((is_string($excltok)) && (!empty($excltok))) {
                $namecount = static::raw('SELECT COUNT(*) AS `count` FROM `@THIS` WHERE username = ? AND token <> ? AND created_at > NOW() - INTERVAL ' . env('APP_NAMERESERVETIME') . ' HOUR ORDER BY id DESC', [
                    $username, $excltok
                ])->first()->get('count');
            } else {
                $namecount = static::raw('SELECT COUNT(*) AS `count` FROM `@THIS` WHERE username = ? AND created_at > NOW() - INTERVAL ' . env('APP_NAMERESERVETIME') . ' HOUR ORDER BY id DESC', [
                    $username
                ])->first()->get('count');
            }
            
            return (!($namecount > 0));
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @return array
     * @throws \Exception
     */
    public static function getOnlineUsers()
    {
        try {
            $result = [];

            $items = static::raw('SELECT DISTINCT token FROM `@THIS` WHERE token <> ? AND created_at > NOW() - INTERVAL ' . env('APP_NAMERESERVETIME') . ' HOUR ORDER BY id DESC', [self::SYSTEM_TOKEN]);
            foreach ($items as $item) {
                $infos = static::raw('SELECT * FROM `@THIS` WHERE token = ? ORDER BY id DESC LIMIT 1', [$item->get('token')])->first();

                $result[] = [
                    'name' => $infos->get('username'),
                    'team' => $infos->get('team')
                ];
            }

            return $result;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @return int
     * @throws \Exception
     */
    public static function getOnlineCount()
    {
        try {
            $item = static::raw('SELECT COUNT(DISTINCT token) AS count FROM `@THIS` WHERE token <> ? AND created_at > NOW() - INTERVAL ' . env('APP_NAMERESERVETIME') . ' HOUR', [self::SYSTEM_TOKEN])->first();
            if ($item) {
                return (int)$item->get('count');
            }

            return 0;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @return void
     * @throws \Exception
     */
    public static function clearOldMessages()
    {
        try {
            static::raw('DELETE FROM `@THIS` WHERE created_at < NOW() - INTERVAL ' . env('APP_NAMERESERVETIME') . ' HOUR');
        } catch (\Exception $e) {
            throw $e;
        }
    }
}