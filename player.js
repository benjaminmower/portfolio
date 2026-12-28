// Every thumbnail is also a direct link when JavaScript or the dialog API is unavailable.
const player = document.querySelector('#player');
const frame = player.querySelector('.frame');
const title = player.querySelector('h2');
const external = player.querySelector('a');
const tutorial = document.querySelector('#alyces-art-studio');
let previousHash = '';

function showVideo(card) {
  const { id, start } = card.dataset;
  const label = card.querySelector('.video-title').textContent;
  const media = document.createElement(id ? 'iframe' : 'video');

  if (id) {
    const url = new URL('https://www.youtube-nocookie.com/embed/' + id);
    url.searchParams.set('autoplay', '1');
    url.searchParams.set('rel', '0');
    if (start) url.searchParams.set('start', start);
    media.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    media.allowFullscreen = true;
    media.referrerPolicy = 'strict-origin-when-cross-origin';
    media.src = url.href;
  } else {
    media.controls = true;
    media.autoplay = true;
    media.playsInline = true;
    media.poster = card.querySelector('img').src;
    media.src = card.href;
  }

  previousHash = location.hash === '#' + card.id ? '' : location.hash;
  if (card.id) history.replaceState(null, '', '#' + card.id);
  external.href = card.href;
  external.textContent = id ? 'Watch on YouTube' : 'Open video in a new tab';
  title.textContent = label;
  media.title = label;
  frame.replaceChildren(media);
  player.showModal();
}

if (typeof player.showModal === 'function') {
  document.querySelectorAll('.vcard').forEach(card => {
    card.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showVideo(card);
    });
  });

  player.querySelector('button').addEventListener('click', () => player.close());
  player.addEventListener('click', event => {
    if (event.target === player) player.close();
  });
  player.addEventListener('close', () => {
    const video = player.querySelector('video');
    if (video) video.pause();
    frame.replaceChildren();
    if (location.hash === '#' + tutorial.id) {
      history.replaceState(null, '', location.pathname + location.search + previousHash);
    }
  });

  // Keep the original direct link to the art tutorial separate from the website project.
  if (location.hash === '#' + tutorial.id) showVideo(tutorial);
}
