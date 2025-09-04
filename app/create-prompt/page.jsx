'use client';

import {useState} from 'react'
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

import  Form  from '@components/Form';

const createPrompt = () => {
    const router = useRouter(); // to redirect the user to another page
    const { data: session } = useSession(); // to get the user session
    const [submitting, useSubmitting] = useState(false); // to disable the submit button while submitting
    const [post, setPost] = useState({ // to store the prompt and tag
        prompt: '',
        tag: ''
    });

    const createPrompt = async (e) => {
        e.preventDefault(); // to prevent the default behavior of the form (which is to refresh the page)
        useSubmitting(true); // to disable the submit button while submitting

        try {
            const response = await fetch('/api/prompt/new', { // we send a post request to the api/prompt/new route
                method: 'POST',
                body: JSON.stringify({
                    prompt: post.prompt,
                    tag: post.tag,
                    userID: session?.user.id // we get the user id from the session
                })
            });
            if (response.ok) { // if the response is ok, we redirect the user to the home page
                router.push('/'); // redirect to home page
            }
        } catch (error) {
            console.log(error);
        } finally {
            useSubmitting(false); // to enable the submit button after submitting
        }

    }

  return (
    <Form 
        type="Create" 
        post={post}
        setPost={setPost}
        submitting={submitting}
        handleSubmit={createPrompt}
    />
  )
}

export default createPrompt