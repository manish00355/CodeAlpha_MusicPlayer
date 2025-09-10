// Prefilled playable demo tracks mapped to Karan Aujla titles
const tracks = [
	{ id: 1, title: 'Chitta Kurta', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', cover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&q=80&auto=format&fit=crop' },
	{ id: 2, title: 'Don’t Look', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80&auto=format&fit=crop' },
	{ id: 3, title: 'Jee Ni Lagda', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', cover: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=300&q=80&auto=format&fit=crop' },
	{ id: 4, title: 'On Top', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', cover: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=300&q=80&auto=format&fit=crop' },
	{ id: 5, title: 'Mexico', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', cover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&q=80&auto=format&fit=crop' },
	{ id: 6, title: 'White Brown Black', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80&auto=format&fit=crop' },
	{ id: 7, title: 'Ykwim', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3', cover: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=300&q=80&auto=format&fit=crop' },
	{ id: 8, title: 'Take It Easy', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', cover: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=300&q=80&auto=format&fit=crop' },
	{ id: 9, title: 'Haan Haige Aa', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80&auto=format&fit=crop' },
	{ id: 10, title: 'Punjab Di Hur', artist: 'Karan Aujla', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', cover: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=300&q=80&auto=format&fit=crop' }
];

// Elements
const audio = document.getElementById('audio');
const playlistEl = document.getElementById('playlist');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const coverEl = document.getElementById('cover');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeInput = document.getElementById('volume');
const autoplayInput = document.getElementById('autoplay');
const fileInput = document.getElementById('fileInput');
const dropzone = document.getElementById('dropzone');
const toastEl = document.getElementById('toast');

// State
let currentIndex = 0;
let isUserSeeking = false;

function formatTime(seconds) {
	if (!isFinite(seconds)) return '0:00';
	const minutes = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${minutes}:${String(secs).padStart(2, '0')}`;
}

function renderPlaylist() {
	playlistEl.innerHTML = '';
	tracks.forEach((t, index) => {
		const li = document.createElement('li');
		li.dataset.index = String(index);
		li.innerHTML = `
			<div>
				<div>${t.title}</div>
				<div class="small">${t.artist}</div>
			</div>
			<div class="small">${index + 1}</div>
		`;
		li.addEventListener('click', () => {
			loadTrack(index);
			play();
		});
		playlistEl.appendChild(li);
	});
	updateActive();
}

function updateActive() {
	[...playlistEl.children].forEach((li, idx) => {
		li.classList.toggle('active', idx === currentIndex);
	});
}

function loadTrack(index) {
	currentIndex = (index + tracks.length) % tracks.length;
	const track = tracks[currentIndex];
	titleEl.textContent = track.title;
	artistEl.textContent = track.artist;
	coverEl.src = track.cover;
	audio.src = track.src || '';
	playPauseBtn.textContent = '▶️';
	updateActive();
}

function play() {
	const playPromise = audio.play();
	if (playPromise && typeof playPromise.then === 'function') {
		playPromise.then(() => {
			playPauseBtn.textContent = '⏸️';
		}).catch((err) => {
			console.error('Playback failed:', err);
			playPauseBtn.textContent = '▶️';
		});
	} else {
		playPauseBtn.textContent = '⏸️';
	}
}

function pause() {
	audio.pause();
	playPauseBtn.textContent = '▶️';
}

function togglePlay() {
	if (!audio.src) { showToast('No audio to play'); return; }
	if (audio.paused) play(); else pause();
}

function safePlayable(index, step) {
	const total = tracks.length;
	for (let i = 0; i < total; i++) {
		const candidate = (index + i * step + total) % total;
		if (tracks[candidate] && tracks[candidate].src) return candidate;
	}
	return index;
}
function next() {
	const idx = safePlayable(currentIndex + 1, 1);
	loadTrack(idx);
	if (tracks[idx].src) play(); else showToast('Add audio file to play');
}
function prev() {
	const idx = safePlayable(currentIndex - 1, -1);
	loadTrack(idx);
	if (tracks[idx].src) play(); else showToast('Add audio file to play');
}

// Progress handling
audio.addEventListener('timeupdate', () => {
	if (isUserSeeking) return;
	const percent = (audio.currentTime / (audio.duration || 1)) * 100;
	progressFill.style.width = `${percent}%`;
	currentTimeEl.textContent = formatTime(audio.currentTime);
});
audio.addEventListener('loadedmetadata', () => {
	durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('error', () => {
	console.error('Audio error:', audio.error);
	const tr = tracks[currentIndex];
	if (!tr || !tr.src) { return; }
	setTimeout(() => {
		const previousIndexTried = currentIndex;
		next();
		if (tracks.length <= 1 && currentIndex === previousIndexTried) {
			pause();
		}
	}, 0);
});

// Seek via clicks / keyboard
function seekTo(clientX) {
	const rect = progressBar.getBoundingClientRect();
	const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
	audio.currentTime = ratio * (audio.duration || 0);
}
progressBar.addEventListener('click', (e) => {
	seekTo(e.clientX);
});
progressBar.addEventListener('mousedown', () => { isUserSeeking = true; });
window.addEventListener('mouseup', () => { isUserSeeking = false; });
progressBar.addEventListener('mousemove', (e) => {
	if (!isUserSeeking) return;
	seekTo(e.clientX);
});
progressBar.addEventListener('keydown', (e) => {
	if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
		e.preventDefault();
		const delta = e.key === 'ArrowRight' ? 5 : -5;
		audio.currentTime = Math.min(Math.max(audio.currentTime + delta, 0), audio.duration || 0);
	}
});

// Volume control + persistence
const savedVolume = localStorage.getItem('player.volume');
volumeInput.value = savedVolume !== null ? savedVolume : 0.8;
audio.volume = Number(volumeInput.value);
volumeInput.addEventListener('input', () => {
	audio.volume = Number(volumeInput.value);
	localStorage.setItem('player.volume', String(volumeInput.value));
});

// Autoplay toggle + persistence
const savedAutoplay = localStorage.getItem('player.autoplay');
autoplayInput.checked = savedAutoplay === 'true';
autoplayInput.addEventListener('change', () => {
	localStorage.setItem('player.autoplay', String(autoplayInput.checked));
});

// Playback controls
autoplayInput && playPauseBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

// Auto advance
audio.addEventListener('ended', () => {
	if (autoplayInput.checked) {
		next();
	}
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
	if (e.target instanceof HTMLInputElement) return;
	if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
	if (e.code === 'ArrowRight' && e.shiftKey) next();
	if (e.code === 'ArrowLeft' && e.shiftKey) prev();
});

// Init
renderPlaylist();
loadTrack(0);

// Local file handling
function filesToTracks(fileList) {
	const files = Array.from(fileList).filter(f => f.type.startsWith('audio/'));
	const newTracks = files.map((f, i) => ({
		id: Date.now() + i,
		title: f.name.replace(/\.[^/.]+$/, ''),
		artist: 'Local file',
		src: URL.createObjectURL(f),
		cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80&auto=format&fit=crop'
	}));
	return newTracks;
}

function showToast(msg) {
	if (!toastEl) return;
	toastEl.textContent = msg;
	toastEl.classList.add('show');
	clearTimeout(showToast._t);
	showToast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

fileInput && fileInput.addEventListener('change', (e) => {
	const input = e.target;
	if (!input.files || input.files.length === 0) return;
	const newTracks = filesToTracks(input.files);
	tracks = [...newTracks, ...tracks];
	renderPlaylist();
	loadTrack(0);
	showToast(`Added ${newTracks.length} song(s)`);
	input.value = '';
});

function handleDropFiles(files) {
	const newTracks = filesToTracks(files);
	if (newTracks.length === 0) { showToast('No audio files detected'); return; }
	tracks = [...newTracks, ...tracks];
	renderPlaylist();
	loadTrack(0);
	showToast(`Added ${newTracks.length} song(s)`);
}

if (dropzone) {
	['dragenter','dragover'].forEach(evt => dropzone.addEventListener(evt, (e) => {
		e.preventDefault(); e.stopPropagation();
		dropzone.classList.add('dragover');
	}));
	['dragleave','drop'].forEach(evt => dropzone.addEventListener(evt, (e) => {
		e.preventDefault(); e.stopPropagation();
		dropzone.classList.remove('dragover');
	}));
	dropzone.addEventListener('drop', (e) => {
		const dt = e.dataTransfer;
		if (!dt) return;
		handleDropFiles(dt.files);
	});
}


