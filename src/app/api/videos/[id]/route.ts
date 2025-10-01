import { type NextRequest, NextResponse } from "next/server";

// 動画データの定義
const videos = [
  {
    id: 1,
    url: "https://wajxiz6qhqyqkm0o.public.blob.vercel-storage.com/grok-imagine-1.mp4",
  },
  {
    id: 2,
    url: "https://wajxiz6qhqyqkm0o.public.blob.vercel-storage.com/grok-imagine-2.mp4",
  },
  {
    id: 3,
    url: "https://wajxiz6qhqyqkm0o.public.blob.vercel-storage.com/grok-imagine-3.mp4",
  },
];

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } },
) {
  const id = parseInt(params.id, 10);

  // 無効なIDのチェック
  if (Number.isNaN(id) || id < 1 || id > videos.length) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  const video = videos.find((v) => v.id === id);

  if (!video) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  // 前後の動画があるかどうかを判定
  const hasPrevious = id > 1;
  const hasNext = id < videos.length;

  // 前後の動画を取得（存在しない場合はnull）
  const previousVideo = hasPrevious
    ? videos.find((v) => v.id === id - 1) || null
    : null;

  const nextVideo = hasNext
    ? videos.find((v) => v.id === id + 1) || null
    : null;

  return NextResponse.json({
    id: video.id,
    url: video.url,
    hasPrevious,
    hasNext,
    previousVideo,
    nextVideo,
  });
}
