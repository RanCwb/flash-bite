import { collection, onSnapshot, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { Product } from "../types/models";

export function listenRestaurantProducts(
  restaurantId: string,
  onData: (items: Product[]) => void,
  onError?: (e: any) => void
) {
  const q = query(collection(db, "restaurants", restaurantId, "products"));

  return onSnapshot(
    q,
    (snap) => {
      const items: Product[] = snap.docs.map((d) => {
        const data = d.data() as any;
        return {
          id: d.id,
          name: String(data.name ?? ""),
          description: String(data.description ?? ""),
          price: Number(data.price ?? 0),
          isActive: data.isActive === undefined ? true : Boolean(data.isActive),
        };
      });

      items.sort((a, b) => a.name.localeCompare(b.name));

      const activeItems = items.filter((p) => p.isActive !== false);

      onData(activeItems);
    },
    (err) => {
      console.error(
        "listenRestaurantProducts ERROR:",
        err?.code,
        err?.message,
        err
      );
      onError?.(err);
    }
  );
}
