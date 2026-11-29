import { readCatalog } from "./data";
import CatalogContent from "./catalog-content";

export default async function CatalogPage() {
  const groups = await readCatalog();

  return <CatalogContent groups={groups} />;
}