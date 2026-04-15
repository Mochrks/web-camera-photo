import { useState } from "react";

export const useChooseFilterCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  const applyColorChange = () => {
    setIsOpen(false);
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return {
    isOpen,
    applyColorChange,
    toggleOpen,
  };
};
