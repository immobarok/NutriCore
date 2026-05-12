"use client";

import { useRouter } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

type AdminActionButtonProps = ComponentProps<"button"> & {
  action: string;
  description?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
};

export function AdminActionButton({
  action,
  description,
  href,
  onClick,
  children,
  className,
  ...props
}: AdminActionButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      onClick={() => {
        if (onClick) {
          onClick();
        } else {
          toast.success(action, {
            description: description ?? "The admin action is ready to continue. If this is a mistake, please contact the administrator.",
          });

          if (href) {
            router.push(href);
          }
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
