import React from 'react'
import { Play, MapPin, Clock } from 'lucide-react'
import type { ProjectVideo } from '../../types'
import { AppImage } from '../common/AppImage'

interface VideoCardProps {
  video: ProjectVideo
  onSelect: (video: ProjectVideo) => void
  isActive?: boolean
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onSelect, isActive = false }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      className={`w-full text-left rounded-2xl bg-white border overflow-hidden transition-colors ${
        isActive ? 'border-[#C6A15B] ring-1 ring-[#C6A15B]' : 'border-[#D9DAD5] hover:border-[#C6A15B]'
      }`}
    >
      <div className="relative aspect-video w-full bg-[#172431] overflow-hidden">
        <AppImage src={video.thumbnail} alt={video.title} className="w-full h-full" />
        <div className="absolute inset-0 bg-[#101B25]/35 flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-[#C6A15B] text-[#101B25] flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </div>
        <span className="absolute bottom-2.5 right-2.5 rounded-md bg-[#101B25]/85 text-white text-[10px] font-semibold px-2 py-0.5 inline-flex items-center gap-1">
          <Clock className="w-3 h-3 text-[#C6A15B]" />
          {video.duration}
        </span>
      </div>
      <div className="p-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C6A15B]">
          {video.category}
        </span>
        <h3 className="font-serif-heading text-base font-semibold text-[#172431] mt-0.5">
          {video.title}
        </h3>
        <p className="text-xs text-[#6F7880] mt-1 leading-relaxed">{video.description}</p>
        <p className="text-[11px] text-[#6F7880] flex items-center gap-1 mt-2">
          <MapPin className="w-3 h-3 text-[#C6A15B]" />
          {video.location}
        </p>
      </div>
    </button>
  )
}
