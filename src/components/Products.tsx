import { useEffect, useState } from "react";
import ScrollIndicator from "./ScrollIndicator";

interface ScrollIndicatorProps {
  url: string;
}

interface data {
  id: number;
  title: string;
}

const Products = ({ url }: ScrollIndicatorProps) => {
  const [data, setData] = useState<data[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(url);
        const data = await response.json();
        if (data && data.products && data.products.length > 0) {
          console.log(data.products);
          setData(data.products);
        }
      } catch (err) {
        console.log(err);
        if (err instanceof Error) {
          setErrorMessage(err.message);
        } else {
          setErrorMessage("An unknown error occurred");
        }
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [url]);

  return (
    <div>
      <h1>Custom Scroll Indicator</h1>
      {data.length > 0 && <ScrollIndicator />}
      {isLoading && <h1>Loading. . .</h1>}
      {errorMessage && <h1>{errorMessage}</h1>}
      <ul>
        {data.map((el) => (
          <li key={el.id}>{el.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
