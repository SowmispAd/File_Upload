import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  content: String,

  coverImage: {
    type: String,
    default: null, // ✅ IMPORTANT
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

export default mongoose.model("Post", postSchema);