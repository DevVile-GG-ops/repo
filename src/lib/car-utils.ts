import type { Car, CarFilters, CarImage, CarWithImages } from "@/types/car";

export const emptyFilters: CarFilters = {
  query: "",
  minPrice: "",
  maxPrice: "",
  currency: "",
  year: "",
  fuel: "",
  maxMileage: "",
  transmission: "",
  sort: "newest",
};

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatPrice(price: number, currency: Car["currency"]): string {
  return `${new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 }).format(price)} ${currency}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("ro-RO").format(value);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ro-RO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function sortImages(images: CarImage[]): CarImage[] {
  return [...images].sort(
    (a, b) => Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order,
  );
}

export function primaryImage(car: CarWithImages): CarImage | undefined {
  return sortImages(car.car_images)[0];
}

export function filterAndSortCars(cars: CarWithImages[], filters: CarFilters): CarWithImages[] {
  const normalizedQuery = filters.query.trim().toLocaleLowerCase("ro-RO");
  const minPrice = filters.minPrice === "" ? null : Number(filters.minPrice);
  const maxPrice = filters.maxPrice === "" ? null : Number(filters.maxPrice);
  const year = filters.year === "" ? null : Number(filters.year);
  const maxMileage = filters.maxMileage === "" ? null : Number(filters.maxMileage);

  const filtered = cars.filter((car) => {
    const searchable = `${car.brand} ${car.model} ${car.title}`.toLocaleLowerCase("ro-RO");
    return (
      (!normalizedQuery || searchable.includes(normalizedQuery)) &&
      (minPrice === null || car.price >= minPrice) &&
      (maxPrice === null || car.price <= maxPrice) &&
      (!filters.currency || car.currency === filters.currency) &&
      (year === null || car.year === year) &&
      (!filters.fuel || car.fuel === filters.fuel) &&
      (maxMileage === null || car.mileage <= maxMileage) &&
      (!filters.transmission || car.transmission === filters.transmission)
    );
  });

  return filtered.sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "oldest":
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });
}

export function whatsappUrl(phone: string, title: string): string {
  let normalizedPhone = phone.replace(/\D/g, "");
  if (normalizedPhone.startsWith("00")) normalizedPhone = normalizedPhone.slice(2);
  if (normalizedPhone.length === 10 && normalizedPhone.startsWith("0")) {
    normalizedPhone = `4${normalizedPhone}`;
  }
  const message = encodeURIComponent(`Bună ziua! Sunt interesat de anunțul „${title}”.`);
  return `https://wa.me/${normalizedPhone}?text=${message}`;
}
