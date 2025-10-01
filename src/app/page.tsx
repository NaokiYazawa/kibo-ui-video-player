import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerTimeRange,
  VideoPlayerTrack,
} from "@/components/ui/kibo-ui/video-player";

export default function Home() {
  return (
    <VideoPlayer className="overflow-hidden border">
      <VideoPlayerContent
        key="video-content"
        crossOrigin=""
        muted
        autoPlay
        playsInline
        preload="auto"
        slot="media"
        src="https://stream.mux.com/DS00Spx1CV902MCtPj5WknGlR102V5HFkDe/high.mp4"
      >
        <VideoPlayerTrack
          kind="subtitles"
          src="/subtitles.vtt"
          srcLang="ja"
          label="日本語字幕"
          default
        />
      </VideoPlayerContent>
      <VideoPlayerControlBar>
        <VideoPlayerTimeRange key="time-range" />
      </VideoPlayerControlBar>
    </VideoPlayer>
  );
}
