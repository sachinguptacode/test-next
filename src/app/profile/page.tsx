"use client";

import Link from "next/link";

const Page = () => {
  const users = [
    { id: 1, user: "ravi", image: "/home-image.jpg" },
    { id: 2, user: "manish", image: "/home-image.jpg" },
    { id: 3, user: "sachin", image: "/home-image.jpg" },
  ];

  return (
    <div>
      <h1>All Users</h1>
      <ul>
        {users.map((item) => (
          <li key={item.id}>
            <Link
              href={{
                pathname: `/profile/${item.user}`,
                query: { id: item.id, image: item.image },
              }}
            >
              {item.user}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Page;
