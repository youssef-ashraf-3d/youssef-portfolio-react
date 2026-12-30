import videos from '../data/videos.js';

// Video Editing: a dense list, one row per video, each opening TikTok.
export default function VideoSection() {
  return (
    <section className="pf-sec" id="video">
      <header className="pf-sec-head">
        <span className="pf-num">05</span>
        <div className="pf-sec-title">
          <h2 className="pf-h2">Video Editing</h2>
          <p className="pf-line">
            Videos for the Sanad TikTok account: script, voiceover, edit, publish. Each card opens
            the video itself.
          </p>
        </div>
        <span className="pf-count">{videos.length} videos</span>
      </header>
      <div className="pf-videos">
        {videos.map((video, i) => (
          <a className="pf-video" href={video.href} key={video.href}>
            <span className="pf-video-n">{i + 1}</span>
            <span className="pf-video-t">{video.title}</span>
            {video.note ? <span className="pf-video-m">{video.note}</span> : null}
            <span className="pf-video-go">Watch</span>
          </a>
        ))}
      </div>
    </section>
  );
}
