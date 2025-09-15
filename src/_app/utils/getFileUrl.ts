import { ServerFileReference } from "../gql-types/graphql";

export const getFileUrl = (
  obj: ServerFileReference,
  type: "image" | "video" | "raw" = "image"
) => {
  if (obj?.provider === "direct") {
    return obj.path;
  }

  if (obj?.provider === "CLOUDINARY") {
    return `https://res.cloudinary.com/dh5940zj7/${type}/upload/${obj.path}`;
  }

  if (obj?.provider === "CLOUDFLARE_R2") {
    return `https://cdn.reel-recruits.com/${obj.path}`;
  }

  if (obj?.provider === "LOCAL") {
    return `${import.meta.env.VITE_API}/${obj.path}`;
  }

  return "https://res.cloudinary.com/dh5940zj7/image/upload/v1703653808/brand-assets/logo-200_nrcity.png";
};
