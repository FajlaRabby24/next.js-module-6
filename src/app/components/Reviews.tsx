const Reviews = async () => {
  await new Promise((res) => setTimeout(res, 4000));

  const res = await fetch(`https://jsonplaceholder.typicode.com/comments`, {
    cache: "no-store",
  });
  const reviews = await res.json();
  return <div>Reviews Products: {reviews.length}</div>;
};

export default Reviews;
