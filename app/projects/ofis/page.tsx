import { getProjectMedia } from "../get-project-media";
import ProjectPage from "../project-page";

export default async function OfisPage() {
  const galleryMedia = await getProjectMedia("ofis");

  return <ProjectPage projectId="ofis" galleryMedia={galleryMedia} />;
}
