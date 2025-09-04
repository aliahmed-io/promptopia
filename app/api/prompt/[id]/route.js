import Prompt from "@models/prompt";
import { connectToDB } from "@utils/database";

/**
 * Helper: safely resolve params which may be a promise-like in some Next.js runtimes.
 * If params is a thenable, await it; otherwise return it directly.
 */
const resolveParams = async (maybeParams) => {
  if (!maybeParams) return {};
  // if it's a thenable (has .then), await it; otherwise return as-is
  return typeof maybeParams.then === "function" ? await maybeParams : maybeParams;
};

// GET a single prompt by ID
export const GET = async (request, context) => {
    try {
        await connectToDB(); // connect to the database

        const params = await resolveParams(context?.params); // safely resolve params
        const id = params.id; // get id from resolved params

        // we find the prompt by id and populate the creator field with user data
        const prompt = await Prompt.findById(id).populate("creator");
        if (!prompt) return new Response("Prompt Not Found", { status: 404 });

        // return the prompt with a 200 status code (ok)
        return new Response(JSON.stringify(prompt), { status: 200 });
    } catch (error) {
        console.error("❌ GET error:", error); // log the exact error
        return new Response("Internal Server Error", { status: 500 });
    }
};

// PATCH / Update prompt
export const PATCH = async (request, context) => {
    try {
        await connectToDB(); // connect to the database

        const params = await resolveParams(context?.params); // safely resolve params
        const id = params.id; // get id from resolved params

        // get prompt and tag from request body
        const { prompt, tag } = await request.json();

        // Find the existing prompt by ID
        const existingPrompt = await Prompt.findById(id);

        if (!existingPrompt) {
            return new Response("Prompt not found", { status: 404 });
        }

        // Update the prompt with new data
        existingPrompt.prompt = prompt;
        existingPrompt.tag = tag;

        await existingPrompt.save();

        // respond with success
        return new Response("Successfully updated the Prompt", { status: 200 });
    } catch (error) {
        console.error("❌ PATCH error:", error); // log the exact error
        return new Response("Error Updating Prompt", { status: 500 });
    }
};

// DELETE prompt
export const DELETE = async (request, context) => {
    try {
        await connectToDB(); // connect to the database

        const params = await resolveParams(context?.params); // safely resolve params
        const id = params.id; // get id from resolved params

        // check if document exists first
        const deletedPrompt = await Prompt.findByIdAndDelete(id);

        if (!deletedPrompt) {
            return new Response("Prompt not found", { status: 404 });
        }

        // respond with success
        return new Response("Prompt deleted successfully", { status: 200 });
    } catch (error) {
        console.error("❌ DELETE error:", error); // log the exact error
        return new Response("Error deleting prompt", { status: 500 });
    }
};
