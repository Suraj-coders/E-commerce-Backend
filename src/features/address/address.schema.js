import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer'
    },
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    },
    address: {
        type: String,
        required: [true, 'Address is required']
    },
    city: {
        type: String,
        required: [true, 'City is required']
    },
    state: {
        type: String,
        required: [true, 'State is required']
    },
    pinCode: {
        type: String,
        required: [true, 'Pin code is required'],
        match: [/^\d{6}$/, 'Please enter a valid pin code']
    },
    country: {
        type: String,
        required: [true, 'Country is required']
    },
    isDefault: {
        type: Boolean,
        default: false // Mark if this is the default address
    },
    label: {
        type: String,
        default: 'Home', // Label for the address (e.g., Home, Work)
    }
}, { timestamps: true });

const AddressModel = mongoose.model('Address', addressSchema);
export default AddressModel;
