"use client"

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import {
  VideoPlayer,
  VideoPlayerContent,
  VideoPlayerControlBar,
  VideoPlayerTimeRange,
  VideoPlayerTrack,
} from "@/components/ui/kibo-ui/video-player";

type VideoData = {
  id: number;
  url: string;
  hasPrevious: boolean;
  hasNext: boolean;
  previousVideo: { id: number; url: string } | null;
  nextVideo: { id: number; url: string } | null;
};

export default function Page() {
  const [api, setApi] = useState<CarouselApi>();
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const params = useParams();
  const currentVideoCode = parseInt(params.video_code as string, 10);

  // APIから動画データを取得
  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/videos/${currentVideoCode}`);
        if (response.ok) {
          const data = await response.json();
          setVideoData(data);
        }
      } catch (error) {
        console.error('Failed to fetch video data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVideoData();
  }, [currentVideoCode]);

  useEffect(() => {
    if (!api || !videoData) return;

    const handleSlideChange = () => {
      const selectedIndex = api.selectedScrollSnap();
      let newVideoCode = currentVideoCode;

      if (videoData.hasPrevious && selectedIndex === 0) {
        // 前の動画プレースホルダーが選択された
        newVideoCode = currentVideoCode - 1;
      } else if (videoData.hasNext) {
        const nextIndex = videoData.hasPrevious ? 2 : 1;
        if (selectedIndex === nextIndex) {
          // 次の動画プレースホルダーが選択された
          newVideoCode = currentVideoCode + 1;
        }
      }

      if (newVideoCode !== currentVideoCode) {
        router.replace(`/videos/${newVideoCode}`, { scroll: false });
      }
    };

    api.on("select", handleSlideChange);

    return () => {
      api.off("select", handleSlideChange);
    };
  }, [api, router, currentVideoCode, videoData]);

  // 現在の動画の正しいインデックスを計算
  const getCurrentVideoIndex = () => {
    if (!videoData) return 0;
    return videoData.hasPrevious ? 1 : 0;
  };

  return (
    <Carousel
      className="w-full bg-black"
      setApi={setApi}
      opts={{ startIndex: getCurrentVideoIndex() }}
    >
      <CarouselContent>
        {/* 前の動画プレースホルダー */}
        {videoData?.hasPrevious && videoData.previousVideo && (
          <CarouselItem key="previous">
            <VideoPlayer className="overflow-hidden h-dvh">
              <VideoPlayerContent
                key="video-content"
                crossOrigin=""
                muted
                playsInline
                preload="auto"
                slot="media"
                src={videoData.previousVideo.url}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain"
                }}
                className="[&::cue]:text-white [&::cue]:text-sm [&::cue]:font-medium [&::cue]:px-2 [&::cue]:py-1 [&::cue]:rounded [&::cue]:max-w-[90%] [&::cue]:text-center [&::cue]:leading-tight [&::cue]:whitespace-pre-wrap"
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
          </CarouselItem>
        )}

        {/* 現在の動画 */}
        <CarouselItem key={`carousel-${videoData?.id}`}>
          {isLoading && (
            <div className="h-dvh inset-0 bg-black flex items-center justify-center z-30">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          <VideoPlayer className="overflow-hidden h-dvh">
            <VideoPlayerContent
              key="video-content"
              crossOrigin=""
              muted
              autoPlay
              playsInline
              preload="auto"
              slot="media"
              src={videoData?.url}
              onEnded={() => {
                if (videoData?.hasNext) {
                  router.replace(`/videos/${currentVideoCode + 1}`, { scroll: false });
                }
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain"
              }}
              className="[&::cue]:text-white [&::cue]:text-sm [&::cue]:font-medium [&::cue]:px-2 [&::cue]:py-1 [&::cue]:rounded [&::cue]:max-w-[90%] [&::cue]:text-center [&::cue]:leading-tight [&::cue]:whitespace-pre-wrap"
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

            {/* 動画の上に配置したい場合の例 */}
            <Button className="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-6 px-4 py-2 text-white z-25">
              動画の上の要素
            </Button>
          </VideoPlayer>
        </CarouselItem>

        {/* 次の動画プレースホルダー */}
        {videoData?.hasNext && videoData.nextVideo && (
          <CarouselItem key="next">
            <VideoPlayer className="overflow-hidden h-dvh">
              <VideoPlayerContent
                key="video-content"
                crossOrigin=""
                muted
                playsInline
                preload="auto"
                slot="media"
                src={videoData.nextVideo.url}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain"
                }}
                className="[&::cue]:text-white [&::cue]:text-sm [&::cue]:font-medium [&::cue]:px-2 [&::cue]:py-1 [&::cue]:rounded [&::cue]:max-w-[90%] [&::cue]:text-center [&::cue]:leading-tight [&::cue]:whitespace-pre-wrap"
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
          </CarouselItem>
        )}
      </CarouselContent>
    </Carousel>
  )
}
