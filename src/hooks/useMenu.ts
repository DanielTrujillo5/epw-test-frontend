import { useEffect, useState } from "react";
import { menuApi } from "../api/menu";

type MenuOptionUI = {
  name: string;
  content: string;
};

export function useMenu() {
  const [menu, setMenu] = useState<MenuOptionUI[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    menuApi.getMenu()
      .then((data) => {
        const mapped = data.map((item) => ({
          name: item.path,
          content: item.label,
        }));

        setMenu(mapped);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { menu, loading };
}