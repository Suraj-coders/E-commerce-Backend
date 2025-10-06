import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    }

}, { timestamps: true });

const WishlistModel = mongoose.model('Wishlist', wishlistSchema);
export default WishlistModel;
