import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaYoutube } from 'react-icons/fa';
import { FiExternalLink, FiPlay, FiUsers, FiVideo } from 'react-icons/fi';
import { PageTransition, ScrollReveal, SectionTitle } from '../components/UI';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;

function formatCount(c) { const n = parseInt(c, 10); if (n >= 1e6) return (n/1e6).toFixed(1)+'M'; if (n >= 1e3) return (n/1e3).toFixed(1)+'K'; return n.toString(); }

function VideoSkeleton() {
  return <div className="glass-card overflow-hidden animate-pulse"><div className="aspect-video bg-white/5" /><div className="p-4 space-y-3"><div className="h-4 bg-white/5 rounded w-3/4" /><div className="h-3 bg-white/5 rounded w-1/2" /></div></div>;
}

export default function YouTube() {
  const [channelInfo, setChannelInfo] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      if (!API_KEY || !CHANNEL_ID) { setError('YouTube API key not configured.'); setLoading(false); return; }
      try {
        const chRes = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${CHANNEL_ID}&key=${API_KEY}`);
        const chData = await chRes.json();
        if (chData.items?.length > 0) {
          const ch = chData.items[0];
          setChannelInfo({ title: ch.snippet.title, thumbnail: ch.snippet.thumbnails.medium.url, subscribers: ch.statistics.subscriberCount, videoCount: ch.statistics.videoCount });
        }
        const vRes = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${CHANNEL_ID}&maxResults=9&order=date&type=video&key=${API_KEY}`);
        const vData = await vRes.json();
        if (vData.items) setVideos(vData.items);
      } catch (err) { setError('Failed to load YouTube data.'); }
      finally { setLoading(false); }
    }
    fetchData();
  }, []);

  return (
    <PageTransition>
      <section className="section-padding pt-28 lg:pt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Channel Card */}
          <ScrollReveal>
            <div className="relative mb-14 lg:mb-18">
              {/* Background Banner */}
              <div className="h-32 sm:h-40 lg:h-48 rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/40 via-red-800/20 to-dark-900" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(239,68,68,0.15),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(0,212,255,0.08),transparent_60%)]" />
                {/* Grid texture */}
                <div className="absolute inset-0 opacity-[0.04]">
                  <svg width="100%" height="100%"><defs><pattern id="yt-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs><rect width="100%" height="100%" fill="url(#yt-grid)"/></svg>
                </div>
              </div>

              {/* Profile Card overlapping banner */}
              <div className="relative -mt-16 sm:-mt-20 mx-4 sm:mx-6 lg:mx-8">
                <div className="glass-card p-5 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6">
                    {/* Avatar */}
                    <div className="shrink-0 -mt-14 sm:-mt-16">
                      {channelInfo?.thumbnail ? (
                        <img src={channelInfo.thumbnail} alt={channelInfo.title}
                          className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-dark-900 shadow-xl object-cover" />
                      ) : (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-dark-900 bg-red-500/10 flex items-center justify-center shadow-xl">
                          <FaYoutube className="w-10 h-10 text-red-500" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center sm:text-left pb-1">
                      <h1 className="font-display font-bold text-white text-xl sm:text-2xl lg:text-3xl mb-1">
                        {channelInfo?.title || 'Tech Arrear'}
                      </h1>
                      <p className="text-gray-400 text-sm mb-3">Think & Build. Explore Learn Innovate</p>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                        <div className="flex items-center gap-1.5 text-sm">
                          <FiUsers className="w-4 h-4 text-red-400" />
                          <span className="text-white font-semibold">{channelInfo ? formatCount(channelInfo.subscribers) : '-'}</span>
                          <span className="text-gray-500">Subscribers</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm">
                          <FiVideo className="w-4 h-4 text-red-400" />
                          <span className="text-white font-semibold">{channelInfo?.videoCount || '-'}</span>
                          <span className="text-gray-500">Videos</span>
                        </div>
                      </div>
                    </div>

                    {/* Subscribe Button */}
                    <div className="shrink-0">
                      <a href="https://www.youtube.com/@TechArrear?sub_confirmation=1" target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-red-600/25 hover:-translate-y-0.5">
                        <FaYoutube className="w-5 h-5" />Subscribe
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Videos */}
          <SectionTitle label="Latest Videos" title="Recent Uploads" subtitle="Watch the latest content from the Tech Arrear channel" />

          {error && <div className="text-center py-12"><p className="text-red-400 mb-2">{error}</p></div>}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {Array.from({ length: 9 }).map((_, i) => <VideoSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {videos.map((video, i) => {
                const videoId = video.id.videoId;
                const { title, thumbnails, publishedAt } = video.snippet;
                const thumb = thumbnails.high?.url || thumbnails.medium?.url || thumbnails.default?.url;
                const date = new Date(publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
                return (
                  <ScrollReveal key={videoId} delay={i * 0.06}>
                    <a href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer"
                      className="block glass-card video-card group overflow-hidden h-full">
                      <div className="relative aspect-video overflow-hidden">
                        <img src={thumb} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                        <div className="play-overlay">
                          <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-xl shadow-red-600/30">
                            <FiPlay className="w-6 h-6 text-white ml-0.5" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2 mb-2 group-hover:text-accent transition-colors">{title}</h3>
                        <p className="text-gray-500 text-xs font-mono">{date}</p>
                      </div>
                    </a>
                  </ScrollReveal>
                );
              })}
            </div>
          )}

          <ScrollReveal>
            <div className="text-center mt-12">
              <a href="https://www.youtube.com/@TechArrear/featured" target="_blank" rel="noopener noreferrer" className="btn-outline">
                View All Videos <FiExternalLink className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
