// YouTube चा अधिकृत प्लेअर (iframe) — <audio> सारखा वापरता येतो: play, pause, currentTime, duration, ended.
// • बाहेरची कोणतीही स्क्रिप्ट ॲपमध्ये लोड होत नाही; फक्त postMessage ने आदेश जातात (enablejsapi).
// • YouTube चे नियम: व्हिडिओ नेहमी दिसतो, किमान २००×२०० px, झाकला जात नाही, ॲप मागे गेलं की थांबतो.
(function () {
  const O = 'https://www.youtube.com', VID = /^[\w-]{11}$/;
  class YtEl extends EventTarget {
    constructor() {
      super();
      Object.assign(this, { vid: '', pl: '', ids: [], paused: true, ended: false, live: false, dead: false, err: 0, meta: null, f: null, box: null, _t: 0, _at: 0, _d: 0, _r: 1, _vol: 1, _st: -9, _fresh: false });
      window.addEventListener('message', (e) => this._msg(e));
      setInterval(() => { if (!this.paused && this._at) this._ev('timeupdate'); }, 1000);
    }
    _ev(n) { this.dispatchEvent(new Event(n)); }
    get currentTime() { const t = this._t + (this._at ? ((Date.now() - this._at) / 1000) * this._r : 0); return this._d ? Math.min(this._d, t) : t; }
    set currentTime(s) { this._t = Math.max(0, +s || 0); if (this._at) this._at = Date.now(); this.cmd('seekTo', [this._t, true]); this._ev('timeupdate'); }
    get duration() { return this._d || NaN; }
    get volume() { return this._vol; }
    set volume(v) { v = Math.max(0, Math.min(1, +v || 0)); if (Math.abs(v - this._vol) < 0.01) return; this._vol = v; this.cmd('setVolume', [Math.round(v * 100)]); }
    get playbackRate() { return this._r; }
    set playbackRate(r) { r = +r || 1; if (r === this._r) return; this._t = this.currentTime; if (this._at) this._at = Date.now(); this._r = r; this.cmd('setPlaybackRate', [r]); }
    _post(o) { try { this.f.contentWindow.postMessage(JSON.stringify(Object.assign({ id: 1, channel: 'widget' }, o)), O); } catch (e) {} }
    cmd(func, args) { if (this.f && this.live) this._post({ event: 'command', func, args: args || [] }); }
    // t: {yt: व्हिडिओ} किंवा {pl: प्लेलिस्ट}
    open(t, at) {
      this._t = +at || 0; this._at = 0; this._d = +t.dur || 0; this._st = -9; this._fresh = false; this.ended = false; this.err = 0; this.ids = [];
      this.vid = VID.test(t.yt || '') ? t.yt : ''; this.pl = this.vid ? '' : String(t.pl || '').replace(/[^\w-]/g, '');
      if (!this.f || !this.live) this._make();
      else if (this.pl) this.cmd('loadPlaylist', [{ listType: 'playlist', list: this.pl, index: 0 }]);
      else this.cmd('loadVideoById', [this.vid, this._t]);
    }
    _make() {
      if (!this.box) {
        this.box = document.createElement('div'); this.box.id = 'ytHost'; this.box.className = 'yth off';
        this.box.innerHTML = '<div class="yth-b"></div><div class="yth-f"></div><div class="yth-h"></div>'; document.body.appendChild(this.box);
      }
      const p = new URLSearchParams({ enablejsapi: 1, origin: location.origin, autoplay: 1, playsinline: 1, rel: 0, iv_load_policy: 3, fs: window.Capacitor ? 0 : 1 });
      if (this._t > 1) p.set('start', Math.floor(this._t));
      if (this.pl) { p.set('listType', 'playlist'); p.set('list', this.pl); }
      const f = document.createElement('iframe'); f.id = 'ytF'; f.title = 'YouTube'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.allowFullscreen = true;
      f.src = `${O}/embed/${this.vid || 'videoseries'}?${p}`;
      this.live = this.dead = false; this.f = f; const w = this.box.querySelector('.yth-f'); w.textContent = ''; w.appendChild(f);
      clearInterval(this._hs); let n = 0;
      this._hs = setInterval(() => {
        if (this.live || this.f !== f) { clearInterval(this._hs); return; }
        this._post({ event: 'listening' });
        if (++n > 40) { clearInterval(this._hs); this.dead = true; this._ev('ytdead'); }
      }, 400);
    }
    play() { if (!this.vid && !this.pl) return Promise.reject(new Error('empty')); if (!this.f) this._make(); else if (this._st !== -9) this.cmd('playVideo'); this.ended = false; this._want = true; if (this.paused) { this.paused = false; this._ev('play'); } return Promise.resolve(); }
    pause() { this._want = false; this.cmd('pauseVideo'); this._off(); }
    _off() { this._t = this.currentTime; this._at = 0; if (!this.paused) { this.paused = true; this._ev('pause'); } }
    close() { clearInterval(this._hs); this.pause(); if (this.f) this.f.remove(); this.f = null; this.live = this.dead = false; this.vid = this.pl = ''; if (this.box) this.box.className = 'yth off'; }
    _msg(e) {
      if (!this.f || e.source !== this.f.contentWindow || e.origin !== O || typeof e.data !== 'string') return;
      let d; try { d = JSON.parse(e.data); } catch (x) { return; }
      if (!d || !d.event) return;
      if (!this.live) {
        this.live = true; this.dead = false; clearInterval(this._hs);
        ['onReady', 'onStateChange', 'onError', 'onAutoplayBlocked'].forEach((n) => this.cmd('addEventListener', [n]));
        if (this._vol !== 1) this.cmd('setVolume', [Math.round(this._vol * 100)]);
        if (this._r !== 1) this.cmd('setPlaybackRate', [this._r]);
        this.cmd(this._want ? 'playVideo' : 'pauseVideo'); this._ev('ytlive');
      }
      if (d.event === 'initialDelivery' || d.event === 'infoDelivery') this._info(d.info || {});
      else if (d.event === 'onStateChange') this._state(+(d.info && d.info.playerState != null ? d.info.playerState : d.info));
      else if (d.event === 'onError') { this.err = +(d.info && d.info.errorCode != null ? d.info.errorCode : d.info) || 1; this._ev('yterr'); }
      else if (d.event === 'onAutoplayBlocked') this._off();
    }
    _info(i) {
      const v = i.videoData, id = v && VID.test(v.video_id || '') ? v.video_id : '';
      if (id && (id === this.vid || (!this.vid && this.pl))) this._fresh = true;
      if (id && this._fresh && id !== this.vid) { this.vid = id; this._t = 0; this._d = 0; this._ev('ytvideo'); }
      if (id && id === this.vid && v.title && !(this.meta && this.meta.id === id && this.meta.t === v.title)) { this.meta = { id, t: String(v.title), a: String(v.author || '') }; this._ev('ytmeta'); }
      if (this.pl && Array.isArray(i.playlist) && i.playlist.length > this.ids.length) { this.ids = i.playlist.filter((x) => VID.test(x)).slice(0, 200); this._ev('ytlist'); }
      if (i.playerState != null) this._state(+i.playerState);
      if (!this._fresh) return;
      if (i.duration > 0 && Math.abs(i.duration - this._d) > 0.5) { this._d = +i.duration; this._ev('loadedmetadata'); }
      if (i.currentTime != null) { this._t = +i.currentTime || 0; if (this._at) this._at = Date.now(); }
    }
    _state(s) {
      if (s === -1 || s === 3 || s === 1) this._fresh = true;
      if (s === this._st || !this._fresh) return; this._st = s;
      if (s === 1) { this._at = Date.now(); this.ended = false; if (this.paused) { this.paused = false; this._ev('play'); } else this._ev('timeupdate'); }
      else if (s === 2) this._off();
      else if (s === 0) { this.ended = true; this._t = this._d; this._at = 0; if (!this.paused) { this.paused = true; this._ev('pause'); } this._ev('ended'); }
      else { this._t = this.currentTime; this._at = 0; }
    }
  }
  window.TitviYtEl = YtEl;
})();
