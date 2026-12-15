import { useCallback, useEffect, useState } from "react";
import { listPublicCars } from "@/lib/cars";
import type { CarWithImages } from "@/types/car";

export function usePublicCars() {
  const [cars, setCars] = useState<CarWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setCars(await listPublicCars());
    } catch (caught) {
      console.error("Catalogul Supabase nu a putut fi încărcat:", caught);
      setError("Anunțurile nu pot fi afișate momentan. Încearcă din nou în câteva minute.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { cars, loading, error, reload };
}
