
import Qualification from "../models/qualification.model.js";

// Fields accepted from the Admin Education form
const getQualificationData = (body) => ({
  title: body.title,
  college: body.college,
  period: body.period,
  country: body.country,
  email: body.email,
  completion: body.completion || null,
  description: body.description || "",
  gpa: body.gpa || ""
});

// CREATE qualification
export const create = async (req, res) => {
  try {
    const qualification = await Qualification.create(
      getQualificationData(req.body)
    );

    res.status(201).json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET all qualifications
export const list = async (req, res) => {
  try {
    const qualifications = await Qualification.find().sort({
      completion: -1
    });

    res.json(qualifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET one qualification
export const read = async (req, res) => {
  try {
    const qualification = await Qualification.findById(
      req.params.qualificationId
    );

    if (!qualification) {
      return res.status(404).json({
        message: "Qualification not found"
      });
    }

    res.json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// UPDATE qualification
export const update = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(
      req.params.qualificationId,
      { $set: getQualificationData(req.body) },
      {
        new: true,
        runValidators: true
      }
    );

    if (!qualification) {
      return res.status(404).json({
        message: "Qualification not found"
      });
    }

    res.json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE one qualification
export const remove = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndDelete(
      req.params.qualificationId
    );

    if (!qualification) {
      return res.status(404).json({
        message: "Qualification not found"
      });
    }

    res.json({
      message: "Qualification deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE all qualifications
export const deleteAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});

    res.json({
      message: "All qualifications deleted",
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
