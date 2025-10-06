import { check } from "express-validator";
import { formValidation } from "../../utilities/form-validation.js";
import CategoryRepository from "./category.repository.js";

export const validate = {

    save: [
        check('_id')
            .optional()
            .trim()
            .isMongoId().withMessage('Invalid category ID')
            .custom(async (value, { req }) => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Category does not exist');
                }
                if (srvRes.data.type === 'Main Category' && req.body.parentId) {
                    throw new Error('Main category cannot have a parent category');
                }
                return true;
            }),
        check('name')
            .trim()
            .notEmpty().withMessage('Category name is required')
            .isLength({ min: 3, max: 50 }).withMessage('Category name must be at least 3 to 50 characters long')
            .custom(async (value, { req }) => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ name: value }, req.body._id);
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (srvRes.data) {
                    throw new Error(`${value} category is already available`)
                }
                if ((!req.files || !req.files.imageId) && !req.body.imageId) {
                    throw new Error('Category image is required')
                }
                return true
            }),
        check('parentId')
            .optional()
            .notEmpty().withMessage('Parent Category is required')
            .isMongoId().withMessage('Invalid parent category ID')
            .custom(async (value) => {
                let srvRes = null
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Parent category does not exist');
                }
                return true;
            }),
        check('description')
            .trim()
            .notEmpty().withMessage('Category description is required')
            .isLength({ min: 100, max: 500 }).withMessage('Category description must be at least 100 to 500 characters long'),
        formValidation
    ],

    delete: [
        check('_id')
            .trim()
            .notEmpty().withMessage('Category ID is required')
            .isMongoId().withMessage('Invalid category ID')
            .custom(async (value) => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Category does not exist');
                }
                return true;
            }),
    ],

    toggleStatus: [
        check('categoryId')
            .trim()
            .notEmpty().withMessage('Category ID is required')
            .isMongoId().withMessage('Invalid category ID')
            .custom(async (value) => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Category does not exist');
                }
                return true;
            }),
        check('status')
            .notEmpty().withMessage('Status is required')
            .isIn([true, false]).withMessage('Invalid status')
    ],

    toggleFeatured: [
        check('categoryId')
            .trim()
            .notEmpty().withMessage('Category ID is required')
            .isMongoId().withMessage('Invalid category ID')
            .custom(async (value) => {
                let srvRes = null;
                try {
                    srvRes = await CategoryRepository.details({ _id: value });
                } catch (err) {
                    throw new Error('Something went wrong')
                }
                if (!srvRes.data) {
                    throw new Error('Category does not exist');
                }
                return true;
            }),
        check('featured')
            .notEmpty().withMessage('Featured status is required')
            .isIn([true, false]).withMessage('Invalid featured status')
    ]
}