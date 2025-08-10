const searchBtn = document.getElementById('searchBtn');
const queryInput = document.getElementById('query');
const results = document.getElementById('results');

searchBtn.addEventListener('click', doSearch);
queryInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });

async function doSearch() {
  const q = queryInput.value.trim();
  if (!q) return;
  results.innerHTML = '<p>Searching…</p>';
  try {
    // Deezer's public search endpoint (note: CORS may block direct calls)
    const url = `https://api.deezer.com/search?q=${encodeURIComponent(q)}&limit=15&output=jsonp`;
    // Using JSONP via the "output=jsonp" query. Browsers can't fetch JSONP with fetch; we will fallback:
    // Simple approach: use the "deezer proxy" via allorigins (if allowed) or instruct user to run a local proxy.
    // Here we'll attempt to use a CORS proxy first:
    const proxy = 'https://api.allorigins.win/raw?url='; // public proxy — may be rate-limited or unavailable
    const resp = await fetch(proxy + encodeURIComponent(url));
    if (!resp.ok) throw new Error('Network response was not ok');
    const data = await resp.json();
    const list = data.data || [];
    renderResults(list);
  } catch (err) {
    console.error(err);
    results.innerHTML = `<p>Error fetching results. This may be due to CORS restrictions. See README for proxy/SDK options.</p>`;
  }
}

function renderResults(list) {
  if (!list.length) {
    results.innerHTML = '<p>No results</p>';
    return;
  }
  results.innerHTML = '';
  list.forEach(track => {
    const el = document.createElement('div');
    el.className = 'track';
    el.innerHTML = `
      <img src="${track.album.cover_small}" alt="${escapeHtml(track.album.title)} cover" />
      <div class="meta">
        <div><strong>${escapeHtml(track.title)}</strong> — ${escapeHtml(track.artist.name)}</div>
        <div><em>${escapeHtml(track.album.title)}</em></div>
      </div>
      <div class="controls">
        <button data-preview="${track.preview}">Play</button>
      </div>
    `;
    const btn = el.querySelector('button');
    btn.addEventListener('click', () => togglePlay(btn));
    results.appendChild(el);
  });
}

let currentAudio = null;
function togglePlay(btn) {
  const url = btn.dataset.preview;
  if (!url) return;
  if (currentAudio && !currentAudio.paused) {
    currentAudio.pause();
    currentAudio = null;
    btn.textContent = 'Play';
    return;
  }
  if (currentAudio) {
    currentAudio.pause();
  }
  currentAudio = new Audio(url);
  currentAudio.play();
  btn.textContent = 'Pause';
  currentAudio.addEventListener('ended', () => {
    btn.textContent = 'Play';
    currentAudio = null;
  });
}

function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
