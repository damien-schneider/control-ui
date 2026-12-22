import type { Generation } from "./theme-generation";
import type { ThemeState } from "./types";

export const CUSTOM_SKINS_STORAGE_KEY = "control-ui:custom-skins:v1";

export type CustomSkin = {
  id: string;
  name: string;
  theme: ThemeState;
  generations: Generation[];
  createdAt: number;
};
