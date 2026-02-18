import mongoose, { Schema } from "mongoose";

const countrySchema = new Schema(
  {
    name: String,
    code: String,
  },
  { timestamps: true },
);

const Country = mongoose.model("Country", countrySchema);

export default Country;
