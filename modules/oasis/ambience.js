(() => {
  const storageKey = "oceanua-oasis-ambience-muted";
  const SoundContext = window.AudioContext || window.webkitAudioContext;
  let context;
  let recording;

  function loadRecording(source) {
    const wav = new URL(source);
    const asset = new URL("oasis-birds-and-brook-loop.js", wav);
    asset.search = wav.search;
    // A script can load the local recording when the app is opened from disk.
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = asset.href;
      script.onload = () => {
        const encoded = window.OCEANUA_AMBIENCE_FLAC;
        delete window.OCEANUA_AMBIENCE_FLAC;
        script.remove();
        try {
          resolve(Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0)).buffer);
        } catch (error) {
          reject(error);
        }
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Oasis ambience could not be loaded."));
      };
      document.head.append(script);
    }).then((bytes) => context.decodeAudioData(bytes));
  }

  window.createOasisAmbience = (media, updateSpeaker) => {
    let muted = false;
    try { muted = localStorage.getItem(storageKey) === "true"; } catch {}
    let useMedia = !SoundContext;
    let pending;
    let source;
    let offset = 0;
    let startedAt = 0;

    const update = () => updateSpeaker(!muted && (Boolean(source) || (!media.paused && !media.error)));
    function playMedia() {
      if (!muted && media.paused) media.play().catch(update);
    }
    function play() {
      if (muted || !media.paused) return;
      if (useMedia) {
        playMedia();
        return;
      }
      try {
        context ??= new SoundContext();
        const resumed = context.resume();
        if (pending || source) {
          resumed.catch(() => {});
          return;
        }
        const request = {};
        pending = request;
        recording ??= loadRecording(media.src);
        Promise.all([resumed, recording]).then(([, buffer]) => {
          if (pending !== request) return;
          const voice = context.createBufferSource();
          voice.buffer = buffer;
          voice.loop = true;
          voice.connect(context.destination);
          startedAt = context.currentTime;
          voice.start(startedAt, offset);
          source = voice;
          pending = null;
          update();
        }).catch(() => {
          if (pending !== request) return;
          pending = null;
          useMedia = true;
          playMedia();
        });
      } catch {
        useMedia = true;
        playMedia();
      }
    }
    function stop() {
      pending = null;
      if (source) {
        offset = (offset + context.currentTime - startedAt) % source.buffer.duration;
        source.stop();
        source.disconnect();
        source = null;
      }
      media.pause();
      update();
    }
    function toggle() {
      // If autoplay was blocked, the first press starts playback.
      if (muted || source || !media.paused) {
        muted = !muted;
        try { localStorage.setItem(storageKey, String(muted)); } catch {}
      }
      if (muted) stop();
      else play();
    }
    media.addEventListener("playing", update);
    media.addEventListener("pause", update);
    media.addEventListener("error", update);
    update();
    return { play, toggle, update, stop };
  };
})();
