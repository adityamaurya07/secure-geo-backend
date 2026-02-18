import Country from "../models/country.js";
import District from "../models/district.js";
import State from "../models/state.js";

import { decryptRSA } from "../utils/rsa.js";

export const createCountry = async (req, res) => {
  try {
    const decrypted = decryptRSA(req.body.encryptedData);

    const decryptedData = JSON.parse(decrypted);

    const { name, code } = decryptedData;
    if (!name || !code) {
      return res.status(400).json({
        message: "Name and Code are required",
      });
    }
    const country = await Country.create({
      name,
      code,
    });

    res.status(201).json({
      message: "Country created successfully",
      data: country,
    });
  } catch (error) {
    console.log("Error:", error.message);

    res.status(500).json({
      message: "Failed to create country",
    });
  }
};
export const getCountries = async (req, res) => {
  const countries = await Country.find();
  res.json(countries);
};

export const deleteCountry = async (req, res) => {
  const countryId = req.params.id;

  const states = await State.find({ countryId });

  const stateIds = states.map((s) => s._id);

  await District.deleteMany({ stateId: { $in: stateIds } });

  await State.deleteMany({ countryId });

  await Country.findByIdAndDelete(countryId);

  res.json({ message: "Country and related data deleted" });
};

export const updateCountry = async (req, res) => {
  try {
    const countryId = req.params.id;

    const decrypted = decryptRSA(req.body.encryptedData);
    const decryptedData = JSON.parse(decrypted);

    const { name, code } = decryptedData;

    if (!name || !code) {
      return res.status(400).json({
        message: "Name and Code are required",
      });
    }

    const updatedCountry = await Country.findByIdAndUpdate(
      countryId,
      { name, code },
      { new: true },
    );

    if (!updatedCountry) {
      return res.status(404).json({
        message: "Country not found",
      });
    }

    res.status(200).json({
      message: "Country updated successfully",
      data: updatedCountry,
    });
  } catch (error) {
    console.log("Error:", error.message);

    res.status(500).json({
      message: "Failed to update country",
    });
  }
};
