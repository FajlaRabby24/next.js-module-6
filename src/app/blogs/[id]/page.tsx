export const dynamicParams = false;

interface Posts {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export const generateStaticParams = async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const posts = await res.json();

  return posts.slice(0, 5).map((post: Posts) => ({
    id: post.id.toLocaleString(),
  }));
};

const getPost = async (id: string) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  //   if (!res.ok) {
  //     throw new Error("Failed to fetch data");
  //   }

  return await res.json();
};

const SingleBlog = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const post = await getPost(id);
  return (
    <div>
      Single blog page: {id}
      <p>Title: {post.title}</p>
    </div>
  );
};

export default SingleBlog;
