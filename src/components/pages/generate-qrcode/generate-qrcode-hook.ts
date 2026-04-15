import { useState } from "react";

export const useGenerateQRCode = () => {
  const [inputValue, setInputValue] = useState("");
  const [showQRCode, setShowQRCode] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);

  const handleGenerate = () => {
    if (inputValue.trim() === "") {
      setAlertVisible(true);
    } else {
      setShowQRCode(true);
      setAlertVisible(false);
    }
  };

  return {
    inputValue,
    setInputValue,
    showQRCode,
    alertVisible,
    handleGenerate,
  };
};
