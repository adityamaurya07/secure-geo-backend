import State from "../models/state.js";
import { decryptRSA } from "../utils/rsa.js";

export const createState = async (req, res) => {
  try {
    const decrypted = decryptRSA(req.body.encryptedData);

    const { name, countryId } = JSON.parse(decrypted);

    const state = await State.create({ name, countryId });

    res.status(201).json(state);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStates = async (req, res) => {
  try {
    const { countryId } = req.query;

    const filter = countryId ? { countryId } : {};

    const states = await State.find(filter).populate("countryId");

    res.json(states);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateState = async (req, res) => {
  try {
    const stateId = req.params.id;
    const decrypted = decryptRSA(req.body.encryptedData);
    const { name, countryId } = JSON.parse(decrypted);
    if (!name || !countryId) {
      return res.status(400).json({
        message: "Name and Country are required",
      });
    }

    const updatedState = await State.findByIdAndUpdate(
      stateId,
      { name, countryId },
      { new: true },
    ).populate("countryId");

    if (!updatedState) {
      return res.status(404).json({
        message: "State not found",
      });
    }

    res.status(200).json({
      message: "State updated successfully",
      data: updatedState,
    });
  } catch (error) {
    console.log("Update Error:", error.message);

    res.status(500).json({
      message: "Failed to update state",
    });
  }
};

export const deleteState = async (req, res) => {
  try {
    await State.findByIdAndDelete(req.params.id);
    res.json({ message: "State deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
