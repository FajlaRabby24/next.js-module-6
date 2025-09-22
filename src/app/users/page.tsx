import { getSecretKey } from "@/lib/server-utils";
import UserCard from "./UserCard";

interface User {
  id: number;
  name: string;
  email: string;
}

const fetchUsers = async (): Promise<User[]> => {
  return new Promise((res) => {
    setTimeout(() => {
      res([
        { id: 2, name: "fajla", email: "fajlarabbyla24@gmail.com" },
        { id: 3, name: "pariha", email: "pariha@gmail.com" },
        { id: 4, name: "paija", email: "paija@gmail.com" },
        { id: 1, name: "elma", email: "elma24@gmail.com" },
      ]);
    }, 1000);
  });
};

const UsersPage = async () => {
  const users = await fetchUsers();
  const apiKey = await getSecretKey();
  console.log(apiKey);

  return (
    <div className="min-h-screen max-w-6xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-5 text-center">Our User lists: </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <UserCard user={user} key={user.id} />
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
