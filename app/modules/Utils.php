<?php

class Utils {
    /**
     * @return array
     * @throws \Exception
     */
    public static function getServerInfo()
    {
        try {
            $data = [];

            $data['sv_host'] = url();
            $data['sv_name'] = env('APP_SERVERNAME');
            $data['sv_timezone'] = env('APP_TIMEZONE');
            $data['sv_debug'] = env('APP_DEBUG');

            $data['sv_topic'] = BBCode::trio(env('APP_SERVERTOPIC'));

            $preview = env('APP_SERVERPREVIEW', '');
            if ((!empty($preview)) && (is_file(public_path() . '/img/' . $preview))) {
                $data['sv_preview'] = asset('img/' . env('APP_SERVERPREVIEW', ''));
            } else {
                $data['sv_preview'] = null;
            }

            $data['users'] = [
                'count' => Chat::getOnlineCount(),
                'users' => Chat::getOnlineUsers()
            ];

            return $data;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $serverhost
     * @return mixed
     * @throws \Exception
     */
    public static function getRemoteInfo($serverhost)
    {
        try {
            $result = static::remoteRequest($serverhost . '/api/status', [
                'curl_opt' => [
                    'follow_location' => true
                ],
                'post' => []
            ]);

            if (isset($result['data'])) {
                return json_decode($result['data']);
            }

            return null;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $url
     * @param $params
     * @return array
     * @throws \Exception
     */
    public static function remoteRequest($url, $params = null)
    {
        try {
            $curl = curl_init();

            curl_setopt($curl, CURLOPT_URL, $url);
            curl_setopt($curl, CURLOPT_RETURNTRANSFER, 1);

            if (isset($params['curl_opt']['header'])) {
                curl_setopt($curl, CURLOPT_HEADER, $params['curl_opt']['header']);
            }

            if (isset($params['curl_opt']['follow_location'])) {
                curl_setopt($curl, CURLOPT_FOLLOWLOCATION, $params['curl_opt']['follow_location']);
            }

            if (isset($params['post'])) {
                curl_setopt($curl, CURLOPT_POST, true);

                if ($params['post']) {
	                curl_setopt($curl, CURLOPT_POSTFIELDS, $params['post']);
                }
            }

            if ((isset($params['header'])) && ($params['header'])) {
                curl_setopt($curl, CURLOPT_HTTPHEADER, $params['header']);
            }

            $output = curl_exec($curl);
            $info = curl_getinfo($curl);

            if (curl_error($curl)) {
                throw new \Exception(curl_error($curl));
            }

            @curl_close($curl);

            return [
                'info' => $info,
                'data' => $output
            ];
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @return array
     * @throws \Exception
     */
    public static function getSmileyList()
    {
        try {
            $result = [];
            $exts = ['png', 'jpg', 'jpeg', 'svg', 'gif'];
            $files = scandir(public_path() . '/img/smileys');
            
            foreach ($files as $file) {
                if (substr($file, 0, 1) === '.') {
                    continue;
                }

                $ext = pathinfo($file, PATHINFO_EXTENSION);
                if (!in_array($ext, $exts)) {
                    continue;
                }

                $name = pathinfo($file, PATHINFO_FILENAME);

                $result[] = [
                    'code' => ':' . $name . ':',
                    'asset' => $file
                ];
            }
            
            return $result;
        } catch (\Exception $e) {
            throw $e;
        }
    }

    /**
     * @param $host
     * @return string
     */
    public static function formatServerHost($host)
    {
        if (empty($host)) {
            return '';
        }

        if (strpos($host, 'https://') !== 0) {
            $host = 'https://' . $host;
        }

        if (substr($host, -1, 1) === '/') {
            $host = substr($host, 0, strlen($host) - 1);
        }

        return $host;
    }

    /**
     * @param $username
     * @return string
     */
    public static function generateToken($username)
    {
        return md5($username);
    }

    /**
     * @param array $arr
     * @return object
     */
    public static function array2object(array $arr)
    {
        return json_decode(json_encode($arr));
    }
}
