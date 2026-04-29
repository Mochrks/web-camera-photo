"use client";

import { usePackage } from "./package-hook";
import { PackageUI } from "./package-ui";

export function Package() {
  const hookProps = usePackage();
  return <PackageUI {...hookProps} />;
}
