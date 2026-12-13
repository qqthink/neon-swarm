/**
 * NEON SWARM: CORE SURVIVOR — CrazyGames SDK v3 Wrapper
 * Official CrazyGames SDK v3 integration with safe feature detection,
 * 1,100ms throttled gameplayStart/Stop & happytime, muteAudio sync,
 * rewarded & midgame ads, and clean zero-error local/offline fallback.
 */
(function (global) {
  'use strict';

  const THROTTLE_MS = 1100;
  const MIDGAME_COOLDOWN_MS = 120000;

  const CrazyGamesSDKWrapper = {
    platform: 'crazygames',
    initialized: false,
    sdkAvailable: false,
    environment: 'local', // 'crazygames' | 'local' | 'disabled'
    gameplayActive: false,
    muteAudio: false,
    _muteCallbacks: [],
    _pauseCallbacks: [],
    _resumeCallbacks: [],
    _adInProgress: false,
    _loadingStarted: false,
    _loadingStopped: false,
    _lastMidgameTime: 0,
    _lastGameplayStart: 0,
    _lastGameplayStop: 0,
    _lastHappytime: 0,

    async init() {
      if (this.initialized) return;
      this.initialized = true;

      const cg = global.CrazyGames && global.CrazyGames.SDK;
      if (!cg) {
        this.sdkAvailable = false;
        this.environment = 'local';
        return;
      }

      try {
        if (typeof cg.init === 'function') {
          await cg.init();
        }
        this.sdkAvailable = true;
        this.environment = cg.environment || 'local';
        this.loadingStart();

        if (cg.game) {
          if (cg.game.settings && typeof cg.game.settings.muteAudio === 'boolean') {
            this.muteAudio = cg.game.settings.muteAudio;
            this._notifyMute(this.muteAudio);
          }
          if (typeof cg.game.addSettingsChangeListener === 'function') {
            cg.game.addSettingsChangeListener((settings) => {
              if (settings && typeof settings.muteAudio === 'boolean') {
                this.muteAudio = settings.muteAudio;
                this._notifyMute(this.muteAudio);
              }
            });
          }
        }
      } catch (_err) {
        this.sdkAvailable = false;
        this.environment = 'local';
      }
    },

    getQueryLang() {
      try {
        const params = new URLSearchParams(global.location && global.location.search ? global.location.search : '');
        const q = (params.get('lang') || '').trim().toLowerCase();
        if (q === 'ru' || q === 'en') return q;
      } catch (_e) {}
      return null;
    },

    getDetectedLang() {
      return this.getQueryLang() || 'en';
    },

    onMuteChange(cb) {
      if (typeof cb === 'function') {
        this._muteCallbacks.push(cb);
        cb(this.muteAudio);
      }
    },

    onLangDetected(_cb) {
      // CrazyGames defaults to English unless ?lang=ru or manual toggle
    },

    onPlatformPause(cb) {
      if (typeof cb === 'function') this._pauseCallbacks.push(cb);
    },

    onPlatformResume(cb) {
      if (typeof cb === 'function') this._resumeCallbacks.push(cb);
    },

    _notifyMute(muted) {
      for (let i = 0; i < this._muteCallbacks.length; i++) {
        try {
          this._muteCallbacks[i](muted);
        } catch (_e) {}
      }
    },

    _notifyPause() {
      for (let i = 0; i < this._pauseCallbacks.length; i++) {
        try {
          this._pauseCallbacks[i]();
        } catch (_e) {}
      }
    },

    _notifyResume() {
      for (let i = 0; i < this._resumeCallbacks.length; i++) {
        try {
          this._resumeCallbacks[i]();
        } catch (_e) {}
      }
    },

    loadingStart() {
      if (!this.sdkAvailable || this._loadingStarted) return;
      this._loadingStarted = true;
      try {
        const g = global.CrazyGames && global.CrazyGames.SDK && global.CrazyGames.SDK.game;
        if (!g) return;
        if (typeof g.loadingStart === 'function') g.loadingStart();
        else if (typeof g.sdkGameLoadingStart === 'function') g.sdkGameLoadingStart();
      } catch (_e) {}
    },

    loadingStop() {
      if (!this.sdkAvailable || this._loadingStopped) return;
      this._loadingStopped = true;
      try {
        const g = global.CrazyGames && global.CrazyGames.SDK && global.CrazyGames.SDK.game;
        if (!g) return;
        if (typeof g.loadingStop === 'function') g.loadingStop();
        else if (typeof g.sdkGameLoadingStop === 'function') g.sdkGameLoadingStop();
      } catch (_e) {}
    },

    gameplayStart() {
      if (this.gameplayActive) return;
      this.gameplayActive = true;
      if (!this.sdkAvailable) return;
      const now = Date.now();
      if (now - this._lastGameplayStart < THROTTLE_MS) return;
      this._lastGameplayStart = now;
      try {
        global.CrazyGames.SDK.game.gameplayStart();
      } catch (_e) {}
    },

    gameplayStop() {
      if (!this.gameplayActive) return;
      this.gameplayActive = false;
      if (!this.sdkAvailable) return;
      const now = Date.now();
      if (now - this._lastGameplayStop < THROTTLE_MS) return;
      this._lastGameplayStop = now;
      try {
        global.CrazyGames.SDK.game.gameplayStop();
      } catch (_e) {}
    },

    happytime() {
      if (!this.sdkAvailable) return;
      const now = Date.now();
      if (now - this._lastHappytime < THROTTLE_MS) return;
      this._lastHappytime = now;
      try {
        global.CrazyGames.SDK.game.happytime();
      } catch (_e) {}
    },

    isLivePortal() {
      return this.sdkAvailable && this.environment === 'crazygames';
    },

    requestRewardedAd({ onStart, onReward, onError } = {}) {
      if (this._adInProgress) return;
      this._adInProgress = true;

      const cg = global.CrazyGames && global.CrazyGames.SDK;
      const canRequestRealAd =
        this.sdkAvailable &&
        this.environment !== 'disabled' &&
        cg &&
        cg.ad &&
        typeof cg.ad.requestAd === 'function';

      if (!canRequestRealAd) {
        if (typeof onStart === 'function') onStart();
        setTimeout(() => {
          this._adInProgress = false;
          if (typeof onReward === 'function') onReward(true);
        }, 260);
        return;
      }

      try {
        this.gameplayStop();
        cg.ad.requestAd('rewarded', {
          adStarted: () => {
            this._notifyPause();
            if (typeof onStart === 'function') onStart();
          },
          adFinished: () => {
            this._adInProgress = false;
            this._notifyResume();
            if (typeof onReward === 'function') onReward(false);
          },
          adError: (error) => {
            this._adInProgress = false;
            this._notifyResume();
            if (!this.isLivePortal()) {
              if (typeof onReward === 'function') onReward(true);
              return;
            }
            if (typeof onError === 'function') onError(error);
          },
        });
      } catch (err) {
        this._adInProgress = false;
        this._notifyResume();
        if (!this.isLivePortal()) {
          if (typeof onReward === 'function') onReward(true);
        } else if (typeof onError === 'function') {
          onError(err);
        }
      }
    },

    requestMidgameAd({ onStart, onFinish } = {}) {
      const now = Date.now();
      if (this._adInProgress || now - this._lastMidgameTime < MIDGAME_COOLDOWN_MS) {
        if (typeof onFinish === 'function') onFinish();
        return;
      }

      const cg = global.CrazyGames && global.CrazyGames.SDK;
      if (!this.isLivePortal() || !cg || !cg.ad || typeof cg.ad.requestAd !== 'function') {
        if (typeof onFinish === 'function') onFinish();
        return;
      }

      this._adInProgress = true;
      this._lastMidgameTime = now;
      try {
        this.gameplayStop();
        cg.ad.requestAd('midgame', {
          adStarted: () => {
            this._notifyPause();
            if (typeof onStart === 'function') onStart();
          },
          adFinished: () => {
            this._adInProgress = false;
            this._notifyResume();
            if (typeof onFinish === 'function') onFinish();
          },
          adError: () => {
            this._adInProgress = false;
            this._notifyResume();
            if (typeof onFinish === 'function') onFinish();
          },
        });
      } catch (_err) {
        this._adInProgress = false;
        this._notifyResume();
        if (typeof onFinish === 'function') onFinish();
      }
    },
  };

  global.NeonSwarmSDK = CrazyGamesSDKWrapper;
})(window);
