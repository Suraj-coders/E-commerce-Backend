import mongoose, { mongo } from 'mongoose';

const cartSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: [true, 'Customer ID is required'],
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    variant: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Variant'
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity must be at least 1']
    }
}, { timestamps: true });

const CartModel = mongoose.model('Cart', cartSchema);
export default CartModel;
