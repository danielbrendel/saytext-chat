<?php

/*
    Asatru PHP - Example controller

    Add here all your needed routes implementations related to 'index'.
*/

/**
 * Example index controller
 */
class IndexController extends BaseController {
	const INDEX_LAYOUT = 'layout';

	/**
	 * Perform base initialization
	 * 
	 * @return void
	 */
	public function __construct()
	{
		parent::__construct(self::INDEX_LAYOUT);
	}

	/**
	 * Handles URL: /
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\ViewHandler|Asatru\View\RedirectHandler
	 */
	public function index($request)
	{
		if (env('APP_SERVERONLY', false)) {
			return redirect('/chat');
		}

		return parent::view(['content', 'index']);
	}

	/**
	 * Handles URL: /settings
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\ViewHandler|Asatru\View\RedirectHandler
	 */
	public function settings($request)
	{
		if (env('APP_SERVERONLY', false)) {
			return redirect('/chat');
		}

		return parent::view(['content', 'settings']);
	}

	/**
	 * Handles URL: /connect
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\ViewHandler|Asatru\View\RedirectHandler
	 */
	public function connect($request)
	{
		if (env('APP_SERVERONLY', false)) {
			return redirect('/chat');
		}

		return parent::view(['content', 'connect']);
	}

	/**
	 * Handles URL: /browser
	 * 
	 * @param Asatru\Controller\ControllerArg $request
	 * @return Asatru\View\ViewHandler|Asatru\View\RedirectHandler
	 */
	public function browser($request)
	{
		if (env('APP_SERVERONLY', false)) {
			return redirect('/chat');
		}

		return parent::view(['content', 'browser']);
	}
}
