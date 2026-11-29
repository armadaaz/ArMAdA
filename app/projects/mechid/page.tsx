import { getProjectMedia } from "../get-project-media";
import ProjectPage from "../project-page";

export default async function MechidPage() {
  const galleryMedia = await getProjectMedia("mechid");

  return <ProjectPage projectId="mechid" galleryMedia={galleryMedia} />;
}
