import RecommendedProducts from "@/app/components/RecommendedProducts";
import Reviews from "@/app/components/Reviews";
import { Suspense } from "react";

interface ProductProps {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const getProduct = async (id: string) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "no-store",
  });
  return res.json();
};

const ProductDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const product: ProductProps = await getProduct(id);
  return (
    <div>
      <h1 className="mb-2">Product Details page</h1>
      <p className="mb-2">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo
        fugiat ex aut, doloremque molestiae sapiente tenetur est esse delectus
        impedit corporis reprehenderit ea nam asperiores praesentium. Explicabo
        porro beatae nisi?
      </p>
      <div className="mb-2">
        Product Details:
        <p>Title: {product.title}</p>
        <p>Body: {product.body}</p>
      </div>
      <Suspense fallback={<p>Recommend product Loading....</p>}>
        <RecommendedProducts />
      </Suspense>
      <Suspense fallback={<p>Reviews product Loading....</p>}>
        <Reviews />
      </Suspense>
    </div>
  );
};

export default ProductDetails;
