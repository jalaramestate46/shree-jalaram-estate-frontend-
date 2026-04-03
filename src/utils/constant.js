// Residential
export const residential_buy = ["Apartment", "Bungalows", "Plot", "Farmhouses"];
export const residential_rent = ["Farmhouses", "PG", "Apartment", "Bungalows"];

// Commercial
export const commercial_buy = ["Shop", "Commercial plots", "Showrooms", "Office"]
export const commercial_rent = ["Showrooms", "Office"]

export const residential = [...residential_buy, ...residential_rent];
export const commercial = [...commercial_buy, ...commercial_rent];

export const PROPERTY_TYPES = ["Residential", "Commercial"];
export const PROPERTY_CATEGORIES = [...residential, ...commercial];