import { useRouter } from "next/navigation";

export const useHome = () => {
  const router = useRouter();

  const handleStart = () => {
    router.push("/capture");
  };

  return {
    handleStart,
  };
};
