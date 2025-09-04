import { connectToDB } from '@utils/database';
import Prompt from '@models/prompt';
import mongoose from 'mongoose';

export const GET = async (request, { params }) => {
  try {
    await connectToDB(); // connect to the database

    const { id } = await params; // ✅ await params

    // check if id exists and is a valid ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return new Response("Invalid or missing user ID", { status: 400 });
    }

    const prompts = await Prompt.find({ creator: id }).populate('creator'); 
    // populate is a mongoose method that allows us to reference documents in other collections, like join in SQL

    return new Response(JSON.stringify(prompts), { status: 200 }); 
  } catch (error) {
    return new Response("Failed to fetch user prompts", { status: 500 });
  }
};
