const RecommendedProducts = async () => {
  await new Promise((res) => setTimeout(res, 3000));
  const res = await fetch(`https://jsonplaceholder.typicode.com/users`, {
    cache: "no-store",
  });
  const recommendedProducts = await res.json();
  return <div>Recommend Products: {recommendedProducts.length}</div>;
};

export default RecommendedProducts;
