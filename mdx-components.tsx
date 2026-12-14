import type { MDXComponents } from "mdx/types";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ImageSlot } from "@/components/ImageSlot";

const components: MDXComponents = {
  ArchitectureDiagram,
  ImageSlot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
