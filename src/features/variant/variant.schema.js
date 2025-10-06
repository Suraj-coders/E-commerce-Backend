import mongoose from 'mongoose';
import VariableRepository from '../variables/variable.repository.js';
import Helper from '../../utilities/helper.js';


const variantSchema = new mongoose.Schema({

  variantId: {
    type: String,
    unique: true
  },

  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Product ID is required'],
    validate: {
      validator: function (value) {
        return mongoose.Types.ObjectId.isValid(value); // Validates if the product ID is a valid ObjectId
      },
      message: 'Invalid Product ID'
    }
  },
  attributes: {
    type: [{}],
    required: [true, 'Variant attributes are required'],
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
  
  price: {
    type: Number,
    required: [true, 'Variant price is required'],
    min: [0, 'Price cannot be negative'],
    validate: {
      validator: function (value) {
        return value > 0; // Ensures the price is greater than 0
      },
      message: 'Variant price must be greater than 0'
    }
  },
  stock: {
    type: Number,
    default: 0, // Variant stock count
    min: [0, 'Stock cannot be negative'],
    validate: {
      validator: function (value) {
        return Number.isInteger(value); // Ensures stock is an integer
      },
      message: 'Stock must be an integer value'
    }
  },

  isDeleted: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

variantSchema.pre(/^find/, function (next) {
  this.where({ isDeleted: false });
  next();
})

variantSchema.pre('save', async function (next) {
  try {
    if (!this.variantId) {
      const variables = await VariableRepository.details();
      this.variantId = Helper.createDocKey(variables.data.variantId);
      await VariableRepository.save({ variantId: this.variantId });
    }
    next();
  } catch (error) {
    next(error);
  }
});

const VariantModel = mongoose.model('Variant', variantSchema);
export default VariantModel;
