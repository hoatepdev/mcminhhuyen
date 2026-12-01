import { trainingVideos } from "../content";
import { Reveal } from "./Reveal";

export function VoiceTraining() {
  return (
    <section
      id="training-videos"
      className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32"
    >
      <Reveal className="max-w-2xl">
        <p className="text-xs tracking-[0.3em] text-burgundy uppercase">
          {trainingVideos.kicker}
        </p>
        <h2 className="mt-4 font-display text-4xl text-charcoal md:text-5xl">
          {trainingVideos.heading}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-charcoal/70 md:text-lg">
          {trainingVideos.description}
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-flow-row-dense md:grid-cols-6">
        {trainingVideos.videos.map((video, i) => (
          <Reveal
            key={video.title}
            delay={i * 0.08}
            className={
              video.orientation === "landscape" ? "md:col-span-3" : "md:col-span-2"
            }
          >
            <div
              className={`overflow-hidden bg-charcoal/5 ${
                video.orientation === "portrait"
                  ? "aspect-[9/16]"
                  : "aspect-video"
              }`}
            >
              <iframe
                src={
                  "youtubeId" in video
                    ? `https://www.youtube.com/embed/${video.youtubeId}`
                    : `https://drive.google.com/file/d/${video.driveFileId}/preview`
                }
                title={video.title}
                allow="autoplay"
                allowFullScreen
                className={
                  video.orientation === "landscape"
                    ? "h-[400%] w-[400%] -translate-x-[37.5%] -translate-y-[37.5%]"
                    : "h-full w-full"
                }
              />
            </div>
            <p className="mt-3 text-sm tracking-wide text-charcoal/70">
              {video.title}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
