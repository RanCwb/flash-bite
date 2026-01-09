import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "../firebase/firebase";
import type { Restaurant } from "../types/models";

export function listenRestaurants(
  onData: (items: Restaurant[]) => void,
  onError?: (e: unknown) => void
) {
  const q = query(collection(db, "restaurants"), orderBy("name", "asc"));

  return onSnapshot(
    q,
    (snap) => {
      const items: Restaurant[] = snap.docs.map((d) => {
        const data = d.data() as any;
        return {
          id: d.id,
          name: data.name ?? "",
          description: data.description ?? "",
          isOpen: Boolean(data.isOpen),
        };
      });
      onData(items);
    },
    (err) => onError?.(err)
  );
}

export function createRestaurant(restaurant: Omit<Restaurant, "id">) {
  return addDoc(collection(db, "restaurants"), restaurant);
}
