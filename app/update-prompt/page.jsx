'use client';

import {useEffect, useState} from 'react'
import { useRouter, useSearchParams } from 'next/navigation';
import  Form  from '@components/Form';

const UpdatePrompt = () => {

    const router = useRouter(); // to redirect the user to another page
    const searchParams = useSearchParams(); // to get the id from the url
    const promptId = searchParams.get('id'); // get the id from the url
    const [submitting, setIsSubmitting] = useState(false); // to disable the submit button while submitting
    const [post, setPost] = useState({ // to store the prompt and tag
        prompt: '',
        tag: ''
    });

    useEffect(() => {
        const getPromptDetails = async () => {
            const response = await fetch(`/api/prompt/${promptId}`); // fetch the prompt details from the api
            const data = await response.json();

            setPost({
                prompt: data.prompt,
                tag: data.tag,
            });
        };

        if (promptId) getPromptDetails(); // fetch the prompt details if we have a promptId
  }, [promptId]);; // run the function when the promptId changes
        


    const updatePrompt = async (e) => { // function to update the prompt
    e.preventDefault(); // to prevent the default behavior of the form (which is to refresh the page)
    setIsSubmitting(true); // to disable the submit button while submitting

    if (!promptId) return alert("Missing PromptId!"); // if we don't have a promptId, we can't update the prompt

    try {
      const response = await fetch(`/api/prompt/${promptId}`, { // we send a patch request to the api/prompt/:id route
        method: "PATCH", // we use the patch method to update the prompt
        body: JSON.stringify({
          prompt: post.prompt,
          tag: post.tag,
        }),
      });

      if (response.ok) {
        router.push("/"); // redirect to home page
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form 
        type="Edit" 
        post={post}
        setPost={setPost}
        submitting={submitting}
        handleSubmit={updatePrompt}
    />
  )
}

export default UpdatePrompt