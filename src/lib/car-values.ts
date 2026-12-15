import type { Car, CarFormValues } from "@/types/car";

export function emptyCarValues(): CarFormValues {
  return {
    title: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    price: 0,
    currency: "EUR",
    mileage: 0,
    fuel: "Diesel",
    engine_capacity: 0,
    transmission: "Manuală",
    power: 0,
    description: "",
    contact_name: "",
    contact_phone: "",
    published: false,
    status: "available",
  };
}

export function carToValues(car: Car): CarFormValues {
  return {
    title: car.title,
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    currency: car.currency,
    mileage: car.mileage,
    fuel: car.fuel,
    engine_capacity: car.engine_capacity,
    transmission: car.transmission,
    power: car.power,
    description: car.description,
    contact_name: car.contact_name,
    contact_phone: car.contact_phone,
    published: car.published,
    status: car.status,
  };
}
