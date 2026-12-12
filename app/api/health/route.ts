import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "PitchLens",
    integrations: {
      youtube: Boolean(process.env.YOUTUBE_API_KEY),
      apify: Boolean(process.env.APIFY_API_TOKEN),
      gemini: Boolean(process.env.GEMINI_API_KEY),
      notion: Boolean(process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID)
    }
  });
}
