"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type HighlightProps = React.ComponentProps<"div"> & {
  containerClassName?: string;
  enabled?: boolean;
  hover?: boolean;
  controlledItems?: boolean;
  mode?: "parent" | "child";
  transition?: unknown;
  forceUpdateBounds?: boolean;
};

function Highlight({
  children,
  containerClassName,
  className,
  enabled: _enabled,
  hover: _hover,
  controlledItems: _controlledItems,
  mode: _mode,
  transition: _transition,
  forceUpdateBounds: _forceUpdateBounds,
  ...props
}: HighlightProps) {
  return (
    <div className={cn(containerClassName, className)} {...props}>
      {children}
    </div>
  );
}

type HighlightItemProps = {
  children: React.ReactNode;
  activeClassName?: string;
  className?: string;
};

function HighlightItem({
  children,
  activeClassName,
  className,
}: HighlightItemProps) {
  if (React.isValidElement<{ className?: string }>(children)) {
    return React.cloneElement(children, {
      className: cn(children.props.className, className, activeClassName),
    });
  }

  return <span className={cn(className, activeClassName)}>{children}</span>;
}

export { Highlight, HighlightItem };
