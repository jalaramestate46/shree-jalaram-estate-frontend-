import React from 'react'
import { cva } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

const alertStyle = cva(
    ["block w-full", "my-4", "px-4 py-3", "rounded-lg"],
    {
        variants: {
            variant: {
                default: ["bg-white dark:bg-input dark:text-white"],
                success: ["bg-green-600", 'hover:bg-green-600', 'border border-green-400', 'text-white'],
                danger: ["bg-red-600", 'hover:bg-red-600', 'border border-red-400', 'text-white'],
                info: ["bg-blue-500", 'hover:bg-blue-600', 'border border-blue-400', 'text-white'],
                warning: ["bg-yellow-500", 'hover:bg-yellow-600', 'border border-yellow-400/40', "text-white"],

                "outline-default": ["border", "dark:text-white"],
                "outline-success": ["border", "border-green-600", "text-green-600"],
                "outline-danger": ["border", "border-red-600", "text-red-600"],
                "outline-info": ["border", "border-blue-600", "text-blue-600"],
                "outline-warning": ["border", "border-yellow-600", "text-yellow-500",],
            },
            border: {
                top: "border-t-4",
                left: "border-l-4",
                right: "border-r-4",
                bottom: "border-b-4",
                default: "border"
            }
        },
        defaultVariants: {
            variant: "danger",
            border: "default"
        },
    }
);

/**
 * 
 * @param {{
    border?: "top" | "bottom" | "left" | "right",
    variant?: "success" | "danger" | "info" | "warning" | "default",
    title?: string,
    dense?: boolean,
    icon?: React.ReactNode,
    outlined?: boolean,
    closeIcon?: React.ReactNode,
    dismissible?: boolean,
}} param
 * @returns 
 */
export default function Alert({ variant, border, title, className, message }) {

    return (
        <div
            className={twMerge(alertStyle({ variant, border }), className)}>
            {title ? <div className="text-lg font-semibold mb-4">{title}</div> : ''}
            {Array.isArray(message) ? message.map((msg, i) => <div key={i} className="block">{msg}</div>) : message}
        </div>
    )
}