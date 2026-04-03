import React from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const buttonStyles = cva(["text-center", "rounded", "cursor-pointer"], {
    variants: {
        variant: {
            default: ["bg-blue-600 hover:bg-blue-700", "text-white"],
            primary: ["uppercase bg-white hover:bg-slate-200 dark:bg-white/20 text-black"],
            secondary: ["uppercase", "bg-gray-200", "dark:bg-white/20"],
            success: ["uppercase bg-success hover:bg-green-800 dark:bg-white/20 text-white"],
            danger: ["uppercase bg-red-500 hover:bg-red-600 dark:bg-white/20 text-white"],
            info: ["uppercase bg-blue-500 hover:bg-blue-600 dark:bg-white/20 text-white"],
            warning: ["uppercase bg-yellow-500 hover:bg-yellow-600 dark:bg-white/20 text-white"],
            icon: ["bg-gray-50 hover:bg-gray-100 dark:bg-input dark:hover:bg-widget"]
        },
        size: {
            default: ["px-4", "py-2", "text-center", "rounded"],
            sm: ["px-2", "py-1", "text-xs", "text-center", "rounded-md"],
            md: ["px-3 py-1.5 text-sm", "text-center", "rounded-md"],
            base: ["px-4 py-2 text-sm", "text-center", "rounded-md"],
            lg: ["px-5 py-3 text-base", "text-center", "rounded-md"],
            xl: ["px-6 py-4 text-lg", "text-center", "rounded-md"],
            icon: ["p-2", "text-center", "rounded-full"]
        },
        disabled: {
            false: null,
            true: ["opacity-50", "cursor-not-allowed"],
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
        disabled: false,
    },
});

export default function Button({ variant, size, disabled, className, startIcon, endIcon, fullWidth = false, children, ...props }) {

    const subClass = startIcon || endIcon ? "flex items-center gap-2" : "";

    return (
        <button
            {...props}
            className={twMerge(buttonStyles({ variant, size, disabled }), subClass, className)}
        >
            {startIcon ? <div className=""> {startIcon} </div> : ''}
            {endIcon ? <div className=""> {endIcon} </div> : ''}
            {children}
        </button>
    );
};