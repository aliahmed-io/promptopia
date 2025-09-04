"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react"


import Profile from "@components/Profile";

const UserProfile = () => {
  const router = useRouter();
  const { id } = useParams(); // get dynamic user id from the URL
  const { data: session } = useSession() // get logged-in user


  const [Posts, setPosts] = useState([]);
  const [username, setUsername] = useState(""); // store the username

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${id}`); // fetch user data
        const data = await res.json();

        if (session?.user?.id === id) {
          setUsername("My")
        } else {
          setUsername(data.username)  // set username
        }
      } catch (error) {
        console.log(error);
        setUsername("User"); // fallback if something fails
      }
    };

    const fetchPosts = async () => {
      try {
        const response = await fetch(`/api/users/${id}/posts`);
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.log(error);
      }
    };

    if (id) {
      fetchUser();
      fetchPosts();
    }
  }, [id]);

  const handleEdit = (post) => {
    router.push(`/update-prompt?id=${post._id}`);
    // navigate to the update page of the specific prompt
  };

  const handleDelete = async (post) => {
    const hasConfirmed = confirm( 
      // built-in js function to show a confirmation dialog
      "Are you sure you want to delete this prompt?"
    );

    if (hasConfirmed) {
      try {
        await fetch(`/api/prompt/${post._id.toString()}`, {
          method: "DELETE",
        });

        const filteredPosts = Posts.filter((p) => p._id !== post._id);
        // update state after deletion
        setPosts(filteredPosts);
      } catch (error) {
        console.log(error); // log any errors
      }
    }
  };

  return (
    <Profile
      name={username || "User"} // show the fetched username
      desc="Welcome to this user’s profile page. Explore their exceptional prompts and creativity."
      data={Posts}
      handleEdit={handleEdit}
      handleDelete={handleDelete}
    />
  );
};

export default UserProfile;
