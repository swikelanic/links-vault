import { LinkItem } from "../types/Link";

const STORAGE_KEY = "links-vault";

export const saveLinks = (links: LinkItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
};

export const loadLinks = (): LinkItem[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};
