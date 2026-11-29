import { readdir } from "node:fs/promises";
import path from "node:path";

const supportedImageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const supportedVideoExtensions = new Set([".mp4", ".webm"]);

export type ProjectMedia = {
  src: string;
  type: "image" | "video";
};

export async function getProjectMedia(
  directoryName: string,
): Promise<ProjectMedia[]> {
  const mediaDirectory = path.join(
    process.cwd(),
    "public",
    "images",
    directoryName,
  );

  try {
    const files = await readdir(mediaDirectory, { withFileTypes: true });

    return files
      .filter((file) => file.isFile())
      .flatMap((file) => {
        const extension = path.extname(file.name).toLowerCase();
        const type: ProjectMedia["type"] | null = supportedImageExtensions.has(extension)
          ? "image"
          : supportedVideoExtensions.has(extension)
            ? "video"
            : null;

        return type
          ? [
              {
                src: `/images/${directoryName}/${encodeURIComponent(file.name)}`,
                type,
              },
            ]
          : [];
      })
      .sort((first, second) => first.src.localeCompare(second.src));
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }
}
