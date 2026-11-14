import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* =========================================================
   BUTTON VARIANTS
   Construction Brand:
   Primary: #004469
   Accent:  #F88711
========================================================= */

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center",
    "cursor-pointer",
    "rounded-sm border border-transparent bg-clip-padding",
    "text-sm font-semibold whitespace-nowrap",
    "transition-all duration-200 ease-in-out",
    "outline-none select-none",
    "focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2",
    "active:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
    "[&:has([data-icon=inline-start])]:gap-2",
    "[&:has([data-icon=inline-end])]:gap-2",
  ].join(" "),
  {
    variants: {
      variant: {
        /* Primary brand button */
        default:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",

        /* Orange CTA button */
        accent:
          "bg-[#F88711] text-white shadow-sm hover:bg-[#DC7000]",

        /* Primary outline */
        outline:
          "border-primary bg-transparent text-primary hover:bg-primary hover:text-white",

        /* Orange outline */
        "accent-outline":
          "border-[#F88711] bg-transparent text-[#DC7000] hover:bg-[#F88711] hover:text-white",

        /* Secondary */
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",

        /* Soft brand background */
        soft:
          "bg-primary/10 text-primary hover:bg-primary/15",

        /* Soft orange */
        "accent-soft":
          "bg-[#FFF3E5] text-[#DC7000] hover:bg-[#FFE6C8]",

        /* Ghost */
        ghost:
          "bg-transparent text-foreground hover:bg-muted hover:text-primary",

        /* Brand ghost */
        "primary-ghost":
          "bg-transparent text-primary hover:bg-primary/10",

        /* Orange ghost */
        "accent-ghost":
          "bg-transparent text-[#DC7000] hover:bg-[#FFF3E5]",

        /* Destructive */
        destructive:
          "bg-destructive text-white shadow-sm hover:bg-destructive/90",

        /* Subtle destructive */
        "destructive-soft":
          "bg-destructive/10 text-destructive hover:bg-destructive/20",

        /* Link */
        link:
          "h-auto rounded-none border-0 bg-transparent p-0 text-primary underline-offset-4 hover:text-[#F88711] hover:underline",

        /* Dark section / hero button */
        "white":
          "bg-white text-primary shadow-sm hover:bg-white/90",

        "white-outline":
          "border-white/70 bg-transparent text-white hover:bg-white hover:text-primary",

        /* Dark button */
        dark:
          "bg-[#172B38] text-white hover:bg-[#243F50]",

        /* Success */
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700",
      },

      size: {
        xs: "h-7 gap-1.5 px-3.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",

        sm: "h-8 gap-1.5 px-4 text-xs",

        default: "h-10 gap-2 px-6",

        lg: "h-11 gap-2.5 px-8 text-base",

        xl: "h-12 gap-2.5 px-10 text-base",

        "2xl": "h-14 gap-3 px-12 text-base",

        icon: "size-9 p-0",

        "icon-xs": "size-7 p-0 [&_svg:not([class*='size-'])]:size-3.5",

        "icon-sm": "size-8 p-0",

        "icon-lg": "size-11 p-0",

        "icon-xl": "size-12 p-0",
      },

      width: {
        auto: "w-auto",
        full: "w-full",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
      width: "auto",
    },
  }
);

/* =========================================================
   BUTTON COMPONENT
========================================================= */

function Button({
  className,
  variant = "default",
  size = "default",
  width = "auto",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({
          variant,
          size,
          width,
          className,
        })
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };