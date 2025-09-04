import { connectToDB } from "@utils/database";
import Prompt from "@models/prompt";

export const POST = async (req, res) => {
    const { prompt, tag, userID } = await req.json(); // we get the prompt, tag and userID from the request body

    try {
        await connectToDB(); // connect to the database
        // we create a new prompt}       
        const newPrompt = new Prompt({ 
            creator: userID,
            prompt,
            tag
        })

        await newPrompt.save(); // we save the new prompt to the database

        return new Response(JSON.stringify(newPrompt), { status: 201 }); // we return the new prompt with a 201 status code (created)
    } catch (error) {
        return new Response("Failed to create a new prompt", { status: 500 }); // if there is an error, we return a 500 status code (server error)
    }
}

