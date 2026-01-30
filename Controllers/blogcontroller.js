const Blog = require('../Schema/blogschema')


exports.createPost = async (req, res) => {
  try {
    const newPost = new Blog(req.body);
    const savedPost = await newPost.save()
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}


exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Blog.find()
    res.status(200).json(posts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
};


exports.getPostById = async (req, res) => {
  try {
    const post = await Blog.findById(req.params.id)
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}


exports.updatePost = async (req, res) => {
  try {
    const updatedPost = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    )
    res.status(200).json(updatedPost)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}


exports.deletePost = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Post deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
