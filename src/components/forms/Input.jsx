import { forwardRef, Ref } from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const inputStyles = cva(["block rounded"], {
    variants: {
        variant: {
            default: ["bg-white dark:bg-white/20 border border-gray-300 dark:border-none"],
            outline: ["bg-transparent outline-none border-gray-300 dark:border-gray-700"],
        },
        size: {
            default: ["px-4 py-2 outline-none rounded-md"]
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})

export const Input = forwardRef(({ type = "text", className, variant, size, startIcon, endIcon, fullWidth, showPassword, togglePassword, ...props }, ref) => {

    const subClass = fullWidth ? "w-full" : ""

    return <div className="relative size-full flex items-center">

        {startIcon ? <div className="flex items-center justify-center text-inherit p-2"> {startIcon} </div> : undefined}

        <input
            {...props}
            type={type}
            ref={ref}
            className={twMerge(inputStyles({ variant, size }), subClass, className)}
        />

        {endIcon ? <div className="flex items-center justify-center text-inherit p-2"> {endIcon} </div> : undefined}


        {togglePassword && (
            <button
                type="button"
                onClick={togglePassword}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-700"
            >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
            </button>
        )}
    </div>
})

export default Input