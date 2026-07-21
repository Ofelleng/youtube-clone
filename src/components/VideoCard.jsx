import React from 'react';
import './VideoCard.css';

const VideoCard = ({ video, onVideoClick }) => {
  const { title, channel, views, uploaded, duration, thumbnail, channelColor } = video;
  const initial = channel.charAt(0).toUpperCase();

  return (
    <div className="video-card" onClick={() => onVideoClick(video)}>
      <div className="thumbnail">
        <img src={thumbnail} alt={title} loading="lazy" />
        <span className="duration">{duration}</span>
      </div>
      <div className="video-details">
        <div className="channel-avatar" style={{ background: channelColor || '#cbd5e1' }}>
          {initial}
        </div>
        <div className="video-meta">
          <div className="video-title">{title}</div>
          <div className="channel-name">{channel}</div>
          <div className="video-stats">{views} views · {uploaded}</div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
