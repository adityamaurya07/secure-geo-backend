import mongoose from "mongoose";

const districtSchema = new mongoose.Schema(
  {
    name: String,
    stateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
    },
  },
  { timestamps: true },
);

const District = mongoose.model("District", districtSchema);
export default District;
