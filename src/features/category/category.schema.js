import mongoose from 'mongoose';
import VariableRepository from '../variables/variable.repository.js';
import Helper from '../../utilities/helper.js';

const categorySchema = new mongoose.Schema({

  categoryId: {
    type: String,
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    minlength: [3, 'Category name must be at least 3 characters long'],
    maxlength: [50, 'Category name cannot exceed 100 characters']
  },

  type: {
    type: String,
    enum: ['Main Category', 'Sub Category'],
    required: true,
  },

  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null,
    validate: {
      validator: function (value) {
        return value === null || mongoose.Types.ObjectId.isValid(value);
      },
      message: 'Invalid parent category ID'
    }
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    minlength: [100, 'Description must have atleast 100 characters']
  },
  imageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bucket',
  },
  status: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  isDeleted: {
    type: Boolean,
    default: false,
  }
}, { timestamps: true });

categorySchema.pre(/^find/, function (next) {
  this.where({ isDeleted: false });
  next();
});

categorySchema.pre('save', async function (next) {
  try {
    if (!this.categoryId) {
      const variables = await VariableRepository.details();
      this.categoryId = Helper.createDocKey(variables.data.categoryId);
      await VariableRepository.save({ categoryId: this.categoryId });
    }
    next();
  } catch (error) {
    next(error);
  }
});

const CategoryModel = mongoose.model('Category', categorySchema, 'Category');
export default CategoryModel;
