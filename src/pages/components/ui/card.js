import React from "react";
import clsx from "clsx"; // optional: for merging class names

export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={clsx(
        "rounded-xl border bg-white text-black shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className = "", children, ...props }) {
  return (
    <div
      className={clsx("p-4 border-b border-gray-200", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ className = "", children, ...props }) {
  return (
    <h3 className={clsx("text-lg font-semibold", className)} {...props}>
      {children}
    </h3>
  );
}

export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={clsx("p-4", className)} {...props}>
      {children}
    </div>
  );
}
