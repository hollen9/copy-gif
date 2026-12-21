// Register before X installs its player handlers, including window capture handlers.
const CopyGifTwitterContext = (() => {
  let target = null;

  function isGifVideo(video) {
    if (!(video instanceof HTMLVideoElement)) return false;
    try {
      const url = new URL(video.currentSrc || video.src);
      return url.protocol === 'https:' && url.hostname === 'video.twimg.com' &&
        /^\/tweet_video\/[\w-]+\.mp4$/.test(url.pathname);
    } catch { return false; }
  }

  // X may omit its old videoComponent and videoPlayer test IDs.
  function gifAt(element) {
    if (!(element instanceof Element)) return null;
    for (let node = element; node; node = node.parentElement) {
      if (node.matches('article, body, html, main')) return null;
      if (isGifVideo(node)) return node;
      const videos = [...node.querySelectorAll('video')].filter(isGifVideo);
      if (videos.length === 1) return videos[0];
      if (videos.length > 1 || node.matches('article')) return null;
    }
    return null;
  }

  window.addEventListener('contextmenu', event => {
    target = event.composedPath()[0];
    // Preserve the browser's default action; only stop the site's handlers.
    if (gifAt(target)) event.stopImmediatePropagation();
  }, true);

  for (const name of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'auxclick']) {
    window.addEventListener(name, event => {
      if (event.button === 2 && gifAt(event.composedPath()[0])) event.stopImmediatePropagation();
    }, true);
  }

  return { get target() { return target; }, gifAt };
})();
