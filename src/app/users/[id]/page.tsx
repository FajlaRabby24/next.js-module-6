import axios from "axios";

const fetchUserById = async (id: string) => {
  const res = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  return res.data;
};

const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const user = await fetchUserById(id);
  console.log(user);
  return <div>user: {user.name}</div>;
};

export default UserDetails;
