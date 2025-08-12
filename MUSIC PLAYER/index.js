const songs = [
  {
    name: "song1.mp3", title: "Song One", artist: "Artist A"
  },
  {
    name: "song2.mp3", title: "Song Two", artist: "Artist B"
  },
  {
    name: "song3.mp3", title: "Song Three", artist: "Artist C"
  }
];

let index = 0;
const audio = document.querySelector(".audio")
const title = document.querySelector(".title")
const artist = document.querySelector(".artist")
const playBtn = document.querySelector(".play")
const prevBtn = document.querySelector(".prev")
const nextBtn = document.querySelector(".next")
const progress = document.querySelector(".progress");
const currentTime = document.querySelector(".currentTime");
const duration = document.querySelector(".duration");
const volume = document.getElementById("volume");
const playlist = document.querySelector(".playlist");


function loadsong(song){
    title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = `music/${song.name}`;
}

loadsong(songs[index])

let isPlaying = false;
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸️";
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
}

function playPause(){
    isPlaying ? pauseSong() : playSong();
}

function keydown(e){
  if (e.key == "p"){
    playPause();
  }
}

playBtn.addEventListener("click", playPause )
playBtn.addEventListener("keydown", keydown)

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(songs[index]);
  playSong();
}
function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(songs[index]);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function updateTime(ct, dur) {
  currentTime.textContent = formatTime(ct);
  duration.textContent = formatTime(dur);
}

function formatTime(time) {
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

udio.addEventListener("timeupdate", () => {
  const { currentTime: ct, duration: dur } = audio;
  progress.value = (ct / dur) * 100;
  updateTime(ct, dur);
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

songs.forEach((song, i) => {
  const li = document.createElement("li");
  li.textContent = `${song.title} - ${song.artist}`;
  li.addEventListener("click", () => {
    index = i;
    loadSong(song);
    playSong();
  });
  playlist.appendChild(li);
});

audio.addEventListener("ended", nextSong);