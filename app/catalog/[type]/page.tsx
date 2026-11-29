import { notFound } from "next/navigation";
import CatalogContent from "../catalog-content";
import { OPEN_CATALOG_GROUP, OPEN_CATALOG_SLUG } from "../constants";
import { readCatalog } from "../data";

export const dynamicParams = false;

export async function generateStaticParams() {
  const groups = await readCatalog();
  const openGroup = groups.find((group) => group.name === OPEN_CATALOG_GROUP);

  if (!openGroup) {
    throw new Error(
      `Catalog group "${OPEN_CATALOG_GROUP}" was not found in data/stock.json.`,
    );
  }

  return [{ type: OPEN_CATALOG_SLUG }];
}

export default async function CatalogGroupPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const decodedType = decodeURIComponent(type);
  const group =
    decodedType === OPEN_CATALOG_SLUG
      ? (await readCatalog()).find((item) => item.name === OPEN_CATALOG_GROUP)
      : undefined;

  if (!group) notFound();

  return <CatalogContent groups={[]} selectedGroup={group} />;
}