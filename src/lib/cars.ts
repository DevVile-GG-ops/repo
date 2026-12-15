import { slugify } from "@/lib/car-utils";
import { CAR_IMAGES_BUCKET, supabase } from "@/lib/supabase";
import type { CarFormValues, CarImage, CarWithImages } from "@/types/car";

const CAR_SELECT = "*, car_images(*)";

function assertNoError(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

export async function listPublicCars(): Promise<CarWithImages[]> {
  const { data, error } = await supabase
    .from("cars")
    .select(CAR_SELECT)
    .eq("published", true)
    .order("created_at", { ascending: false });
  assertNoError(error);
  return (data ?? []) as CarWithImages[];
}

export async function getPublicCar(slug: string): Promise<CarWithImages | null> {
  const { data, error } = await supabase
    .from("cars")
    .select(CAR_SELECT)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  assertNoError(error);
  return (data as CarWithImages | null) ?? null;
}

export async function listAdminCars(): Promise<CarWithImages[]> {
  const { data, error } = await supabase
    .from("cars")
    .select(CAR_SELECT)
    .order("created_at", { ascending: false });
  assertNoError(error);
  return (data ?? []) as CarWithImages[];
}

function payload(values: CarFormValues) {
  return {
    ...values,
    slug: `${slugify(`${values.brand}-${values.model}-${values.year}`)}-${Date.now().toString(36)}`,
  };
}

export async function createCar(values: CarFormValues): Promise<CarWithImages> {
  const { data, error } = await supabase
    .from("cars")
    .insert(payload(values))
    .select(CAR_SELECT)
    .single();
  assertNoError(error);
  return data as CarWithImages;
}

export async function updateCar(id: string, values: CarFormValues): Promise<void> {
  const { error } = await supabase.from("cars").update(values).eq("id", id);
  assertNoError(error);
}

export async function deleteCar(car: CarWithImages): Promise<void> {
  const paths = car.car_images.map((image) => image.storage_path);
  if (paths.length) {
    const { error } = await supabase.storage.from(CAR_IMAGES_BUCKET).remove(paths);
    assertNoError(error);
  }
  const { error } = await supabase.from("cars").delete().eq("id", car.id);
  assertNoError(error);
}

export async function uploadCarImages(
  carId: string,
  files: File[],
  title: string,
  startOrder: number,
): Promise<void> {
  const uploadedPaths: string[] = [];
  try {
    const rows: Omit<CarImage, "id" | "created_at">[] = [];
    for (const [index, file] of files.entries()) {
      if (!file.type.startsWith("image/")) throw new Error("Poți încărca doar fișiere imagine.");
      if (file.size > 8 * 1024 * 1024) throw new Error("Fiecare fotografie poate avea maximum 8 MB.");
      const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = `${carId}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from(CAR_IMAGES_BUCKET).upload(path, file, {
        cacheControl: "31536000",
        upsert: false,
        contentType: file.type,
      });
      assertNoError(error);
      uploadedPaths.push(path);
      rows.push({
        car_id: carId,
        storage_path: path,
        alt_text: `${title} — fotografia ${startOrder + index + 1}`,
        is_primary: startOrder === 0 && index === 0,
        sort_order: startOrder + index,
      });
    }
    if (rows.length) {
      const { error } = await supabase.from("car_images").insert(rows);
      assertNoError(error);
    }
  } catch (error) {
    if (uploadedPaths.length) {
      await supabase.storage.from(CAR_IMAGES_BUCKET).remove(uploadedPaths);
    }
    throw error;
  }
}

export async function deleteCarImage(image: CarImage): Promise<void> {
  const { error: storageError } = await supabase.storage
    .from(CAR_IMAGES_BUCKET)
    .remove([image.storage_path]);
  assertNoError(storageError);
  const { error } = await supabase.from("car_images").delete().eq("id", image.id);
  assertNoError(error);
}

export async function setPrimaryCarImage(carId: string, imageId: string): Promise<void> {
  const { error: resetError } = await supabase
    .from("car_images")
    .update({ is_primary: false })
    .eq("car_id", carId);
  assertNoError(resetError);
  const { error } = await supabase
    .from("car_images")
    .update({ is_primary: true })
    .eq("id", imageId)
    .eq("car_id", carId);
  assertNoError(error);
}
