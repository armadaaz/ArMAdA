import { getProjectMedia } from "../get-project-media";
import ProjectPage from "../project-page";

export default async function FutbolStadionuPage() {
  const galleryMedia = await getProjectMedia("futbol-stadion");

  return (
    <ProjectPage projectId="futbolStadionu" galleryMedia={galleryMedia} />
  );
}
