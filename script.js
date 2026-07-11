/* ============================================================
   THE DAVE HAWKINS ARCHIVE
   One ordered, newest-first data model (`releases`) renders the
   whole archive and drives the brutalist bottom player.

   Add a future release: one object in `releases` (top = newest)
   plus assets in mp3/, art/, lyrics/. Nothing else.
   ============================================================ */

// type: 'single' | 'ep'.  audio/lyrics may be null.
// lyricsType: 'lrc' (synced) | 'txt' (static) | null.  video: YouTube id | null.
// year: best-guess release year; CONFIRM / REORDER as needed.
const releases = [
  {
    key: 'halfaliveep', title: 'Half Alive EP', year: 2026, date: '2026-01-30', type: 'ep',
    art: 'art/halfalive.jpg',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/album/half-alive-ep',
      spotify: 'https://open.spotify.com/album/2QsMDPknUoR402g9bDg7sI',
      apple: 'https://music.apple.com/us/album/half-alive-ep-ep/1853706813'
    },
    tracks: [
      { key: 'withlove', title: 'With Love', art: 'art/withlove.jpg', audio: 'mp3/withlove.mp3', lyrics: 'lyrics/withlove.lrc', lyricsType: 'lrc', video: 'aEHIni3-naY' },
      { key: 'aloop', title: 'A Loop', art: 'art/aloop.jpg', audio: 'mp3/aloop.mp3', lyrics: 'lyrics/aloop.lrc', lyricsType: 'lrc', video: 'LGvOouPAe1A' },
      { key: 'flicker', title: 'Flicker', art: 'art/flicker.jpg', audio: 'mp3/flicker.mp3', lyrics: 'lyrics/flicker.lrc', lyricsType: 'lrc', video: null },
      { key: 'goodbehavior', title: 'Good Behavior', art: 'art/goodbehavior.jpg', audio: 'mp3/goodbehavior.mp3', lyrics: 'lyrics/goodbehavior.lrc', lyricsType: 'lrc', video: null },
      { key: 'halfalive', title: 'Half Alive', art: 'art/halfalive.jpg', audio: 'mp3/halfalive.mp3', lyrics: 'lyrics/halfalive.lrc', lyricsType: 'lrc', video: null }
    ]
  },
  {
    key: 'howmanymoredecembers', title: 'How Many More Decembers', year: 2025, date: '2025-11-26', type: 'single',
    art: 'art/howmanymoredecembers.jpg',
    audio: 'mp3/howmanymoredecembers.mp3', lyrics: 'lyrics/howmanymoredecembers.txt', lyricsType: 'txt',
    video: null,
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/how-many-more-decembers',
      spotify: 'https://open.spotify.com/track/7tmRqs4PmRHFncK7Dv2OXV',
      apple: 'https://music.apple.com/us/song/how-many-more-decembers/1856726930'
    },
    live: {
      key: 'howmanymoredecemberslive', title: 'How Many More Decembers (Live)',
      audio: null, video: 'QxNKhkylDGY', links: null
    }
  },
  {
    key: 'woolandfur', title: 'Wool & Fur', year: 2025, date: '2025-02-07', type: 'single',
    art: 'art/woolandfur.jpg',
    audio: 'mp3/woolandfur.mp3', lyrics: 'lyrics/woolandfur.txt', lyricsType: 'txt',
    video: 'iN3Lr3CLIcU',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/album/wool-fur-steel-ash',
      spotify: 'https://open.spotify.com/track/28N2IKHLKaOQnnRePZi1LA',
      apple: 'https://music.apple.com/us/album/wool-fur/1793999076'
    },
    bside: { key: 'steelandash', title: 'Steel & Ash', art: 'art/steelandash.jpg', audio: 'mp3/steelandash.mp3', lyrics: null, lyricsType: null, video: null }
  },
  {
    key: 'itsalongdrivetochristmas', title: "It's a Long Drive to Christmas", year: 2024, date: '2024-12-10', type: 'single',
    art: 'art/itsalongdrivetochristmas.jpg',
    audio: 'mp3/itsalongdrivetochristmas.mp3', lyrics: 'lyrics/itsalongdrivetochristmas.txt', lyricsType: 'txt',
    video: 'u6ecaHt03eY',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/album/its-a-long-drive-to-christmas-nuclear-winter-wonderland',
      spotify: 'https://open.spotify.com/track/6tKWs1epFF0Izrh1ErVupB',
      apple: 'https://music.apple.com/us/song/its-a-long-drive-to-christmas/1782532689'
    },
    bside: { key: 'nuclearwinterwonderland', title: 'Nuclear Winter Wonderland', art: 'art/nuclearwinterwonderland.jpg', audio: 'mp3/nuclearwinterwonderland.mp3', lyrics: null, lyricsType: null, video: null }
  },
  {
    key: 'bones', title: 'Bones', year: 2024, date: '2024-10-31', type: 'single',
    art: 'art/bones.jpg',
    audio: 'mp3/bones.mp3', lyrics: null, lyricsType: null,
    video: 'Y7pT_aJnpMU',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/bones',
      spotify: 'https://open.spotify.com/track/2jcyB4383Nk9NHAPv9aSB7',
      apple: 'https://music.apple.com/us/album/bones/1776039528?i=1776039739'
    },
    live: {
      key: 'boneslive', title: 'Bones (Live)',
      audio: 'mp3/bones-live.mp3', video: 'SZ_QA-D0gGA',
      links: {
        bandcamp: 'https://iamdavehawkins.bandcamp.com/track/bones-live-piano-version',
        spotify: 'https://open.spotify.com/track/58lJ1sjW1wu0WNVUcmAo76',
        apple: 'https://music.apple.com/us/song/bones-live-piano-version/1838224466'
      }
    }
  },
  {
    key: 'colorsoftheleaves', title: 'Colors of the Leaves', year: 2024, date: '2024-09-13', type: 'single',
    art: 'art/colorsoftheleaves.jpg',
    audio: 'mp3/colorsoftheleaves.mp3', lyrics: null, lyricsType: null,
    video: '-D9iPx8mreY',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/colors-of-the-leaves',
      spotify: 'https://open.spotify.com/track/7csONNJ4lF6UOkMBIOLc03',
      apple: 'https://music.apple.com/us/album/colors-of-the-leaves/1767340057?i=1767340058'
    },
    live: {
      key: 'colorsoftheleaveslive', title: 'Colors of the Leaves (Live)',
      audio: 'mp3/colorsoftheleaves-live.mp3', video: null,
      links: {
        spotify: 'https://open.spotify.com/track/0aI7VIESiVxzUAPUnfo11g',
        apple: 'https://music.apple.com/us/song/colors-of-the-leaves-live-piano-version/1838216379'
      }
    }
  },
  {
    key: 'santafe', title: 'Santa Fe', year: 2024, date: '2024-05-24', type: 'single',
    art: 'art/santafe.jpg',
    audio: 'mp3/santafe.mp3', lyrics: 'lyrics/santafe.txt', lyricsType: 'txt',
    video: null,
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/santa-fe',
      spotify: 'https://open.spotify.com/track/4EyzQwjShHM0mEYZ9opnCq',
      apple: 'https://music.apple.com/us/album/santa-fe/1747420462?i=1747420463'
    }
  },
  {
    key: 'richmondairportgroundcrew', title: 'Richmond Airport Ground Crew', year: 2024, date: '2024-01-26', type: 'single',
    art: null,
    audio: 'mp3/richmondairportgroundcrew.mp3', lyrics: 'lyrics/richmondairportgroundcrew.txt', lyricsType: 'txt',
    video: '95IP0zr2AfI',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/richmond-airport-ground-crew',
      spotify: 'https://open.spotify.com/search/richmond%20airport%20ground%20crew%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=richmond%20airport%20ground%20crew%20dave%20hawkins'
    }
  },
  {
    key: 'strawberrysummer', title: 'Strawberry Summer', year: 2023, date: '2023-09-29', type: 'single',
    art: 'art/strawberrysummer.jpg',
    audio: 'mp3/strawberrysummer.mp3', lyrics: null, lyricsType: null,
    video: 'xFu3cpPFpOA',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/strawberry-summer',
      spotify: 'https://open.spotify.com/track/5pGtnfN61RAYLBpTJW4BHH',
      apple: 'https://music.apple.com/us/album/strawberry-summer-single/1707644050'
    }
  },
  {
    key: 'theaspen', title: 'The Aspen', year: 2023, date: '2023-08-04', type: 'single',
    art: 'art/theaspen.jpg',
    audio: 'mp3/theaspen.mp3', lyrics: 'lyrics/theaspen.txt', lyricsType: 'txt',
    video: null,
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/the-aspen',
      spotify: 'https://open.spotify.com/search/the%20aspen%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=the%20aspen%20dave%20hawkins'
    }
  },
  {
    key: 'stairsinwhite', title: 'Stairs in White', year: 2023, date: '2023-06-23', type: 'single',
    art: 'art/stairsinwhite.jpg',
    audio: 'mp3/stairsinwhite.mp3', lyrics: 'lyrics/stairsinwhite.txt', lyricsType: 'txt',
    video: 'LFRprDIdUao',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/stairs-in-white',
      spotify: 'https://open.spotify.com/search/stairs%20in%20white%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=stairs%20in%20white%20dave%20hawkins'
    }
  },
  {
    key: 'thedayyounevercame', title: 'The Day You Never Came', year: 2023, date: '2023-05-19', type: 'single',
    art: 'art/thedayyounevercame.jpg',
    audio: 'mp3/thedayyounevercame.mp3', lyrics: 'lyrics/thedayyounevercame.txt', lyricsType: 'txt',
    video: null,
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/the-day-you-never-came',
      spotify: 'https://open.spotify.com/search/the%20day%20you%20never%20came%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=the%20day%20you%20never%20came%20dave%20hawkins'
    }
  },
  {
    key: 'dustyrecord', title: 'Dusty Record', year: 2023, date: '2023-04-21', type: 'single',
    art: 'art/dustyrecord.jpg',
    audio: 'mp3/dustyrecord.mp3', lyrics: 'lyrics/dustyrecord.txt', lyricsType: 'txt',
    video: 'O9CZYCK5aRY',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/dusty-record',
      spotify: 'https://open.spotify.com/search/dusty%20record%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=dusty%20record%20dave%20hawkins'
    }
  },
  {
    key: 'upahead', title: 'Up Ahead', year: 2023, date: '2023-01-06', type: 'single',
    art: 'art/upahead.jpg',
    audio: 'mp3/upahead.mp3', lyrics: 'lyrics/upahead.txt', lyricsType: 'txt',
    video: 'lYajdnLMBm4',
    links: {
      bandcamp: 'https://iamdavehawkins.bandcamp.com/track/up-ahead',
      spotify: 'https://open.spotify.com/search/up%20ahead%20dave%20hawkins',
      apple: 'https://music.apple.com/us/search?term=up%20ahead%20dave%20hawkins'
    }
  }
];

// ---- Flatten releases into a playable track index ----------
const tracks = {};      // key -> { title, album, art, audio, lyrics, lyricsType }
const trackOrder = [];  // newest-first list of playable keys (have audio)

function registerTrack(t, albumLabel, albumArt) {
  tracks[t.key] = {
    title: t.title, album: albumLabel,
    art: t.art || albumArt,
    audio: t.audio || null, lyrics: t.lyrics || null, lyricsType: t.lyricsType || null
  };
  if (t.audio) trackOrder.push(t.key);
}
releases.forEach(r => {
  if (r.type === 'ep') r.tracks.forEach(t => registerTrack(t, r.title, r.art));
  else {
    registerTrack(r, 'single', r.art);
    if (r.bside) registerTrack(r.bside, r.title + ' (b-side)', r.art);
  }
  if (r.live && r.live.audio) registerTrack(r.live, 'live', r.art);
});

// ============================================================
//  RENDER
// ============================================================
const archiveEl = document.getElementById('archive');
const yearJumpEl = document.getElementById('yearJump');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
const ICON_DL = '<svg viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>';

function playBtn(key) {
  return `<button class="btn95" data-play="${esc(key)}" title="Play" aria-label="Play">${ICON_PLAY}</button>`;
}
function dlBtn(audio, title) {
  return `<a class="btn95" href="${esc(audio)}" download title="Download MP3" aria-label="Download ${esc(title)} mp3">${ICON_DL}</a>`;
}
function lyricsLink(key) { return `<button class="txtlink" data-lyrics="${esc(key)}">lyrics</button>`; }

// Click-to-play YouTube thumbnail (facade, no iframe loads until clicked).
function videoFacade(id, label) {
  return `<div class="vid" data-vid="${esc(id)}" role="button" tabindex="0" aria-label="Play video: ${esc(label)}">
      <img class="vid-thumb" src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy">
      <span class="vid-play" aria-hidden="true"></span>
      <span class="vid-cap">&#9654; ${esc(label)}</span>
    </div>`;
}
function videosRow(items) {
  const v = (items || []).filter(x => x && x.id);
  if (!v.length) return '';
  return `<div class="vids">${v.map(x => videoFacade(x.id, x.label)).join('')}</div>`;
}

function linksRow(links) {
  if (!links) return '';
  const out = [];
  if (links.bandcamp) out.push(`<a class="bandcamp" href="${esc(links.bandcamp)}" target="_blank" rel="noopener">bandcamp</a>`);
  if (links.spotify) out.push(`<a href="${esc(links.spotify)}" target="_blank" rel="noopener">spotify</a>`);
  if (links.apple) out.push(`<a href="${esc(links.apple)}" target="_blank" rel="noopener">apple</a>`);
  return `<div class="rel-links">${out.join('<span class="sep">&middot;</span>')}</div>`;
}

function artBlock(art, title) {
  if (art) return `<img class="rel-art" src="${esc(art)}" alt="${esc(title)} cover" loading="lazy">`;
  return `<div class="rel-art rel-art-ph">${esc(title)}</div>`;
}

function singleActions(t) {
  const a = [];
  if (t.audio) a.push(playBtn(t.key));
  if (t.lyrics) a.push(lyricsLink(t.key));
  if (t.audio) a.push(dlBtn(t.audio, t.title));
  return a.join(' ');
}

// A "LIVE" version block (live audio + live-performance video + its links).
function liveBlock(live) {
  if (!live) return '';
  const acts = [];
  if (live.audio) acts.push(playBtn(live.key));
  if (live.audio) acts.push(dlBtn(live.audio, live.title));
  return `
    <div class="rel-live">
      <div class="rel-live-row"><span class="live-tag">live</span>${acts.join(' ') || '<span class="small">live performance</span>'}</div>
      ${videosRow([{ id: live.video, label: 'watch the live performance' }])}
      ${live.links ? linksRow(live.links) : ''}
    </div>`;
}

function renderCapsule(r) {
  const isEP = r.type === 'ep';
  const badge = isEP ? '<span class="rel-badge">EP</span>'
    : (r.audio ? '' : '<span class="rel-badge" style="background:#4F6A89">stream</span>');

  let body;
  if (isEP) {
    const rows = r.tracks.map((t, i) => `
      <li class="ep-track" data-trackrow="${esc(t.key)}">
        <span class="ep-num">${i + 1}</span>
        ${playBtn(t.key)}
        <span class="ep-title">${esc(t.title)}</span>
        <span class="ep-spacer"></span>
        ${t.lyrics ? lyricsLink(t.key) : ''}
        ${t.audio ? dlBtn(t.audio, t.title) : ''}
      </li>`).join('');
    body = `
      <div class="rel-actions"><button class="txtlink" data-playalbum="${esc(r.key)}">&#9654; play all</button></div>
      <ul class="ep-tracks">${rows}</ul>
      ${videosRow(r.tracks.map(t => ({ id: t.video, label: t.title + ' (video)' })))}`;
  } else {
    body = `<div class="rel-actions">${singleActions(r) || '<span class="small">stream below</span>'}</div>`;
    if (r.bside) {
      body += `
        <div class="rel-bside">
          <span class="bside-tag">b-side</span>
          ${r.bside.audio ? playBtn(r.bside.key) : ''}
          <span class="bside-title">${esc(r.bside.title)}</span>
          ${r.bside.audio ? dlBtn(r.bside.audio, r.bside.title) : ''}
        </div>`;
    }
  }

  const typeLabel = isEP ? 'EP &middot; 5 songs' : 'single';
  return `
    <div class="rel" id="rel-${esc(r.key)}">
      <div class="rel-head">
        ${artBlock(r.art, r.title)}
        <div class="rel-main">
          <div class="rel-title">${esc(r.title)}${badge}</div>
          <div class="rel-meta">${esc(String(r.year))} &middot; ${typeLabel}</div>
          ${body}
          ${videosRow([{ id: r.video, label: 'watch the video' }])}
          ${linksRow(r.links)}
          ${liveBlock(r.live)}
          <div class="rel-extra">
            <div class="lyrics-box"></div>
          </div>
        </div>
      </div>
    </div>`;
}

function renderArchive() {
  let html = '', lastYear = null;
  releases.forEach(r => {
    if (r.year !== lastYear) { html += `<h3 id="year-${esc(String(r.year))}">${esc(String(r.year))}</h3>`; lastYear = r.year; }
    html += renderCapsule(r);
  });
  archiveEl.innerHTML = html;

  const years = [...new Set(releases.map(r => r.year))];
  yearJumpEl.innerHTML = 'jump to: ' +
    years.map(y => `<a href="#year-${y}">${y}</a>`).join(' <span style="color:#999">&middot;</span> ');
}
renderArchive();

// ============================================================
//  LYRICS (cache + inline display + synced bar line)
// ============================================================
const lyricsCache = {};   // key -> raw text
async function fetchLyrics(key) {
  if (lyricsCache[key] !== undefined) return lyricsCache[key];
  const t = tracks[key];
  if (!t || !t.lyrics) { lyricsCache[key] = null; return null; }
  try {
    const res = await fetch(t.lyrics);
    lyricsCache[key] = res.ok ? await res.text() : null;
  } catch (e) { lyricsCache[key] = null; }
  return lyricsCache[key];
}
// strip [mm:ss.xx] tags for plain-text reading
function lrcToPlain(text) {
  return text.split('\n').map(l => l.replace(/\[[^\]]*\]/g, '').trim()).filter(Boolean).join('\n');
}
function parseLRC(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const m = line.match(/\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/);
    if (m) {
      const time = +m[1] * 60 + +m[2] + parseInt(m[3].padEnd(3, '0')) / 1000;
      const t = m[4].trim();
      if (t) out.push({ time, text: t });
    }
  }
  return out.sort((a, b) => a.time - b.time);
}

// ============================================================
//  PLAYER
// ============================================================
const audio = document.getElementById('audioPlayer');
const playerEl = document.getElementById('player');
const playerTitle = document.getElementById('playerTitle');
const playerAlbum = document.getElementById('playerAlbum');
const playerLyric = document.getElementById('playerLyric');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const playBtnCtrl = document.getElementById('playBtn');

let currentKey = null;
let playlist = [];
let playlistIndex = 0;
let syncedLyrics = [];
let lastLyricIdx = -1;

function fmt(s) { return isNaN(s) ? '0:00' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }

function markNowPlaying(key) {
  document.querySelectorAll('.rel.now-playing, .ep-track.now-playing').forEach(el => el.classList.remove('now-playing'));
  const cap = document.getElementById('rel-' + key);
  if (cap) cap.classList.add('now-playing');
  const row = document.querySelector(`.ep-track[data-trackrow="${key}"]`);
  if (row) {
    row.classList.add('now-playing');
    row.closest('.rel')?.classList.add('now-playing');
  }
}

// ---- Meta Pixel event helper (no-ops safely if fbq is blocked/absent) ----
function metaTrack(event, params, custom = false) {
  if (typeof fbq !== 'function') return;
  fbq(custom ? 'trackCustom' : 'track', event, params);
}

async function loadTrack(key, autoplay = true) {
  const t = tracks[key];
  if (!t || !t.audio) return;
  currentKey = key;
  audio.src = t.audio;
  playerEl.classList.add('active');
  playerTitle.textContent = t.title;
  playerAlbum.textContent = t.album ? '(' + t.album + ')' : '';
  playerLyric.textContent = '';
  lastLyricIdx = -1;
  markNowPlaying(key);
  metaTrack('ViewContent', { content_name: t.title, content_type: 'song', content_category: t.album || '' });

  // synced lyrics for the bar (lrc only)
  syncedLyrics = [];
  if (t.lyricsType === 'lrc') {
    const raw = await fetchLyrics(key);
    if (raw) syncedLyrics = parseLRC(raw);
  }

  if (autoplay) audio.play().catch(() => {});
}

function setPlayLabel() { playBtnCtrl.textContent = audio.paused ? 'play' : 'pause'; }

function playInContext(key) {
  playlist = [...trackOrder];
  playlistIndex = Math.max(0, playlist.indexOf(key));
  loadTrack(key);
}
function playAlbum(albumKey) {
  const rel = releases.find(r => r.key === albumKey);
  if (!rel || rel.type !== 'ep') return;
  playlist = rel.tracks.filter(t => t.audio).map(t => t.key);
  playlistIndex = 0;
  if (playlist.length) loadTrack(playlist[0]);
}
function togglePlay() {
  if (!currentKey) { playInContext(trackOrder[0]); return; }
  if (audio.paused) audio.play(); else audio.pause();
}
function prevTrack() {
  if (!playlist.length) return;
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  playlistIndex = (playlistIndex - 1 + playlist.length) % playlist.length;
  loadTrack(playlist[playlistIndex]);
}
function nextTrack() {
  if (!playlist.length) return;
  playlistIndex = (playlistIndex + 1) % playlist.length;
  loadTrack(playlist[playlistIndex]);
}
function stopTrack() {
  audio.pause(); audio.currentTime = 0;
  playerEl.classList.remove('active');
  document.querySelectorAll('.rel.now-playing, .ep-track.now-playing').forEach(el => el.classList.remove('now-playing'));
  currentKey = null; syncedLyrics = [];
}

// ============================================================
//  INLINE LYRICS + VIDEO TOGGLES
// ============================================================
async function toggleLyrics(key, btn) {
  const card = btn.closest('.rel');
  const box = card.querySelector('.lyrics-box');
  if (box.classList.contains('open') && box.dataset.key === key) { box.classList.remove('open'); return; }
  const raw = await fetchLyrics(key);
  const t = tracks[key];
  let text = raw ? (t.lyricsType === 'lrc' ? lrcToPlain(raw) : raw.trim()) : 'lyrics not available (yet).';
  box.textContent = text;
  box.dataset.key = key;
  box.classList.add('open');
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
// Swap a thumbnail facade for the actual player, in place.
function playFacade(el) {
  if (el.classList.contains('playing')) return;
  const id = el.dataset.vid;
  el.innerHTML = `<div class="vid-frame"><iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
  el.classList.add('playing');
  el.removeAttribute('role');
  if (!audio.paused) audio.pause();  // don't fight the audio player
  metaTrack('ViewContent', { content_name: id, content_type: 'video' });
}

// ============================================================
//  EVENTS
// ============================================================
archiveEl.addEventListener('click', (e) => {
  const p = e.target.closest('[data-play]');
  if (p) { playInContext(p.dataset.play); return; }
  const pa = e.target.closest('[data-playalbum]');
  if (pa) { playAlbum(pa.dataset.playalbum); return; }
  const ly = e.target.closest('[data-lyrics]');
  if (ly) { toggleLyrics(ly.dataset.lyrics, ly); return; }
  const vid = e.target.closest('[data-vid]');
  if (vid) { playFacade(vid); return; }
});

// Keyboard activation for the thumbnail facades (role=button)
archiveEl.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const vid = e.target.closest('[data-vid]');
  if (vid) { e.preventDefault(); playFacade(vid); }
});

// Outbound streaming-platform clicks and mp3 downloads (delegated, covers dynamically rendered archive)
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  if (link.hasAttribute('download')) {
    metaTrack('Download', { content_name: link.getAttribute('href') }, true);
    return;
  }
  const href = link.href;
  if (href.includes('bandcamp.com')) metaTrack('StreamingLinkClick', { platform: 'bandcamp' }, true);
  else if (href.includes('open.spotify.com')) metaTrack('StreamingLinkClick', { platform: 'spotify' }, true);
  else if (href.includes('music.apple.com')) metaTrack('StreamingLinkClick', { platform: 'apple' }, true);
});

document.getElementById('emailForm')?.addEventListener('submit', () => {
  metaTrack('Lead', { content_name: 'email_signup' });
});

playBtnCtrl.addEventListener('click', (e) => { e.preventDefault(); togglePlay(); });
document.getElementById('prevBtn').addEventListener('click', (e) => { e.preventDefault(); prevTrack(); });
document.getElementById('nextBtn').addEventListener('click', (e) => { e.preventDefault(); nextTrack(); });
document.getElementById('stopBtn').addEventListener('click', (e) => { e.preventDefault(); stopTrack(); });

progressBar.addEventListener('click', (e) => {
  if (!audio.duration) return;
  const rect = progressBar.getBoundingClientRect();
  audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
});

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  progressFill.style.width = (audio.currentTime / audio.duration) * 100 + '%';
  currentTimeEl.textContent = fmt(audio.currentTime);
  totalTimeEl.textContent = fmt(audio.duration);
  if (syncedLyrics.length) {
    let idx = -1;
    for (let i = syncedLyrics.length - 1; i >= 0; i--) { if (audio.currentTime >= syncedLyrics[i].time) { idx = i; break; } }
    if (idx !== lastLyricIdx) { lastLyricIdx = idx; playerLyric.textContent = idx >= 0 ? syncedLyrics[idx].text : ''; }
  }
});
audio.addEventListener('play', setPlayLabel);
audio.addEventListener('pause', setPlayLabel);
audio.addEventListener('ended', nextTrack);

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  else if (e.code === 'ArrowLeft' && audio.duration) audio.currentTime = Math.max(0, audio.currentTime - 10);
  else if (e.code === 'ArrowRight' && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
});
