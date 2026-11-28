
import mongoose from "mongoose";

const qualificationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  college: {
    type: String,
    required: true,
    trim: true
  },
  period: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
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
  gpa: {
    type: String,
    default: ""
  }
});

export default mongoose.model("Qualification", qualificationSchema);
