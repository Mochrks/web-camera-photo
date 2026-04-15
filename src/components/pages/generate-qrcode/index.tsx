"use client";

import { useGenerateQRCode } from "./generate-qrcode-hook";
import { GenerateQRCodeUI } from "./generate-qrcode-ui";

/**
 * GenerateQRCode Page Component
 * Refactored to separate Logic (Hook) and UI (Presentation).
 */
const GenerateQRCode = () => {
  const logic = useGenerateQRCode();
  return <GenerateQRCodeUI {...logic} />;
};

export default GenerateQRCode;
