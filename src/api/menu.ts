import { http } from "./http";

export type MenuOption = {
  label: string;
  path: string;
};

export const menuApi = {
  getMenu: () => http<MenuOption[]>("/api/menu"),
};