import mongoose from 'mongoose';

const attributeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Attribute name is required'],
        unique: true,
        trim: true,
        minlength: [2, 'Attribute name must be at least 2 characters long'],
        maxlength: [50, 'Attribute name cannot exceed 50 characters'],
    },
    values: {
        type: [String],
        required: [true, 'Attribute values are required'],
    },
    status: {
        type: Number,
        enum: [0, 1],
        default: 1
    }

}, { timestamps: true });

const AttributeModel = mongoose.model('Attribute', attributeSchema);
export default AttributeModel;
