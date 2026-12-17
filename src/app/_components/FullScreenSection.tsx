import { PropsWithChildren } from "react";
import { cn } from "../_lib/utils";

type FullScreenSectionProps = PropsWithChildren<
  React.ComponentProps<"section">
>;

export default function FullScreenSection(props: FullScreenSectionProps) {
  const { className, children, ...otherProps } = props;
  return (
    <section
      className={cn("min-h-dvh flex flex-col", className ?? "")}
      {...otherProps}
    >
      { children }
    </section>
  );
}
