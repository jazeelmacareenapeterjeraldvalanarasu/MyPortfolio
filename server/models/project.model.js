
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  firstname: {
    type: String,
    required: true
  },
  lastname: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  completion: {
    type: Date
  },
  description: {
    type: String
  },

  // Additional fields for the public portfolio design
  type: {
    type: String,
    default: "Full-stack web application"
  },
  role: {
    type: String,
    default: ""
  },
  tags: {
    type: [String],
    default: []
  },
  theme: {
    type: String,
    default: "project-dark"
  },
  image: {
    type: String,
    default: ""
  },
  accent: {
    type: String,
    default: "Project showcase"
  }

});

export default mongoose.model("Project", projectSchema);
