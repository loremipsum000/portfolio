export type CatalogIcon = {
  id: string;
  section: string;
  category: string;
  type: string;
  name: string;
  component: string;
  lightSvg: string;
  darkSvg?: string;
};

export const packageName = "@loremipsum000/iconography";
export const packageFile = "loremipsum000-iconography-0.1.0.tgz";
export const figmaUrl = "https://www.figma.com/design/Kv9m7GciYzWaYOS6vCBqCm/Fuel_Task-DardanBerisha-?node-id=8-19117";

export function displayName(value: string) {
  if (value === "ui") return "UI";
  return value.replaceAll("-", " ").replace(/^./, letter => letter.toUpperCase());
}

export function iconImage(icon: CatalogIcon) {
  const svg = (icon.darkSvg ?? icon.lightSvg).replace(/\bcurrentColor\b/g, "#e4e4e7");

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
