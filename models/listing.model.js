import mongoose from "mongoose";
import { type } from "os";

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        max: [150, "length of description cannot exceed 150 characters."],
        default: "NA"
    },
    userId: {
        type: String,
        required: true
    },
    availability: {
        type: Boolean,
        default: false
    },
    address: 
         {   
            buildingNo: {
                type: String,
                unique: true
            }, 
            city: {
                type: String,
                required: true
            }, 
            state: {
                type: String,
                required: true
            }
         },
    price: {
        type: Number,
        required: true
    }
}, { timestamps: true });

const listingModel = mongoose.model("listing", listingSchema);
export default listingModel;