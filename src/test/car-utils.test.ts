import { describe, expect, it } from "vitest";
import { emptyFilters, filterAndSortCars, formatPrice, slugify, whatsappUrl } from "@/lib/car-utils";
import type { CarWithImages } from "@/types/car";

function car(overrides: Partial<CarWithImages>): CarWithImages {
  return {
    id: "one",
    slug: "dacia-logan-2020",
    title: "Dacia Logan",
    brand: "Dacia",
    model: "Logan",
    year: 2020,
    price: 6500,
    currency: "EUR",
    mileage: 120000,
    fuel: "Diesel",
    engine_capacity: 1461,
    transmission: "Manuală",
    power: 95,
    description: "Descriere de test suficient de lungă.",
    contact_name: "Test",
    contact_phone: "+40712345678",
    published: true,
    status: "available",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    car_images: [],
    ...overrides,
  };
}

describe("catalog filters", () => {
  it("applies the exact minimum and maximum price in the selected currency", () => {
    const cars = [car({}), car({ id: "two", price: 7001 }), car({ id: "three", price: 5000, currency: "RON" })];
    const result = filterAndSortCars(cars, { ...emptyFilters, minPrice: "6000", maxPrice: "7000", currency: "EUR" });
    expect(result.map((item) => item.id)).toEqual(["one"]);
  });

  it("filters by year, fuel, transmission and maximum mileage together", () => {
    const matching = car({});
    const highMileage = car({ id: "two", mileage: 120001 });
    const wrongYear = car({ id: "three", year: 2021 });
    const result = filterAndSortCars([matching, highMileage, wrongYear], {
      ...emptyFilters,
      year: "2020",
      fuel: "Diesel",
      transmission: "Manuală",
      maxMileage: "120000",
    });
    expect(result).toEqual([matching]);
  });

  it("sorts prices numerically instead of alphabetically", () => {
    const result = filterAndSortCars(
      [car({ id: "expensive", price: 10000 }), car({ id: "cheap", price: 900 }), car({ id: "middle", price: 6500 })],
      { ...emptyFilters, sort: "price-asc" },
    );
    expect(result.map((item) => item.price)).toEqual([900, 6500, 10000]);
  });
});

describe("listing helpers", () => {
  it("creates Romanian SEO slugs without diacritics", () => {
    expect(slugify("Șkoda Mârșa 2020")).toBe("skoda-marsa-2020");
  });

  it("formats the price without decimals and creates a sanitized WhatsApp link", () => {
    expect(formatPrice(12500, "EUR")).toBe("12.500 EUR");
    expect(whatsappUrl("+40 712 345 678", "Dacia Logan")).toContain("https://wa.me/40712345678?text=");
  });

  it("adds the Romanian country code to a local WhatsApp number", () => {
    expect(whatsappUrl("0712 345 678", "Dacia Logan")).toContain("https://wa.me/40712345678?text=");
  });
});
