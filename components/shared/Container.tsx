import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px]", className)}
      style={{ paddingLeft: "max(5vw, 20px)", paddingRight: "max(5vw, 20px)" }}
    >
      {children}
    </div>
  );
}
