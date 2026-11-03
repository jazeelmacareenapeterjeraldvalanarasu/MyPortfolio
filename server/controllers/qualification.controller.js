import Qualification from "../models/qualification.model.js";
export const create = async (req, res) => {
  try {
    const qualification = await Qualification.create(req.body);
    res.status(201).json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const list = async (req, res) => {
  try {
    res.json(await Qualification.find());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
export const read = async (req, res) => {
  try {
    const qualification = await Qualification.findById(req.params.qualificationId);
    if (!qualification) return res.status(404).json({ message: "Qualification not found" });
    res.json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const update = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(
      req.params.qualificationId,
      req.body,
      { returnDocument: "after", runValidators: true }
    );
    if (!qualification) return res.status(404).json({ message: "Qualification not found" });
    res.json(qualification);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const remove = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndDelete(req.params.qualificationId);
    if (!qualification) return res.status(404).json({ message: "Qualification not found" });
    res.json({ message: "Qualification deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const deleteAll = async (req, res) => {
  try {
    const result = await Qualification.deleteMany({});
    res.json({ message: "All qualifications deleted", deletedCount: result.deletedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
