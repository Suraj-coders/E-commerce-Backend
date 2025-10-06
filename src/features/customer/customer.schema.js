import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Customer name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters long'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Customer email is required'],
        unique: [true, 'Email address already regitered'],
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters long'],
    },
    phone: {
        type: String,
        unique: [true, 'Phone numberalready regitered'],
        required: [true, 'Phone number is required'],
        match: [/^\d{10,15}$/, 'Please enter a valid phone number']
    },
    profileImage: {
        type: String,
        default: '',
        match: [/^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg))$/, 'Please enter a valid image URL']
    },
    addresses: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Address' // References the Address schema
        }
    ],
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart', // References the Cart schema
        default: null
    },
    wishlist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Wishlist', // References the Wishlist schema
        default: null
    },
    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order' // References the Orders schema
        }
    ],
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Review' // References the Reviews schema
        }
    ],
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Suspended'],
        default: 'Inactive'
    }
}, { timestamps: true });

// Pre-save hook to hash the password before saving it
customerSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next(); // Skip hashing if the password is not modified
    }
    try {
        // Hash the password with a salt
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next(); // Proceed to save the document
    } catch (err) {
        next(err); // Pass errors to the next middleware
    }
});
const CustomerModel = mongoose.model('Customer', customerSchema);
export default CustomerModel;
