import React from 'react'
import VideoCard from './VideoCard'

const VideoGrid = () => {
  const videos = [
    {
      thumbnail: "https://picsum.photos/id/1/300/200",
      title: "React Tutorial for Beginners",
      channel: "CodeMaster",
      views: "1.2M views",
      timestamp: "3 days ago",
      avatar: "https://randomuser.me/api/portraits/men/11.jpg"
    },
    {
      thumbnail: "https://picsum.photos/id/2/300/200",
      title: "Top 10 JavaScript Tricks",
      channel: "JS Genius",
      views: "450K views",
      timestamp: "1 week ago",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg"
    },
    {
      thumbnail: "https://picsum.photos/id/3/300/200",
      title: "Building a YouTube Clone",
      channel: "Dev Journey",
      views: "2.1M views",
      timestamp: "2 months ago",
      avatar: "https://randomuser.me/api/portraits/men/33.jpg"
    },
    {
      thumbnail: "https://picsum.photos/id/4/300/200",
      title: "CSS Grid Crash Course",
      channel: "DesignHub",
      views: "890K views",
      timestamp: "5 days ago",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      thumbnail: "https://picsum.photos/id/5/300/200",
      title: "React vs Vue in 2025",
      channel: "Tech Debate",
      views: "3.4M views",
      timestamp: "2 weeks ago",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg"
    },
    {
      thumbnail: "https://picsum.photos/id/6/300/200",
      title: "How to Start Freelancing",
      channel: "Freelance Life",
      views: "780K views",
      timestamp: "1 month ago",
      avatar: "https://randomuser.me/api/portraits/women/66.jpg"
    }
  ]

  return (
    <div className="video-grid">
      {videos.map((video, index) => (
        <VideoCard key={index} video={video} />
      ))}
    </div>
  )
}

export default VideoGrid