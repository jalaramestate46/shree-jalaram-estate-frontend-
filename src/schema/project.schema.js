import { z } from "zod";

export const projectSchema = z.object({
    title: z
        .string({
            required_error: "Title is required",
            invalid_type_error: "Title must be String",
        })
        .min(3, "Title must be at least 3 characters long"),
    slug: z
        .string({
            required_error: "Slug is required",
            invalid_type_error: "Slug must be String",
        })
        .min(3, "Title must be at least 3 characters long"),
    description: z
        .string({
            required_error: "Description is required",
            invalid_type_error: "Description must be String",
        })
        .min(10, "Description must be at least 10 characters long"),
    status: z.enum(
        [
            "ONGOING",
            "COMPLETED"
        ],
        {
            required_error: "Status is required",
            invalid_type_error:
                "Status must be either Buy or Rent",
        }),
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
});
