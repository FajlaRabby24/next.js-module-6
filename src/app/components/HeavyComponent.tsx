"use client";

import { useEffect, useState } from "react";

const HeavyComponent = () => {
  const [data, setData] = useState<string | null>(null);
  useEffect(() => {
    console.log("Heavy component");
    setTimeout(() => {
      setData("Data from heavy client module");
    }, 1500);
  }, []);
  return (
    <div className="p-6 bg-purple-100 dark:bg-purple-800 rounded-lg text-purple-800 dark:text-purple-100">
      <h1 className="text-xl font-semibold mb-3">
        Dynamically Loaded cient Module
      </h1>
      {data ? <p>{data}</p> : <p>loading heavy client side content...</p>}
      <p className="mt-2">This si a module which is loaded only when need</p>
    </div>
  );
};

export default HeavyComponent;
