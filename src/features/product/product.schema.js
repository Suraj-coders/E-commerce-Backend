import mongoose from 'mongoose';
import Helper from '../../utilities/helper.js';
import VariableRepository from '../variables/variable.repository.js';
import CategoryRepository from '../category/category.repository.js';
import BucketRepository from '../bucket/bucket.repository.js';

const productSchema = new mongoose.Schema({

    productId: {
        type: String,
        unique: true
    },
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [100, 'Product name cannot exceed 100 characters'],
        minlength: [3, 'Product name must be at least 3 characters long']
    },
    shortDescription: {
        type: String,
        trim: true,
        required: [true, 'Product short description is required'],
        maxlength: [500, 'Short description cannot exceed 500 characters'],
        minlength: [100, 'Short description must be at least 100 characters long']
    },
    longDescription: {
        type: String,
        required: [true, 'Product long description is required'],
        maxlength: [2000, 'Long description cannot exceed 2000 characters'],
        minlength: [100, 'Long description must be at least 100 characters long'],
        trim: true
    },
    basePrice: {
        type: Number,
        min: [0, 'Base proce can not be less than 0'],
        default: 0,
    },

    images: {
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Bucket',
                validate: {
                    validator: async function (value) {
                        if (!mongoose.Types.ObjectId.isValid(value)) { throw new Error('Invalid image ID') }
                        const { data } = await BucketRepository.details({ _id: value });
                        if (!data) { throw new Error('One of the image does not exist') }
                        return true;
                    }
                }
            }
        ]
    },

    subCategories: {
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Category',
                validate: {
                    validator: async function (value) {
                        if (!mongoose.Types.ObjectId.isValid(value)) { throw new Error('Invalid Category ID') }
                        const { data } = await CategoryRepository.details({ _id: value });
                        if (!data) { throw new Error('One of the category does not exist') }
                        return true;
                    }
                }
            }
        ],
        validate: {
            validator: function (value) {
                if (value.length < 1) { throw new Error('At least one category is required') }
                return true;
            },
        }
    },
    ratings: {
        type: Number,
        default: 0,
        min: [0, 'Ratings cannot be less than 0'],
        max: [5, 'Ratings cannot exceed 5'],
        validate: {
            validator: function (value) {
                if (value < 0 || value > 5) { throw new Error('Ratings must be between 0 to 5') }
                return true;
            },
        }
    },
    reviewsCount: {
        type: Number,
        default: 0,
        min: [0, 'Reviews count cannot be negative']
    },
    featured: {
        type: Boolean,
        default: false,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

productSchema.pre(/^find/, function (next) {
    this.where({ isDeleted: false });
    next();
})

productSchema.pre('save', async function (next) {
    try {
        if (!this.productId) {
            const variables = await VariableRepository.details();
            this.productId = Helper.createDocKey(variables.data.productId);
            await VariableRepository.save({ productId: this.productId });
        }
        next();
    } catch (error) {
        next(error);
    }
});

const ProductModel = mongoose.model('Product', productSchema);
export default ProductModel;