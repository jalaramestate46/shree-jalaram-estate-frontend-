import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string({
    required_error: "Email Address is required",
    invalid_type_error: "Email must be a string"
  }).email('Invalid Email Address'),
  password: z.string({
    required_error: "Password is required",
    invalid_type_error: "Password must be a string"
  }).min(6, 'Password must be at least 6 characters long'),
});

export const registerSchema = z.object({
  username: z.string({
    required_error: "User Name is required",
    invalid_type_error: "User Name must be a string"
  }).min(1, { message: "User name must be 1 or more characters long" }),
  fullName: z.string({
    required_error: "Full Name is required",
    invalid_type_error: "Full Name must be a string"
  }).min(2, { message: "Full name must be 2 or more characters long" }),
  email: z.string({
    required_error: "Email is required",
    invalid_type_error: "Email must be a string"
  }).email("Invalid Email Address"),
  password: z.string({
    required_error: "Password is required",
    invalid_type_error: "Password must be a string"
  }).min(6, { message: "Password must be at least 6 characters long" }),
  mobile: z.string({
    required_error: "Mobile is required",
    invalid_type_error: "Mobile must be a string"
  }).min(10, { message: "Mobile must be 10 or more characters long" }),
});


export const updateUserSchema = z.object({
  username: z.string({
    required_error: "User Name is required",
    invalid_type_error: "User Name must be a string"
  }).min(1, { message: "User name must be 1 or more characters long" }),
  fullName: z.string({
    required_error: "Full Name is required",
    invalid_type_error: "Full Name must be a string"
  }).min(2, { message: "Full name must be 2 or more characters long" }),
  email: z.string({
    required_error: "Email is required",
    invalid_type_error: "Email must be a string"
  }).email("Invalid Email Address"),
  mobile: z.string({
    required_error: "Mobile is required",
    invalid_type_error: "Mobile must be a string"
  }).min(10, { message: "Mobile must be 10 or more characters long" }),
})