interface CommentsProps {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
}

const Comments = async ({ postId }: { postId: string }) => {
  //   await new Promise((res) => setTimeout(res, 3000));
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
  );
  const comments = await res.json();
  return (
    <div className="space-y-2 mt-4">
      {comments?.map((comment: CommentsProps) => (
        <div key={comment.id} className="border-b pb-2">
          <p>{comment.name}</p>
          <p>{comment.body}</p>
        </div>
      ))}
    </div>
  );
};

export default Comments;

// ("use client");

// const Comments = ({ postId }: { postId: string }) => {
//   const comments = use(
//     fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`).then(
//       (res) => res.json()
//     )
//   );
//   return (
//     <div className="space-y-2 mt-4">
//       {comments?.map((comment: CommentsProps) => (
//         <div key={comment.id} className="border-b pb-2">
//           <p>{comment.name}</p>
//           <p>{comment.body}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Comments;
