import listing from "../models/listing.model.js"

export const createList = async (req, res) => {
    if(!req.user)
    {
        return res.status(401).json({
            message: "No token provided"
        })
    }
    const { title, description, userId, availability, address, price} = req.body;
    try {
        const building = address.buildingNo;
        const findListing = await listing.findOne({"address.buildingNo": building });
        if(findListing)
        {
            return res.status(400).json({
                message: "Already listed"
            })
        }
        const createListing = await listing.create({ userId, title, description, availability, address, price });
        if(!createListing)
        {
            return res.status(400).json({
                message: "Please try again."
            })
        }
        res.status(201).json({
            data: createListing,
            message: "Listing created successfully."
        })
    } catch (error) {
        res.status(500).json({
            message: error,
            stack: error.stack
        })
    }
}