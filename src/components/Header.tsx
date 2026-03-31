import React from "react";
import { ZestiiLogo } from "@/components/ZestiiLogo";

type Props = {};

export default function Header({}: Props) {
  return (
    <header className="-mb-28 flex justify-center py-4">
      <ZestiiLogo className="z-10 h-20 cursor-pointer text-red-600" />
    </header>
  );
}
