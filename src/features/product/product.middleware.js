import { check } from "express-validator";
import { formValidation } from "../../utilities/form-validation.js";
import ProductRepository from "./product.repository.js";
import VariantsRepository from "../variant/variant.repository.js";
import BucketRepository from "../bucket/bucket.repository.js";
import CategoryRepository from "../category/category.repository.js";

export const validate = {

    save: [

        check('_id')
            .optional()
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Product does not exist');
                }
                return true;
            }),

        check('name')
            .trim()
            .notEmpty().withMessage('Category name is required')
            .isLength({ min: 3, max: 100 }).withMessage('Product name must be at least 3 to 100 characters long'),

        check('shortDescription')
            .trim()
            .notEmpty().withMessage('Short description is required')
            .isLength({ min: 100, max: 500 }).withMessage('Short description must be at least 100 to 500 characters long'),

        check('basePrice')
            .optional()
            .notEmpty().withMessage('Base price is required')
            .isNumeric().withMessage('Base price must be numeric')
            .isFloat({ min: 0 }).withMessage('Base price cannot be less than 0'),

        check('longDescription')
            .trim()
            .notEmpty().withMessage('Long description is required')
            .isLength({ min: 100, max: 2000 }).withMessage('Long description must be at least 100 to 2000 characters long'),

        check('subCategories')
            .isArray().withMessage('Categories must be an array')
            .custom(value => {
                if (!value.length) {
                    throw new Error('Atleast one category is required');
                }
                return true;
            }),
        check("subCategories.*")
            .trim()
            .notEmpty().withMessage('Category ID is required')
            .isMongoId().withMessage('Invalid category ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data || srvRes.data.type == 'Main Category') {
                    throw new Error('Category does not exist');
                }
                return true;
            }),

        formValidation
    ],

    delete: [
        check('_id')
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) throw new Error('Product does not exist');

                return true;
            }),
        formValidation
    ],

    toggleStatus: [
        check('productId')
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Product does not exist');
                }
                return true;
            }),
        check('status')
            .notEmpty().withMessage('Status is required')
            .isIn([true, false]).withMessage('Invalid status'),
        formValidation
    ],

    toggleFeatured: [
        check('productId')
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Product does not exist');
                }
                return true;
            }),
        check('featured')
            .notEmpty().withMessage('Featured status is required')
            .isIn([true, false]).withMessage('Invalid featured status'),
        formValidation
    ],

    saveImage: [
        check('productId')
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async (value, { req }) => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }

                if (!srvRes.data) throw new Error('Product does not exist');

                if (!req.files.image) throw new Error('Image does not exist');

                return true;
            }),
        check('variantId')
            .optional()
            .trim()
            .notEmpty().withMessage('Variant ID is required')
            .isMongoId().withMessage('Invalid variant ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await VariantsRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }

                if (!srvRes.data) throw new Error('Variant does not exist');

                return true;
            }),
        formValidation
    ],

    deleteImage: [
        check('productId')
            .trim()
            .notEmpty().withMessage('Product ID is required')
            .isMongoId().withMessage('Invalid product ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }

                if (!srvRes.data) throw new Error('Product does not exist');

                return true;
            }),

        check('variantId')
            .optional()
            .trim()
            .notEmpty().withMessage('Variant does not exist')
            .isMongoId().withMessage('Invalid variant ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await VariantsRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }

                if (!srvRes.data) throw new Error('Product does not exist');

                return true;
            }),

        check('imageId')
            .trim()
            .notEmpty().withMessage('Image ID is required')
            .isMongoId().withMessage('Invalid image ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await BucketRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) throw new Error('Product does not exist');

                return true;
            }),
        formValidation
    ],

    saveVariant: [
        check('_id')
            .optional()
            .trim()
            .notEmpty().withMessage('Variant ID is required')
            .isMongoId().withMessage('Invalid variant ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await VariantsRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) throw new Error('Variant does not exist');

                return true;
            }),
        check('productId')
            .trim()
            .notEmpty().withMessage('Variant ID is required')
            .isMongoId().withMessage('Invalid variant ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await ProductRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) throw new Error('Product does not exist');
                return true;
            }),
        check('attributes')
            .isArray().withMessage('Attributes must be an array')
            .custom(value => {
                if (!value.length) throw new Error('Atleast one attribute is required');
                return true;
            }),
        check('attributes.*')
            .isObject().withMessage('Attribute must be an object')
            .custom(value => {
                if (!value.key) throw new Error('Attribute key is required');
                if (!value.value) throw new Error('Attribute value is required');
                return true;
            }),

        check('price')
            .trim()
            .notEmpty().withMessage('Price is required')
            .notEmpty().withMessage('Price is required')
            .isNumeric().withMessage('Price must be numeric')
            .isFloat({ min: 0 }).withMessage('Price cannot be less than 0'),
        check('stock')
            .trim()
            .notEmpty().withMessage('Stock is required')
            .notEmpty().withMessage('Stock is required')
            .isNumeric().withMessage('Stock must be numeric')
            .isFloat({ min: 0 }).withMessage('Stock cannot be less than 0'),
        formValidation
    ],

    deleteVariant: [
        check('_id')
            .trim()
            .notEmpty().withMessage('Variant ID is required')
            .isMongoId().withMessage('Invalid variant ID')
            .custom(async value => {
                let srvRes = null;
                try {
                    srvRes = await VariantsRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) throw new Error('Variant does not exist');

                return true;
            }),
        formValidation
    ]
}