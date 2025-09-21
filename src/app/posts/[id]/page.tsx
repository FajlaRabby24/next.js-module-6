import { Suspense } from "react";
import Comments from "./Comments";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const getPost = async (id: string): Promise<Post> => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
};

const PostPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const post = await getPost(id);
  console.log(post);
  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <h1 className="text-xl font-bold mb-3">Post Details</h1>
      <h2 className="capitalize font-semibold">Post: {post.title}</h2>
      <p>{post.body}</p>
      <h3 className="text-lg font-semibold text-blue-500 underline underline-offset-4">
        Comments
      </h3>
      <Suspense fallback={<p>Loading comments...</p>}>
        <Comments postId={id} />
      </Suspense>
    </div>
  );
};

export default PostPage;
