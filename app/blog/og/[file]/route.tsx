import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export const dynamic = "force-static";
export const dynamicParams = false;

const WIDTH = 1200;
const HEIGHT = 630;
const FONT_USER_AGENT =
  "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; en-us) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1";

const fontCache = new Map<string, Promise<ArrayBuffer>>();
const logoSrcPromise = readFile(
  path.join(process.cwd(), "assets", "og-logo.png"),
  "base64"
).then((data) => `data:image/png;base64,${data}`);

function uniqueChars(text: string): string {
  return Array.from(new Set(Array.from(text))).join("");
}

function loadGoogleFont(
  family: string,
  weight: number,
  text: string
): Promise<ArrayBuffer> {
  const chars = uniqueChars(text);
  const cacheKey = `${family}:${weight}:${chars}`;
  const cached = fontCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const promise = (async () => {
    const cssUrl = new URL("https://fonts.googleapis.com/css2");
    cssUrl.searchParams.set("family", `${family}:wght@${weight}`);
    cssUrl.searchParams.set("text", chars);

    const cssResponse = await fetch(cssUrl.toString(), {
      headers: { "User-Agent": FONT_USER_AGENT },
    });
    if (!cssResponse.ok) {
      throw new Error(
        `Failed to fetch Google Fonts CSS for ${family} (${weight}): ${cssResponse.status}`
      );
    }

    const css = await cssResponse.text();
    const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype|woff)'\)/);
    if (!match) {
      throw new Error(`Could not find supported font URL for ${family} (${weight}).`);
    }

    const fontResponse = await fetch(match[1]);
    if (!fontResponse.ok) {
      throw new Error(
        `Failed to download font binary for ${family} (${weight}): ${fontResponse.status}`
      );
    }

    return fontResponse.arrayBuffer();
  })();

  fontCache.set(cacheKey, promise);
  return promise;
}

function getTitleFontSize(title: string): number {
  const length = Array.from(title).length;
  if (length <= 16) return 76;
  if (length <= 28) return 62;
  if (length <= 44) return 52;
  return 44;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    file: `${post.slug}.png`,
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  if (!file.endsWith(".png")) {
    return new Response("Not Found", { status: 404 });
  }

  const slug = file.slice(0, -".png".length);
  const post = getPostBySlug(slug);
  if (!post) {
    return new Response("Not Found", { status: 404 });
  }

  const visibleTags = post.tags.slice(0, 3);
  const boldText = `${post.title}${visibleTags.join("")}`;

  const [logoSrc, notoBold] = await Promise.all([
    logoSrcPromise,
    loadGoogleFont("Noto Sans JP", 700, boldText),
  ]);

  const titleFontSize = getTitleFontSize(post.title);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          color: "#171717",
          fontFamily: "Noto Sans JP",
          padding: "68px 78px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            width: "100%",
            gap: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: titleFontSize,
              fontWeight: 700,
              lineHeight: 1.32,
              letterSpacing: "-0.02em",
              color: "#171717",
            }}
          >
            {post.title}
          </div>

          {visibleTags.length > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              {visibleTags.map((tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "6px 16px",
                    borderRadius: 8,
                    border: "1px solid #e5e5e5",
                    backgroundColor: "#fafafa",
                    color: "#525252",
                    fontSize: 20,
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            width: "100%",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            width={160}
            height={100}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        {
          name: "Noto Sans JP",
          data: notoBold,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
