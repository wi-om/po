import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Card Component
export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn("rounded-2xl border border-slate-100 bg-white text-slate-800 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)]", className)}
            {...props}
        />
    )
)
Card.displayName = "Card"

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn("flex flex-col space-y-1.5 p-6 md:p-8", className)}
            {...props}
        />
    )
)
CardHeader.displayName = "CardHeader"

export const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h3
            ref={ref}
            className={cn("text-lg font-bold leading-none tracking-tight text-slate-900", className)}
            {...props}
        />
    )
)
CardTitle.displayName = "CardTitle"

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("p-6 pt-0 md:p-8 md:pt-0", className)} {...props} />
    )
)
CardContent.displayName = "CardContent"

// Badge Component
import { cva, type VariantProps } from "class-variance-authority"

const badgeVariants = cva(
    "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 tracking-wide",
    {
        variants: {
            variant: {
                default:
                    "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900",

                secondary:
                    "bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-400",

                destructive:
                    "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-600",

                outline:
                    "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-400",

                success:
                    "bg-emerald-600 text-white hover:bg-emerald-700 hover:text-white focus:ring-emerald-600",

                warning:
                    "bg-amber-500 text-white hover:bg-amber-600 hover:text-white focus:ring-amber-500",

                info:
                    "bg-blue-600 text-white hover:bg-blue-700 hover:text-white focus:ring-blue-600",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
)

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

export function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}

// Button Component
const buttonVariants = cva(
    "inline-flex items-center cursor-pointer justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:pointer-events-none disabled:opacity-50 active:scale-95 duration-200",
    {
        variants: {
            variant: {
                default: "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800 hover:shadow-slate-900/30",
                destructive: "bg-rose-600 text-white shadow-md hover:bg-rose-700",
                outline: "border border-slate-200 bg-transparent shadow-sm hover:bg-slate-50 hover:text-slate-900",
                secondary: "bg-slate-100 text-slate-900 shadow-sm hover:bg-slate-200 hover:text-slate-900",
                ghost: "hover:bg-slate-100 hover:text-slate-900",
                link: "text-blue-600 underline-offset-4 hover:underline",
            },
            size: {
                default: "h-11 px-5 py-2",
                sm: "h-9 rounded-lg px-3 text-xs",
                lg: "h-12 rounded-xl px-8 text-base",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"
