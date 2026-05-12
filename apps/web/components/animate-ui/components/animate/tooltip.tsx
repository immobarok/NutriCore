"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type TooltipProviderProps = {
  children: React.ReactNode;
  openDelay?: number;
};

function TooltipProvider({ children }: TooltipProviderProps) {
  return <>{children}</>;
}

type TooltipProps = {
  children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
};

function Tooltip({ children }: TooltipProps) {
  return <>{children}</>;
}

type TooltipTriggerProps = React.ComponentProps<"span"> & {
  asChild?: boolean;
};

function TooltipTrigger({ asChild, children, ...props }: TooltipTriggerProps) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, props);
  }

  return <span {...props}>{children}</span>;
}

type TooltipContentProps = React.ComponentProps<"div">;

function TooltipContent({ className, hidden, ...props }: TooltipContentProps) {
  if (hidden) return null;

  return (
    <div
      className={cn(
        "pointer-events-none z-50 rounded-md bg-popover px-2 py-1 text-xs text-popover-foreground shadow-md",
        className,
      )}
      {...props}
    />
  );
}

export { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger };
