import {connectToDB} from '@utils/database';
import Prompt from '@models/prompt';

export const GET = async (request) => {
    try {
        await connectToDB(); // connect to the database
        const prompts = await Prompt.find({}).populate('creator'); // we get all prompts from the database and populate the creator field with user data
// populate is a mongoose method that allows us to reference documents in other collections, like join in SQL
        return new Response(JSON.stringify(prompts), { status: 200 }); // we return the prompts with a 200 status code (ok)
    } catch (error) {
        return new Response("Failed to fetch all prompts", { status: 500 }); // if there is an error, we return a 500 status code (server error)
    }
}