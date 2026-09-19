"use client"
import Image from "next/image";
import styles from "./LoadingSpinner.module.css";
import { cn } from "../_lib/utils";

type LoadingSpinnerProps = React.ComponentProps<'div'> & {
  loadingMessage: string
}

function LoadingSpinner(props: LoadingSpinnerProps) {
  const { loadingMessage = "Caricando...", className, ...others } = props
  return (
    <div className={cn(className, "h-dvh d-flex content-center justify-center w-fit mx-auto")} {...others}>
      <Image
        width={64}
        height={64}
        className={cn(styles.spinner, "mx-auto")}
        src="/imgs/tetraktys_nowriting.png"
        alt="Tetraktys loading"
      ></Image>
      <p className="pt-5">{loadingMessage}</p>
    </div>
  );
}

export default LoadingSpinner;
