// Play the home page intro at normal speed instead of extending its duration.
export const LOADER_PLAYBACK_RATE = 1;

// Runs in the page <head> before the video starts, so the very first frame already plays slowly.
export const loaderSpeedScript = `(function(){var r=${LOADER_PLAYBACK_RATE};function s(e){var v=e.target;if(v&&v.closest&&v.closest('[data-loader]')){v.defaultPlaybackRate=r;v.playbackRate=r;}}['loadstart','loadedmetadata','play'].forEach(function(n){document.addEventListener(n,s,true);});})();`;
