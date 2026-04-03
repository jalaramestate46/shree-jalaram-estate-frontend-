import { z } from "zod";

export const propertySchema = z.object({
    title: z
        .string({
            required_error: "Title is required",
            invalid_type_error: "Title must be String",
        })
        .min(3, "Title must be at least 3 characters long"),
    description: z
        .string({
            required_error: "Description is required",
            invalid_type_error: "Description must be String",
        })
        .min(10, "Description must be at least 10 characters long"),
    transactionType: z.enum(
        [
            "Buy",
            "Rent"
        ],
        {
            required_error: "Transaction type is required",
            invalid_type_error:
                "Transaction type must be either Buy or Rent",
        }),
    propertyType: z.enum(["Residential", "Commercial"], {
        required_error: "Property type is required",
        invalid_type_error:
            "Property type must be either Residential or Commercial",
    }),
    category: z.enum(
        [
            // Residential
            "Apartment",
            "Bungalows",
            "Farmhouses",
            "Plot",
            // Commercial
            "Shop",
            "Commercial plots",
            "Showrooms",
            "Office",
        ],
        {
            required_error: "Category is required",
            invalid_type_error: "Invalid category value",
        }
    ),
    location: z
        .string({
            required_error: "Location is required",
            invalid_type_error: "Location must be string",
        })
        .min(3, "Location must be at least 3 characters long"),
    address: z
        .string({
            required_error: "Address is required",
            invalid_type_error: "Address must be string",
        })
        .min(1, "Address is required"),
    price: z
        .string({
            required_error: "Price is required",
            invalid_type_error: "Price must be string",
        })
        .min(1, "Price is required"),
    sqt: z
        .string({
            required_error: "Sqt is required",
            invalid_type_error: "Sqt must be string",
        })
        .min(1, "Sqt is required"),
    bedrooms: z
        .string({
            required_error: "Bedrooms is required",
            invalid_type_error: "Bedrooms must be string",
        })
        .optional(),
    bathrooms: z
        .string({
            required_error: "Bathrooms is required",
            invalid_type_error: "Bathrooms must be string",
        })
        .optional(),
});