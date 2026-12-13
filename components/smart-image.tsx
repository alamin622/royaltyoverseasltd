"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** next/image with a shimmering skeleton until the picture has loaded. */
export function SmartImage({ className, wrapperClassName, onLoad, ...props }: ImageProps & { wrapperClassName?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {!loaded && <div aria-hidden className="skeleton absolute inset-0" />}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props */}
      <Image
        {...props}
        className={cn("transition-all duration-700", loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm", className)}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
      />
    </div>
  );
}
