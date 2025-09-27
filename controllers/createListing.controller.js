import listing from "../models/listing.model.js"

export const createList = async (req, res) => {
    if(!req.user)
    {
        return res.status(401).json({
            message: "You need to login first"
        })
    }
    const { title, description, availability, address, price} = req.body;
    try {
        const building = address.buildingNo;
        const findListing = await listing.findOne({"address.buildingNo": building });
        if(findListing)
        {
            return res.status(400).json({
                message: "Already listed"
            })
        }
        const createListing = await listing.create({ userId: req.user.userId, title, description, availability, address, price });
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



export const deleteListing = async (req, res) => {
    if(!req.user)
    {
        return res.status(401).json({
            message: "You need to login first!"
        })
    }
    try {
    const { listingId } = req.body;
    const findListing = await listing.findById(listingId);
    
    if(!findListing)
    {
        return res.status(400).json({
            message: "No such place exists."
        })
    } 

    if(findListing.userId!==req.user.userId)
    {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
    
    const deletedListing = await listing.deleteMany({_id: findListing._id});
    if(!deletedListing)
    {
        return res.status(400).json({
            message: "Please try again"
        })
    }
    res.status(200).json({
        data: deletedListing,
        message: "listing deletion successful"
    })
    } catch (error) {
       res.status(500).json({
        message: error,
        stack: error.stack
       }) 
    }
}