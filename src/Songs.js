"use client"

import { useState, useRef } from "react"
import "./Songs.css"

function Songs() {
  // Audio player ref
  const audioRef = useRef(null)

  // State for player
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [downloadingIds, setDownloadingIds] = useState(new Set())
  const [likedSongs, setLikedSongs] = useState(new Set())
  const [audioError, setAudioError] = useState(false)
  const [comments, setComments] = useState({})
  const [showComments, setShowComments] = useState({})

  const songsData = {
    menzuma: [
      {
        id: "menzuma-1",
        title: "Allahu Akbar",
        artist: "Islamic Choir",
        img: "/audio/covers/musilim1.jpeg",
        audio: "/audio/Menzuma/musilim1.mp3",
        duration: "5:11",
        category: "menzuma",
      },
      {
        id: "menzuma-2",
        title: "Subhan Allah",
        artist: "Islamic Artist",
        img: "/audio/covers/musilim2.jpeg",
        audio: "/audio/Menzuma/musilim2.mp3",
        duration: "4:12",
        category: "menzuma",
      },
      {
        id: "menzuma-3",
        title: "La Ilaha Illa Allah",
        artist: "Islamic Ensemble",
        img: "/audio/covers/musilim3.jpeg",
        audio: "/audio/Menzuma/musilim3.mp3",
        duration: "5:23",
        category: "menzuma",
      },
      {
        id: "menzuma-4",
        title: "Bismillah",
        artist: "Islamic Vocalist",
        img: "/audio/covers/musilim4.jpeg",
        audio: "/audio/Menzuma/musilim4.mp3",
        duration: "3:18",
        category: "menzuma",
      },
      {
        id: "menzuma-5",
        title: "Alhamdulillah",
        artist: "Islamic Group",
        img: "/audio/covers/musilim5.jpeg",
        audio: "/audio/Menzuma/musilim5.mp3",
        duration: "4:56",
        category: "menzuma",
      },
      {
        id: "menzuma-6",
        title: "Astaghfirullah",
        artist: "Islamic Singer",
        img: "/audio/covers/musilim6.jpeg",
        audio: "/audio/Menzuma/musilim6.mp3",
        duration: "3:34",
        category: "menzuma",
      },
      {
        id: "menzuma-7",
        title: "Mashallah",
        artist: "Islamic Chorus",
        img: "/audio/covers/musilim7.jpeg",
        audio: "/audio/Menzuma/musilim7.mp3",
        duration: "4:07",
        category: "menzuma",
      },
      {
        id: "menzuma-8",
        title: "Inshallah",
        artist: "Islamic Band",
        img: "/audio/covers/musilim8.jpeg",
        audio: "/audio/Menzuma/musilim8.mp3",
        duration: "5:12",
        category: "menzuma",
      },
    ],
    orthodox: [
      {
        id: "orthodox-1",
        title: "Holy Holy Holy",
        artist: "Orthodox Choir",
        img: "/audio/covers/ortho1.jpeg",
        audio: "/audio/Orthodx/ortho1.mp3",
        duration: "4:23",
        category: "orthodox",
      },
      {
        id: "orthodox-2",
        title: "Kyrie Eleison",
        artist: "Orthodox Singers",
        img: "/audio/covers/ortho2.jpeg",
        audio: "/audio/Orthodx/ortho2.mp3",
        duration: "3:45",
        category: "orthodox",
      },
      {
        id: "orthodox-3",
        title: "Gloria in Excelsis",
        artist: "Orthodox Ensemble",
        img: "/audio/covers/ortho3.jpeg",
        audio: "/audio/Orthodx/ortho3.mp3",
        duration: "5:12",
        category: "orthodox",
      },
      {
        id: "orthodox-4",
        title: "Alleluia",
        artist: "Orthodox Chorus",
        img: "/audio/covers/ortho4.jpeg",
        audio: "/audio/Orthodx/ortho4.mp3",
        duration: "3:56",
        category: "orthodox",
      },
      {
        id: "orthodox-5",
        title: "Sanctus",
        artist: "Orthodox Voices",
        img: "/audio/covers/ortho5.jpeg",
        audio: "/audio/Orthodx/ortho5.mp3",
        duration: "4:34",
        category: "orthodox",
      },
      {
        id: "orthodox-6",
        title: "Agnus Dei",
        artist: "Orthodox Group",
        img: "/audio/covers/ortho6.jpeg",
        audio: "/audio/Orthodx/ortho6.mp3",
        duration: "4:18",
        category: "orthodox",
      },
      {
        id: "orthodox-7",
        title: "Agnus Dei",
        artist: "Orthodox Group",
        img: "/audio/covers/ortho7.jpeg",
        audio: "/audio/Orthodx/ortho6.mp3",
        duration: "4:07",
        category: "orthodox",
      },
    
    ],
    protestant: [
      {
        id: "protestant-1",
        title: "Amazing Grace",
        artist: "Protestant Choir",
        img: "/audio/covers/pro1.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs1.mp3",
        duration: "4:12",
        category: "protestant",
      },
      {
        id: "protestant-2",
        title: "How Great Thou Art",
        artist: "Protestant Band",
        img: "/audio/covers/pro2.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs2.mp3",
        duration: "3:45",
        category: "protestant",
      },
      {
        id: "protestant-3",
        title: "Blessed Assurance",
        artist: "Protestant Singers",
        img: "/audio/covers/pro3.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs3.mp3",
        duration: "3:23",
        category: "protestant",
      },
      {
        id: "protestant-4",
        title: "Great Is Thy Faithfulness",
        artist: "Protestant Ensemble",
        img: "/audio/covers/pro4.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs4.mp3",
        duration: "4:56",
        category: "protestant",
      },
      {
        id: "protestant-5",
        title: "It Is Well",
        artist: "Protestant Worship",
        img: "/audio/covers/pro5.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs5.mp3",
        duration: "4:34",
        category: "protestant",
      },
      {
        id: "protestant-6",
        title: "What A Friend We Have",
        artist: "Protestant Voices",
        img: "/audio/covers/pro6.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs6.mp3",
        duration: "3:18",
        category: "protestant",
      },
      {
        id: "protestant-7",
        title: "Glory to God",
        artist: "Protestant Voices",
        img: "/audio/covers/pro7.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs7.mp3",
        duration: "3:01",
        category: "protestant",
      },
      {
        id: "protestant-8",
        title: "Trust and Obey",
        artist: "Protestant Voices",
        img: "/audio/covers/pro8.jpeg",
        audio: "/audio/Protestant/@Protestant_Songs8.mp3",
        duration: "3:45",
        category: "protestant",
      },
    ],
  }
  const allSongs = [...songsData.menzuma, ...songsData.orthodox, ...songsData.protestant]

  const filteredSongs = allSongs.filter((song) => {
    const matchesFilter = activeFilter === "all" || song.category === activeFilter
    const matchesSearch =
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleLike = (song, event) => {
    event.stopPropagation()
    setLikedSongs((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(song.id)) {
        newSet.delete(song.id)
      } else {
        newSet.add(song.id)
      }
      return newSet
    })
  }

  const handleShare = async (song, event) => {
    event.stopPropagation()

    const shareData = {
      title: `${song.title} - ${song.artist}`,
      text: `Listen to this amazing spiritual song: ${song.title} by ${song.artist}`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`)
        alert("Song details copied to clipboard!")
      }
    } catch (error) {
      console.error("Error sharing:", error)
    }
  }

  const handleDownload = async (song, event) => {
    event.stopPropagation()

    if (downloadingIds.has(song.id)) return

    setDownloadingIds((prev) => new Set([...prev, song.id]))

    try {
      const response = await fetch(song.audio)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.style.display = "none"
      a.href = url
      a.download = `${song.title} - ${song.artist}.mp3`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Download failed:", error)
      alert("Download failed. Please check if the audio file exists.")
    }

    setTimeout(() => {
      setDownloadingIds((prev) => {
        const newSet = new Set(prev)
        newSet.delete(song.id)
        return newSet
      })
    }, 2000)
  }

  const togglePlay = (song = null) => {
    if (song && (!currentSong || song.id !== currentSong.id)) {
      setCurrentSong(song)
      setIsPlaying(true)
      setAudioError(false)

      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(() => {
            setAudioError(true)
            setIsPlaying(false)
          })
        }
      }, 0)
    } else {
      if (isPlaying && audioRef.current) {
        audioRef.current.pause()
      } else if (audioRef.current) {
        audioRef.current.play().catch(() => {
          setAudioError(true)
          setIsPlaying(false)
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleAddComment = (songId, commentText, userName) => {
    if (!commentText.trim() || !userName.trim()) return

    const newComment = {
      id: Date.now(),
      text: commentText.trim(),
      userName: userName.trim(),
      timestamp: new Date().toLocaleString(),
    }

    setComments((prev) => ({
      ...prev,
      [songId]: [...(prev[songId] || []), newComment],
    }))
  }

  const handleDeleteComment = (songId, commentId) => {
    setComments((prev) => ({
      ...prev,
      [songId]: prev[songId]?.filter((comment) => comment.id !== commentId) || [],
    }))
  }

  const toggleComments = (songId, event) => {
    event.stopPropagation()
    setShowComments((prev) => ({
      ...prev,
      [songId]: !prev[songId],
    }))
  }

  return (
    <div className="page">
      <audio
        ref={audioRef}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setAudioError(true)
          setIsPlaying(false)
        }}
        src={currentSong?.audio}
      />

      {audioError && (
        <div className="demo-notice">
          <p>⚠️ Audio file not found. Please check if the MP3 files exist in your public/audio/ folders.</p>
        </div>
      )}

      {currentSong && (
        <div className="player-bar">
          <div className="player-info">
            <img src={currentSong.img || "/placeholder.svg"} alt={currentSong.title} className="player-thumbnail" />
            <div>
              <div className="player-title">{currentSong.title}</div>
              <div className="player-artist">{currentSong.artist}</div>
            </div>
          </div>
          <div className="player-controls">
            <button className="player-btn" onClick={() => togglePlay()}>
              {isPlaying ? "❚❚" : "▶"}
            </button>
            <div className="player-duration">{currentSong.duration}</div>
          </div>
        </div>
      )}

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
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="filters">
          <button
            className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            All Songs
          </button>
          <button
            className={`filter-btn ${activeFilter === "orthodox" ? "active" : ""}`}
            onClick={() => setActiveFilter("orthodox")}
          >
            Orthodox
          </button>
          <button
            className={`filter-btn ${activeFilter === "protestant" ? "active" : ""}`}
            onClick={() => setActiveFilter("protestant")}
          >
            Protestant
          </button>
          <button
            className={`filter-btn ${activeFilter === "menzuma" ? "active" : ""}`}
            onClick={() => setActiveFilter("menzuma")}
          >
            Menzuma
          </button>
        </div>
      </div>

      <main className="main">
        {searchTerm || activeFilter !== "all" ? (
          <Section
            title={`Search Results (${filteredSongs.length})`}
            songs={filteredSongs}
            onPlay={togglePlay}
            onDownload={handleDownload}
            onLike={handleLike}
            onShare={handleShare}
            onToggleComments={toggleComments}
            onAddComment={handleAddComment}
            onDeleteComment={handleDeleteComment}
            downloadingIds={downloadingIds}
            likedSongs={likedSongs}
            comments={comments}
            showComments={showComments}
          />
        ) : (
          <>
            <Section
              title="Musilims Menzuma"
              songs={songsData.menzuma}
              onPlay={togglePlay}
              onDownload={handleDownload}
              onLike={handleLike}
              onShare={handleShare}
              onToggleComments={toggleComments}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
              downloadingIds={downloadingIds}
              likedSongs={likedSongs}
              comments={comments}
              showComments={showComments}
            />
            <Section
              title="Orthodox Songs"
              songs={songsData.orthodox}
              onPlay={togglePlay}
              onDownload={handleDownload}
              onLike={handleLike}
              onShare={handleShare}
              onToggleComments={toggleComments}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
              downloadingIds={downloadingIds}
              likedSongs={likedSongs}
              comments={comments}
              showComments={showComments}
            />
            <Section
              title="Protestant Songs"
              songs={songsData.protestant}
              onPlay={togglePlay}
              onDownload={handleDownload}
              onLike={handleLike}
              onShare={handleShare}
              onToggleComments={toggleComments}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
              downloadingIds={downloadingIds}
              likedSongs={likedSongs}
              comments={comments}
              showComments={showComments}
            />
          </>
        )}
      </main>

      <footer className="footer">
        <h2>Dawit Tamirat</h2>
        <p className="footer-text">Your ultimate destination for spiritual songs and worship.</p>
         <div className="telegram-section">
          <div className="telegram-content">
            <div className="telegram-icon">📱</div>
            <h3>Join Our Spiritual Community</h3>
            <a
              href="https://t.me/+Pj_9boIdNfw5Y2Fk"
              target="_blank"
              rel="noopener noreferrer"
              className="telegram-join-btn"
            >
              <span className="telegram-logo">📲</span>
              Join My Telegram Channel
            </a>
          </div>
          </div>


        <p className="footer-bottom">D@ve_MT © 2025. All rights reserved. • contact:+251 939754592</p>
      </footer>
    </div>
  )
}

function Section({
  title,
  songs,
  onPlay,
  onDownload,
  onLike,
  onShare,
  onToggleComments,
  onAddComment,
  onDeleteComment,
  downloadingIds,
  likedSongs,
  comments,
  showComments,
}) {
  return (
    <div className="section">
      <div className="section-header">
        <h3>{title}</h3>
        {songs.length > 4 && (
          <a href="#" className="gradient-view-more">
            View More
          </a>
        )}
      </div>
      <div className="grid">
        {songs.length > 0 ? (
          songs.map((song) => (
            <div key={song.id} className="song-container">
              <div className="poster" style={{ backgroundImage: `url(${song.img})` }} onClick={() => onPlay(song)}>
                <div className="poster-overlay">
                  <div className="poster-title">{song.title}</div>
                  <div className="poster-artist">{song.artist}</div>
                  <div className="poster-duration">{song.duration}</div>
                  <button
                    className="play-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      onPlay(song)
                    }}
                  >
                    ▶
                  </button>
                  <div className="action-buttons">
                    <button
                      className={`like-btn ${likedSongs.has(song.id) ? "liked" : ""}`}
                      onClick={(e) => onLike(song, e)}
                      title={likedSongs.has(song.id) ? "Unlike" : "Like"}
                    >
                      {likedSongs.has(song.id) ? "❤️" : "🤍"}
                    </button>
                    <button className="share-btn" onClick={(e) => onShare(song, e)} title="Share">
                      📤
                    </button>
                    <button
                      className="download-btn"
                      onClick={(e) => onDownload(song, e)}
                      disabled={downloadingIds.has(song.id)}
                      title="Download"
                    >
                      {downloadingIds.has(song.id) ? "⏳" : "⬇"}
                    </button>
                    <button className="comment-btn" onClick={(e) => onToggleComments(song.id, e)} title="Comments">
                      💬 {comments[song.id]?.length || 0}
                    </button>
                  </div>
                </div>
              </div>

              {showComments[song.id] && (
                <CommentSection
                  songId={song.id}
                  songTitle={song.title}
                  comments={comments[song.id] || []}
                  onAddComment={onAddComment}
                  onDeleteComment={onDeleteComment}
                />
              )}
            </div>
          ))
        ) : (
          <div className="no-results">No songs found</div>
        )}
      </div>
    
    </div>
  )
}

function CommentSection({ songId, songTitle, comments, onAddComment, onDeleteComment }) {
  const [newComment, setNewComment] = useState("")
  const [userName, setUserName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onAddComment(songId, newComment, userName)
    setNewComment("")
  }

  return (
    <div className="comment-section">
      <div className="comment-header">
        <h4>Comments for "{songTitle}"</h4>
        <span className="comment-count">{comments.length} comments</span>
      </div>

      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="comment-inputs">
          <input
            type="text"
            placeholder="Your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="comment-name-input"
            required
          />
          <textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="comment-textarea"
            rows="3"
            required
          />
        </div>
        <button type="submit" className="comment-submit-btn">
          Post Comment
        </button>
      </form>

      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header-item">
                <span className="comment-author">{comment.userName}</span>
                <span className="comment-time">{comment.timestamp}</span>
                <button
                  className="comment-delete-btn"
                  onClick={() => onDeleteComment(songId, comment.id)}
                  title="Delete comment"
                >
                  ✕
                </button>
              </div>
              <p className="comment-text">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Songs
