import District from "../models/district.js";
import { decryptRSA } from "../utils/rsa.js";

export const createDistrict = async (req, res) => {
  try {
    const decrypted = decryptRSA(req.body.encryptedData);

    const { name, stateId } = JSON.parse(decrypted);
    if (!name || !stateId) {
      return res.status(400).json({ message: "Name and stateId are required" });
    }

    const district = await District.create({ name, stateId });

    res.status(201).json(district);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDistricts = async (req, res) => {
  try {
    const { stateId } = req.query;

    const filter = stateId ? { stateId } : {};

    const districts = await District.find(filter).populate({
      path: "stateId",
      populate: {
        path: "countryId",
      },
    });

    res.json(districts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDistrictById = async (req, res) => {
  try {
    const district = await District.findById(req.params.id).populate("stateId");

    if (!district) {
      return res.status(404).json({ message: "District not found" });
    }

    res.json(district);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDistrict = async (req, res) => {
  try {
    const districtId = req.params.id;

    const decrypted = decryptRSA(req.body.encryptedData);
    const { name, stateId } = JSON.parse(decrypted);

    if (!name || !stateId) {
      return res.status(400).json({
        message: "Name and State are required",
      });
    }

    const updatedDistrict = await District.findByIdAndUpdate(
      districtId,
      { name, stateId },
      { new: true },
    ).populate({
      path: "stateId",
      populate: { path: "countryId" },
    });

    if (!updatedDistrict) {
      return res.status(404).json({
        message: "District not found",
      });
    }

    res.status(200).json({
      message: "District updated successfully",
      data: updatedDistrict,
    });
  } catch (error) {
    console.log("Update District Error:", error.message);

    res.status(500).json({
      message: "Failed to update district",
    });
  }
};

export const deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByIdAndDelete(req.params.id);

    if (!district) {
      return res.status(404).json({ message: "District not found" });
    }

    res.json({ message: "District deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
