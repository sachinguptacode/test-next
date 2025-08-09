"use client";
import { use } from "react";
import { useRouter } from "next/navigation";
const Page = ({
  params,
  searchParams,
}: {
  params: Promise<{ user: string }>;
  searchParams: Promise<{ id?: string; image?: string }>;
}) => {
  const { user } = use(params);
  const { id, image } = use(searchParams);
  console.log(image);
  const navigate = useRouter();

  return (
    <div>
      <h1>Welcome {user}</h1>
      <p>User ID: {id}</p>
      <img src={image} width={400} height={400} alt="image" />
      <button onClick={() => navigate.push('/profile')}>About page</button>
    </div>
  );
};

export default Page;
