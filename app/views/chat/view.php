<div class="headline">
	<div>{{ $serverinfo->sv_name }}</div>
	<div>{!! BBCode::transform($serverinfo->sv_topic->raw) !!}</div>
</div>

<div class="container">
	<div class="saytext-chat" style="background-image: url('{{ asset('img/backgrounds/background' . rand(1, $max_backgrounds) . '.png') }}');">
		<div class="saytext-chat-overlay">
			<div class="saytext-chat-left">
				<div class="saytext-chat-online" onclick="window.toggleUserList();"></div>

				<div class="saytext-chat-content"></div>

				<div class="saytext-chat-smileys">
					@if (isset($smileys))
						@foreach (json_decode($smileys) as $smiley)
							<div class="saytext-chat-smileys-item" title="{{ $smiley->code }}">
								<a href="javascript:void(0);" data-smileycode="{{ $smiley->code }}">
									<img src="{{ asset('img/smileys/' . $smiley->asset) }}" alt="{{ $smiley->code }}"/>
								</a>
							</div>
						@endforeach
					@endif
				</div>

				@if (env('APP_ENABLESCRIPTING'))
				<div class="saytext-chat-script-editor">
					<textarea onchange="window.storeUserScripts(this.value);"></textarea>
				</div>
				@endif

				<div class="saytext-chat-actions">
					<div class="saytext-chat-options">
						<div class="saytext-chat-options-item" onclick="window.toggleSmileyPopup();">
							<img id="saytext-chat-option-smileys" src="{{ asset('img/icons/smileys.png') }}" alt="icon"/>
						</div>

						<div class="saytext-chat-options-item" onclick="window.localCommand('/timestamps ' + ((window.showTimestamps) ? 'off' : 'on'));">
							<img id="saytext-chat-option-timestamps" src="{{ asset('img/icons/timestamps_on.png') }}" alt="icon"/>
						</div>

						<div class="saytext-chat-options-item" onclick="window.localCommand('/switchbg');">
							<img src="{{ asset('img/icons/switchbg.png') }}" alt="icon"/>
						</div>

						<div class="saytext-chat-options-item" onclick="window.localCommand('/sound ' + ((window.soundEnable) ? 'off' : 'on'));">
							<img id="saytext-chat-option-sound" src="{{ asset('img/icons/sound_on.png') }}" alt="icon"/>
						</div>

						@if (env('APP_ENABLESCRIPTING'))
						<div class="saytext-chat-options-item" onclick="window.toggleScriptEditor();">
							<img id="saytext-chat-option-scripts" src="{{ asset('img/icons/scripts.png') }}" alt="icon"/>
						</div>
						@endif

						@if (!env('APP_SERVERONLY', false))
						<div class="saytext-chat-options-item" onclick="window.removeCookie('chat_session'); location.href = window.location.origin;">
							<img id="saytext-chat-option-exit" src="{{ asset('img/icons/exit.png') }}" alt="icon"/>
						</div>
						@endif
					</div>

					<div class="saytext-chat-actions-message">
						<form onsubmit="event.preventDefault(); window.chatMessage(); this.children[0].value = '';">
							<input class="chat-input-element" type="text" placeholder="Enter a message..."/>
						</form>
					</div>

					<div class="saytext-chat-actions-settings">
						<input class="chat-input-element" type="text" placeholder="Choose your name" onchange="localStorage.setItem('cl_name', this.value); window.chatterName = this.value;" value="{{ ($username ?? '') }}"/>

						<select class="chat-input-element chat-team-selection" title="Choose a team" onchange="localStorage.setItem('cl_team', this.value);">
							<option value="spec" {{ (((empty($userteam)) || ($userteam === 'spec')) ? 'selected' : '') }}>Spectator</option>
							<option value="t" {{ (($userteam === 't') ? 'selected' : '') }}>Terrorists</option>
							<option value="ct" {{ (($userteam === 'ct') ? 'selected' : '') }}>Counter-Terrorists</option>
						</select>
					</div>
				</div>
			</div>

			<div class="saytext-chat-right">
				<div class="saytext-chat-list"></div>
			</div>
		</div>
	</div>
</div>
