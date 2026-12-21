const MUSIC_TRACKS = [
  { id: 'm1', title: 'सकाळची शांत हवा', artist: 'Titvi Studio', duration: '02:45' },
  { id: 'm2', title: 'अभ्यास फोकस बीट', artist: 'Local Pack', duration: '03:20' },
  { id: 'm3', title: 'मराठी लोकसंगीत रिमिक्स', artist: 'Community', duration: '04:05' }
];

let currentTrackId = MUSIC_TRACKS[0].id;
let isMusicPlaying = false;

window.selectMusicTrack = function selectMusicTrack(id) {
  currentTrackId = id;
  isMusicPlaying = true;
  window.renderMusicModule();
};

window.toggleMusicPlay = function toggleMusicPlay() {
  isMusicPlaying = !isMusicPlaying;
  window.renderMusicModule();
};

window.renderMusicModule = function renderMusicModule() {
  const container = document.getElementById('mainView');
  if (!container) return;

  const active = MUSIC_TRACKS.find((t) => t.id === currentTrackId) || MUSIC_TRACKS[0];

  const rows = MUSIC_TRACKS.map((t) => {
    const selected = t.id === active.id;
    return `
      <div class="shell-card" onclick="window.selectMusicTrack('${t.id}')" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;cursor:pointer;border-color:${selected ? 'rgba(34,211,238,0.65)' : 'rgba(255,255,255,0.12)'};">
        <div>
          <div style="font-weight:700;font-size:14px;">${selected && isMusicPlaying ? '▶ ' : ''}${t.title}</div>
          <div style="font-size:11.5px;color:#94a3b8;">${t.artist}</div>
        </div>
        <span style="font-size:11.5px;color:#22d3ee;">${t.duration}</span>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 style="font-size:19px;margin-bottom:10px;">Music (म्युझिक)</h2>
    <div class="shell-card" style="margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <div>
        <div style="font-size:11px;color:#c084fc;font-weight:700;">सध्या निवडलेले</div>
        <div style="font-weight:700;font-size:15px;">${active.title}</div>
        <div style="font-size:12px;color:#94a3b8;">${active.artist} • ${active.duration}</div>
      </div>
      <button onclick="window.toggleMusicPlay()" style="padding:9px 14px;border-radius:999px;border:none;background:linear-gradient(135deg,#22d3ee,#c084fc);color:#070b14;font-weight:700;cursor:pointer;">
        ${isMusicPlaying ? '⏸ थांबवा' : '▶ सुरू'}
      </button>
    </div>
    ${rows}
  `;
};
