import mongoose, { Schema, model, models } from "mongoose";
// we import mongoose and its Schema, model, and models functions

const PromptSchema = new Schema({
    creator: {
        type: mongoose.Schema.Types.ObjectId, // ObjectId type to reference User 
        ref: 'User', // reference to the User model
        required: true,
    },
    prompt: {
        type: String,
        required: [true, 'Prompt is required'],
    },
    tag: {
        type: String,
        required: [true, 'Tag is required'],
    },
}, { timestamps: true });
// we define the schema for a Prompt

const Prompt = models.Prompt || model("Prompt", PromptSchema);

export default Prompt;