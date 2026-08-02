import Address from "../models/address.model.js";

export const addAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, address, city, state, pin } = req.body;

        if (!name || !address || !city || !state || !pin) {
            return res.status(400).json({ msg: "All fields are required" });
        }

        const newAddress = new Address({
            user: userId,
            name,
            address,
            city,
            state,
            pin
        })

        await newAddress.save();

        res.status(201).json({ msg: "Address added successfully", address: newAddress });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
}

export const getAddresses = async (req, res) => {
    try {
        const userId = req.user.id;
        const addresses = await Address.find({ user: userId });
        res.status(200).json({ addresses });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
}

export const updateAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { addressId, name, address, city, state, pin } = req.body;

        if (!addressId || !name || !address || !city || !state || !pin) {
            return res.status(400).json({ msg: "All fields are required" });
        }

        const updatedAddress = await Address.findByIdAndUpdate(addressId, {
            name,
            address,
            city,
            state,
            pin
        }, { new: true });

        res.status(200).json({ msg: "Address updated successfully", address: updatedAddress });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
}

export const deleteAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { addressId } = req.body;

        if (!addressId) {
            return res.status(400).json({ msg: "Address ID is required" });
        }

        const deletedAddress = await Address.findByIdAndDelete(addressId);

        res.status(200).json({ msg: "Address deleted successfully", address: deletedAddress });
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Server error" });
    }
}   