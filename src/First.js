import React from "react";
import "./Songs.css";

function Songs() {
  const songsData = [
    { id: 1, title: "Song 1", img: "/images/song1.jpg", file: "/songs/song1.mp3" },
    { id: 2, title: "Song 2", img: "/images/song2.jpg", file: "/songs/song2.mp3" },
    { id: 3, title: "Song 3", img: "/images/song3.jpg", file: "/songs/song3.mp3" },
    { id: 4, title: "Song 4", img: "/images/song4.jpg", file: "/songs/song4.mp3" },
    { id: 5, title: "Song 5", img: "/images/song5.jpg", file: "/songs/song5.mp3" },
    { id: 6, title: "Song 6", img: "/images/song6.jpg", file: "/songs/song6.mp3" },
    { id: 7, title: "Song 7", img: "/images/song7.jpg", file: "/songs/song7.mp3" },
    { id: 8, title: "Song 8", img: "/images/song8.jpg", file: "/songs/song8.mp3" },
  ];

  return (
    <div className="page">
      <header className="header">
        <div className="logo">
          <span className="logo-text">Spiritual Songs</span>
        </div>
        <button className="theme-btn">☀</button>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search for spiritual songs, artists..."
          className="search-input"
        />
       <div className="filters">
          <button className="filter-btn">All Songs</button>
          <button className="filter-btn">Orthodox Spiritual Songs</button>
          <button className="filter-btn">Protestant Spiritual Songs</button>
          <button className="filter-btn"> Musilims Menzuma</button>
        </div>
      </div>
      <main className="main">
        <Section title="Musilims Menzuma" />
        <Section title="Orthodox Songs" />
        <Section title="Protestant Songs" />
      </main>

      <footer className="footer">
        <h2>Dawit Tamirat</h2>
        <p className="footer-text">
          Your ultimate destination for spiritual songs and worship.
        </p>
        <button className="telegram-btn">📩 Join My Telegram</button>
        <p className="footer-bottom">
          D@ve_MT © 2025. All rights reserved. • contact:+251 939754592
        </p>
      </footer>
    </div>
  );
}

function Section({ title, songs }) {
  return (
    <div className="section">
      <div className="section-header">
        <h3>{title}</h3>
        <a href="#" className="view-more">
          View More
        </a>
      </div>
      <div className="grid">
        {songs.map((song) => (
          <div
            key={song.id}
            className="poster"
            style={{ backgroundImage: `url(${song.img})` }}
          >
            <div className="poster-overlay">
              <div className="poster-title">{song.title}</div>
              <a href={song.file} download className="download-btn">
                ⬇ Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Songs;