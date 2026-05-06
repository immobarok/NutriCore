export interface Story {
  id: string;
  type: "image" | "video" | "quote";
  src?: string;
  alt?: string;
  quote?: string;
  attribution?: string;
  aspect: "portrait" | "landscape" | "square" | "circle";
}