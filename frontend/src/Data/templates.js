
import BusinessTemplate from "../Components/Templates/BusinessTemplate";
import ClassicTemplate from "../Components/Templates/ClassicTemplate";
import CreativeTemplate from "../Components/Templates/CreativeTemplate";
import ElegantTemplate from "../Components/Templates/ElegantTemplate";
import MinimalTemplate from "../Components/Templates/MinimalTemplate";
import ModernTemplate from "../Components/Templates/ModernTemplate";

export const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean layout with blue accents.",
    Component: ModernTemplate,
    color: "bg-gray-50",
    accent: "text-gray-700",
    previewContentHeight: 1123,
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional professional invoice.",
    Component: ClassicTemplate,
    color: "bg-yellow-50",
    accent: "text-yellow-700",
    previewContentHeight: 1123,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Simple and clean invoice.",
    Component: MinimalTemplate,
    color: "bg-yellow-50",
    accent: "text-yellow-700",
    previewContentHeight: 1123,
  },
  {
    id: "business",
    name: "Business",
    description: "Corporate invoice design.",
    Component: BusinessTemplate,
    color: "bg-blue-50",
    accent: "text-blue-700",
    previewContentHeight: 1123,
  },
  {
    id: "creative",
    name: "Creative",
    description: "Creative invoice layout.",
    Component: CreativeTemplate,
    color: "bg-yellow-50",
    accent: "text-yellow-700",
    previewContentHeight: 1050,
  },
  {
    id: "elegant",
    name: "Elegant",
    description: "Elegant typography and styling.",
    Component: ElegantTemplate,
    color: "bg-yellow-50",
    accent: "text-yellow-700",
    previewContentHeight: 1123,
  },
];
