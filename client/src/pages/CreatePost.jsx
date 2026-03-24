import React from "react";
import ImageUpload from "../components/ImageUpload.jsx";

const CreatePost = () => {
  const handleUpload = (formData) => {
    // 🔥 MUST log only file object
    const file = formData.get("image");
    console.log(file);
  };

  return (
    <div>
      <h2>Create Post</h2>
      <ImageUpload onUpload={handleUpload} />
    </div>
  );
};

export default CreatePost;