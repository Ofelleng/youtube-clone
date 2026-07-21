import React from 'react'

// Receives a 'video' prop containing all details
const VideoCard = ({ video }) => {
  const { thumbnail, title, channel, views, timestamp, avatar } = video

  return (
    <div className="video-card">
      <div className="thumbnail-wrapper">
        <img src={thumbnail} alt={title} className="thumbnail" />
        <span className="duration">12:34</span>
      </div>
      <div className="video-info">
        <img src={avatar} alt={channel} className="channel-avatar" />
        <div className="details">
          <h4 className="video-title">{title}</h4>
          <p className="channel-name">{channel}</p>
          <p className="video-stats">{views} • {timestamp}</p>
        </div>
      </div>
    </div>
  )
}

export default VideoCard