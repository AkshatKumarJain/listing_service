import listing from "../models/listing.model.js";

export const getList = async (_, res) => {
    try {
        const findListing = await listing.find({});
        res.status(200).json({
            data: findListing,
            message: "data retrieval successful"
        })
    } catch (error) {
        res.status(500).json({
            message: error,
            stack: error.stack
        })
    }
}