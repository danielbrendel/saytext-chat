<?php 

/**
 * Base controller class
 * 
 * Extend or modify to fit your project needs
 */
class BaseController extends Asatru\Controller\Controller {
	/**
	 * @var string
	 */
	protected $layout = 'layout';

	/**
	 * @var int
	 */
	protected const MAX_BACKGROUNDS = 10;

	/**
	 * Perform base initialization
	 * 
	 * @param $layout
	 * @return void
	 */
	public function __construct($layout = '')
	{
		if ($layout !== '') {
			$this->layout = $layout;
		}
	}

	/**
	 * A more convenient view helper
	 * 
	 * @param array $yields
	 * @param array $attr
	 * @return Asatru\View\ViewHandler
	 */
	public function view($yields, $attr = array())
	{
		return view($this->layout, $yields, $attr);
	}

	/**
	 * Respond and exit helper
	 * 
	 * @param $content
	 * @return never
	 */
	public function respond($content, $httpcode = 200, $conttype = '')
	{
		if (strlen($conttype) > 0) {
			header('Content-Type: ' . $conttype);
		}

		http_response_code($httpcode);

		if ($content instanceof Asatru\View\ViewInterface) {
			echo $content->out(true);
		} else {
			echo $content;
		}

		exit();
	}

	/**
	 * Query HTTP header value if available
	 * 
	 * @param $key
	 * @param $fallback
	 * @return mixed
	 */
	public function header($key, $fallback = null)
	{
		$key = str_replace('-', '_', strtoupper($key));

		if (isset($_SERVER['HTTP_' . $key])) {
			return $_SERVER['HTTP_' . $key];
		}

		return $fallback;
	}

	/**
     * @return void
     */
    public static function enable_cors()
    {
        $method = $_SERVER['REQUEST_METHOD'];

        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');

        if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS'])) {
            header('Access-Control-Allow-Headers: ' . $_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']);
        }

        if ($method === 'OPTIONS') {
		    http_response_code(200);
            exit();
        }
    }
}