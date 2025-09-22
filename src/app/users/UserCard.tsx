"use client";

import { getSecretKey } from "@/lib/server-utils";
import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  const [likes, setLikes] = useState(0);
  const apiKey = getSecretKey();
  console.log(apiKey);
  // console.log(process.env.My_SECRET, process.env.NEXT_PUBLIC_ANALYTICS_ID);
  return (
    <div className="card card-border bg-base-100 ">
      <div className="card-body">
        <h2 className="card-title">{user.name}</h2>
        <p>{user.email}</p>
        <p>{likes} likes</p>
        <div className="card-actions justify-end">
          <button
            onClick={() => setLikes((prev) => prev + 1)}
            className="btn btn-primary"
          >
            👍
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
