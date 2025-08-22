import { useEffect, useState } from "react";

const ScrollIndicator = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);
    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  function handleScrollPercentage() {
    const scrollAmount = document.documentElement.scrollTop;
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    setScrollPercentage((scrollAmount / height) * 100);
  }

  return (
    <div className="fixed top-0 left-0 w-full h-2 bg-gray-200 z-50">
      <div
        className="h-full bg-blue-500 transition-all duration-150"
        style={{ width: `${scrollPercentage}%` }}
      />
      <div className="absolute top-2 right-4 text-sm text-gray-700 bg-white px-2 py-1 rounded shadow">
        {Math.round(scrollPercentage)}%
      </div>
    </div>
  );
};

export default ScrollIndicator;
