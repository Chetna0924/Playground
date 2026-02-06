import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  links: String
});

const ProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  education: String,
  skills: [String],
  projects: [ProjectSchema],
  links: {
    github: String,
    linkedin: String,
    portfolio: String
  }
});

export default mongoose.model("Profile", ProfileSchema);
