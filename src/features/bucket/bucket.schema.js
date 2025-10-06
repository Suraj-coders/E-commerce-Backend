import mongoose from 'mongoose';
import VariableRepository from '../variables/variable.repository.js';
import Helper from '../../utilities/helper.js';

const bucketSchema = new mongoose.Schema({

    imageId: {
        type: String,
        unique: true
    },
    name: {
        type: String,
        trim: true,
        required: [true, 'Alt name is required'],
        maxlength: [100, 'Alt Name cannot exceed 100 characters']
    },
    size: {
        type: Number,
        required: [true, 'Size of the image is required'],
        max: [1 * 1024 * 1024, 'Image size must be less than 1 MB']
    },
    mimetype: {
        type: String,
        required: [true, 'Image formate is required'],
        enum: ['image/jpeg', 'image/png'],
    },
    image: Object,

    isDeleted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

bucketSchema.pre('findOne', function (next) {
    this.where({ isDeleted: false });
    next();
});

bucketSchema.pre('find', function (next) {
    this.where({ isDeleted: false });
    next();
});

bucketSchema.pre('save', async function (next) {
    try {
        if (!this.imageId) {
            const variables = await VariableRepository.details();
            this.imageId = Helper.createDocKey(variables.data.imageId);
            await VariableRepository.save({ imageId: this.imageId });
        }
        next();
    } catch (error) {
        next(error);
    }
});

const BucketModel = mongoose.model('Bucket', bucketSchema);

export default BucketModel;
