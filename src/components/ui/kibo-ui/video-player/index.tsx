"use client";

import {
  MediaControlBar,
  MediaController,
  MediaMuteButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaTimeDisplay,
  MediaTimeRange,
  MediaVolumeRange,
} from "media-chrome/react";
import type { ComponentProps, CSSProperties } from "react";
import { useCallback } from "react";
import { cn } from "@/lib/utils";

export type VideoPlayerProps = ComponentProps<typeof MediaController>;

const variables = {
  "--media-primary-color": "#ff0000",
  "--media-secondary-color": "transparent",
  "--media-text-color": "var(--foreground)",
  "--media-background-color": "transparent",
  "--media-control-hover-background": "transparent",
  "--media-font-family": "var(--font-sans)",
  "--media-live-button-icon-color": "var(--muted-foreground)",
  "--media-live-button-indicator-color": "var(--destructive)",
  "--media-range-track-background": "rgba(255,255,255,0.3)",
  "--media-range-track-height": "12px",
  "--media-range-track-border-radius": "0px",
  "--media-range-bar-height": "12px",
  "--media-range-height": "12px",
  "--media-range-padding": "0px",
  "--media-range-margin": "0px",
  "--media-control-bar-padding": "0px",
  "--media-control-bar-margin": "0px",
  "--media-control-bar-padding-inline": "0px",
  "--media-control-bar-padding-block": "0px",
  "--media-range-thumb-background": "#ff0000",
  "--media-range-thumb-width": "12px",
  "--media-range-thumb-height": "12px",
  "--media-range-thumb-border-radius": "0px",
  "--media-control-bar-display": "flex",
  "--media-control-bar-opacity": "1",
  "--media-gesture-receiver-display": "none",
  "--media-gesture-receiver-pointer-events": "none",
} as CSSProperties;

export const VideoPlayer = ({ style, className, ...props }: VideoPlayerProps) => (
  <MediaController
    noAutohide
    className={cn("relative flex items-center justify-center", className)}
    style={{
      ...variables,
      ...style,
    }}
    {...props}
  />
);

export type VideoPlayerControlBarProps = ComponentProps<typeof MediaControlBar>;

export const VideoPlayerControlBar = ({ className, ...props }: VideoPlayerControlBarProps) => (
  <MediaControlBar
    className={cn(
      "absolute bottom-0 left-0 right-0 bg-black/10 backdrop-blur-none h-2 p-0 m-0 z-20 opacity-100",
      className
    )}
    {...props}
  />
);

export type VideoPlayerTimeRangeProps = ComponentProps<typeof MediaTimeRange>;

export const VideoPlayerTimeRange = ({
  className,
  ...props
}: VideoPlayerTimeRangeProps) => (
  <MediaTimeRange
    className={cn("w-full h-3 p-0 m-0", className)}
    {...props}
  />
);

export type VideoPlayerTimeDisplayProps = ComponentProps<
  typeof MediaTimeDisplay
>;

export const VideoPlayerTimeDisplay = ({
  className,
  ...props
}: VideoPlayerTimeDisplayProps) => (
  <MediaTimeDisplay className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerVolumeRangeProps = ComponentProps<
  typeof MediaVolumeRange
>;

export const VideoPlayerVolumeRange = ({
  className,
  ...props
}: VideoPlayerVolumeRangeProps) => (
  <MediaVolumeRange className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerPlayButtonProps = ComponentProps<typeof MediaPlayButton>;

export const VideoPlayerPlayButton = ({
  className,
  ...props
}: VideoPlayerPlayButtonProps) => (
  <MediaPlayButton className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerSeekBackwardButtonProps = ComponentProps<
  typeof MediaSeekBackwardButton
>;

export const VideoPlayerSeekBackwardButton = ({
  className,
  ...props
}: VideoPlayerSeekBackwardButtonProps) => (
  <MediaSeekBackwardButton className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerSeekForwardButtonProps = ComponentProps<
  typeof MediaSeekForwardButton
>;

export const VideoPlayerSeekForwardButton = ({
  className,
  ...props
}: VideoPlayerSeekForwardButtonProps) => (
  <MediaSeekForwardButton className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerMuteButtonProps = ComponentProps<typeof MediaMuteButton>;

export const VideoPlayerMuteButton = ({
  className,
  ...props
}: VideoPlayerMuteButtonProps) => (
  <MediaMuteButton className={cn("p-2.5", className)} {...props} />
);

export type VideoPlayerContentProps = ComponentProps<"video">;

export const VideoPlayerContent = ({
  className,
  onClick,
  children,
  ...props
}: VideoPlayerContentProps) => {
  const handleClick = useCallback((event: React.MouseEvent<HTMLVideoElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const video = event.currentTarget;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
    onClick?.(event);
  }, [onClick]);

  return (
    <video
      className={cn(
        "mt-0 mb-0 cursor-pointer relative z-10",
        "[&::cue]:text-white",
        "[&::cue]:text-xl",
        className
      )}
      style={{
        ...props.style,
        outline: 'none',
        WebkitAppearance: 'none',
        pointerEvents: 'auto',
      }}
      tabIndex={-1}
      onClick={handleClick}
      onMouseDown={(e) => e.preventDefault()}
      {...props}
    >
      {children}
    </video>
  );
};

export type VideoPlayerTrackProps = ComponentProps<"track">;

export const VideoPlayerTrack = (props: VideoPlayerTrackProps) => <track {...props} />;
