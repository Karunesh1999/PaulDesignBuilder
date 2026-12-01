import React, { useState } from 'react'
import { Film } from 'lucide-react'
import { PageLayout } from '../components/common/PageLayout'
import { VideoCard } from '../components/portfolio/VideoCard'
import { AppImage } from '../components/common/AppImage'
import { PrimaryButton } from '../components/common/PrimaryButton'
import { PROJECT_VIDEOS } from '../data/projects'
import type { ProjectVideo } from '../types'

export const ProjectVideosPage: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<ProjectVideo>(PROJECT_VIDEOS[0])

  return (
    <PageLayout
      title="Project Videos"
      subtitle="Walkthroughs & Showcases"
      showBack
      fallbackPath="/portfolio"
    >
      <div className="space-y-6">
        {/* Responsive Video Player Area */}
        <section className="rounded-2xl bg-[#172431] text-white overflow-hidden border border-[#243646]">
          <div className="relative aspect-video bg-[#101B25] flex items-center justify-center">
            {selectedVideo.embedUrl ? (
              <iframe
                src={selectedVideo.embedUrl}
                title={selectedVideo.title}
                className="w-full h-full border-0"
                allowFullScreen
              />
            ) : (
              <>
                <AppImage
                  src={selectedVideo.thumbnail}
                  alt={selectedVideo.title}
                  eager
                  className="w-full h-full opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#101B25]/45">
                  <div className="w-12 h-12 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B] flex items-center justify-center mb-2">
                    <Film className="w-6 h-6 text-[#D8BB83]" />
                  </div>
                  <p className="text-xs font-semibold text-white">
                    {selectedVideo.title} ({selectedVideo.duration})
                  </p>
                  <p className="text-[11px] text-white/75 mt-1 max-w-xs">
                    Video preview placeholder — connect official YouTube/Vimeo embed URLs in{' '}
                    <code>src/data/projects.ts</code>.
                  </p>
                </div>
              </>
            )}
          </div>
          <div className="p-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
              {selectedVideo.category} · {selectedVideo.location}
            </span>
            <h2 className="font-serif-heading text-lg font-semibold mt-0.5">
              {selectedVideo.title}
            </h2>
            <p className="text-xs text-white/75 mt-1 leading-relaxed">
              {selectedVideo.description}
            </p>
          </div>
        </section>

        {/* Video List */}
        <section className="space-y-3">
          <h3 className="font-serif-heading text-lg font-semibold text-[#172431]">
            More Project Videos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROJECT_VIDEOS.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onSelect={setSelectedVideo}
                isActive={video.id === selectedVideo.id}
              />
            ))}
          </div>
        </section>

        <PrimaryButton to="/consultation" variant="gold" fullWidth>
          Schedule an In-Person Walkthrough
        </PrimaryButton>
      </div>
    </PageLayout>
  )
}
