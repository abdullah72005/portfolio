import Image from "next/image";
import picture from "@/public/logo.png";

/** The whole profile picture, uncropped, like on GitHub. */
export function Logo({ size }: { size: number | string }) {
  return (
    <Image
      src={picture}
      alt=""
      unoptimized
      style={{ width: size, height: size, borderRadius: "50%", opacity: 0.75 }}
    />
  );
}
