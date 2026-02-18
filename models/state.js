import mongoose, { Schema } from "mongoose";

const stateSchema = new Schema(
  {
    name: String,
    countryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
    },
  },
  { timestamps: true },
);

const State = mongoose.model("State", stateSchema);

export default State;
