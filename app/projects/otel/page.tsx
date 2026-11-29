import { getProjectMedia } from "../get-project-media";
import ProjectPage from "../project-page";

export default async function OtelPage() {
  const galleryMedia = await getProjectMedia("otel");

  return <ProjectPage projectId="otel" galleryMedia={galleryMedia} />;
}
