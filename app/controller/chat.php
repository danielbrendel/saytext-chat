<?php

class ChatController extends BaseController {
    /**
	 * @var string
	 */
	protected $layout = 'chat/layout';

    /**
	 * Perform base initialization
	 * 
	 * @return void
	 */
    public function __construct()
    {
        parent::enable_cors();
    }

    /**
	 * Handles URL: /chat
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\ViewHandler
	 */
	public function index($request)
	{
        $serverhost = $request->params()->query('host', '');
		$username = $request->params()->query('username', '');
		$userteam = $request->params()->query('team', '');

		if ((!empty($username)) && (!Chat::isNameAvailable($username))) {
			$username = $username . '-' . substr(md5(random_bytes(55)), 0, 10);
		}

		$smileys = Cache::remember('smileys.list', 3000, function() {
			return json_encode(Utils::getSmileyList());
		});

        $serverhost = Utils::formatServerHost($serverhost);

        if (empty($serverhost)) {
            $serverinfo = Utils::array2object(Utils::getServerInfo());
        } else {
            $serverinfo = Utils::getRemoteInfo($serverhost)->data;
        }

		return parent::view(['content', 'chat/view'], [
			'max_backgrounds' => self::MAX_BACKGROUNDS,
            'serverhost' => $serverhost,
            'serverinfo' => $serverinfo,
			'username' => $username,
			'userteam' => $userteam,
			'smileys' => $smileys
		]);
	}

    /**
	 * Handles URL: /chat/join
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function join($request)
	{
		try {
            $username = $request->params()->query('username');

            $token = Chat::userJoin($username);

            return json([
                'code' => 200,
                'token' => $token
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/message
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function message($request)
	{
		try {
            $token = $request->params()->query('token');
            $username = $request->params()->query('username');
            $team = $request->params()->query('team');
            $message = $request->params()->query('message');

            Chat::addMessage($token, $username, $team, $message);

            return json([
                'code' => 200
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/fetch
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function fetch($request)
	{
		try {
            $from = $request->params()->query('from');
            $result = [];
            $messages = Chat::fetchMessages($from);

            foreach ($messages as $msg) {
                $result[] = [
                    'id' => $msg->get('id'),
                    'username' => $msg->get('username'),
                    'team' => $msg->get('team'),
                    'message' => $msg->get('message'),
                    'context' => ($msg->get('token') === 'system') ? 'system' : 'user',
                    'date' => date('Y-m-d H:i:s', strtotime($msg->get('created_at')))
                ];
            }

            return json([
                'code' => 200,
                'messages' => $result
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/online
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function online($request)
	{
		try {
            $count = Chat::getOnlineCount();

            return json([
                'code' => 200,
                'count' => $count
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/users
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function users($request)
	{
		try {
            $users = Chat::getOnlineUsers();

            return json([
                'code' => 200,
                'users' => $users
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/checkname
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function checkname($request)
	{
		try {
            $username = $request->params()->query('username');

            $status = Chat::isNameAvailable($username);

            return json([
                'code' => 200,
                'data' => [
                    'username' => $username,
                    'status' => $status
                ]
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}

    /**
	 * Handles URL: /chat/clear
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\JsonHandler
	 */
	public function clear($request)
	{
		try {
            Chat::clearOldMessages();

            return json([
                'code' => 200
            ]);
        } catch (\Exception $e) {
            return json([
                'code' => 500,
                'msg' => $e->getMessage()
            ]);
        }
	}
}
    