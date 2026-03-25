import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, coverImage } = req.body;

    const post = new Post({
      title,
      content,
      coverImage, // ✅ store Cloudinary URL
      user: req.user?.id,
    });

    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Post creation failed" });
  }
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
};