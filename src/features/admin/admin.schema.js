import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Admin name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [8, 'Password must be at least 8 characters long'],
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        match: [/^\d{10,15}$/, 'Please enter a valid phone number']
    },
    profileImage: {
        type: String, // URL to the profile picture
        default: null,
        match: [/^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg))$/, 'Please enter a valid image URL'] // Validates image URLs
    },
    lastLogin: {
        type: Date, // Tracks the last login time
        default: null
    },
    isActive: {
        type: Boolean,
        default: true, // Indicates if the admin account is active
        required: true
    }
}, { timestamps: true });

// Pre-save hook to hash the password before saving it
adminSchema.pre('save', async function (next) {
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

const AdminModel = mongoose.model('Admin', adminSchema);
export default AdminModel;
