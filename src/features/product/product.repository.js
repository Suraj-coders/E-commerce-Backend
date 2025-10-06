import mongoose from "mongoose";
import Helper from "../../utilities/helper.js";
import ProductModel from "./product.schema.js";
import VariantsRepository from "../variant/variant.repository.js";
import BucketRepository from "../bucket/bucket.repository.js";

export default class ProductRepository {

    static async save(data, session = null) {
        try {
            const response = { status: false, data: null };
            const docData = mongoose.Types.ObjectId.isValid(data._id) ? await ProductModel.findById(data._id).session(session) : new ProductModel();

            docData.name = data.name ? data.name : null;
            docData.shortDescription = data.shortDescription ? data.shortDescription : null;
            docData.longDescription = data.longDescription ? data.longDescription : null;
            docData.basePrice = data.basePrice ? data.basePrice : 0;
            docData.subCategories = data.subCategories ? data.subCategories : [];
            docData.status = data.status ? data.status : true;
            docData.featured = data.featured ? data.featured : false;

            response.data = await docData.save({ session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}) {
        try {
            const response = { status: false, data: null };

            const search = {
                _id: mongoose.Types.ObjectId.isValid(query._id) ? query._id : undefined,
                productId: query.productId ? query.productId : undefined,
            };

            Helper.clearSearch(search);

            if (query.forEdit) {
                response.data = await ProductModel.findOne(search);
            } else {
                response.data = await ProductModel.findOne(search).populate('images').populate({ path: 'subCategories', select: 'name' }).lean();
            }

            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async list(query = {}, page = 1, limit = 20) {
        try {
            const response = { status: false, data: null, extra: {} };
            const search = {
                _id: mongoose.Types.ObjectId.isValid(query._id) ? query._id : undefined,
                status: query.status == 'true' ? true : query.status == 'false' ? false : undefined,
                featured: query.featured == 'true' ? true : query.featured == 'false' ? false : undefined,
                $or: query.key ? [
                    {
                        name: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        productId: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        shortDescription: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        longDescription: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ] : '',
            };
            Helper.clearSearch(search);
            let data = [];
            if (query.isAll) {
                data = await ProductModel.find({}).sort({ createdAt: -1 });
            } else {
                data = await ProductModel.find(search).skip((Number(page) - 1) * Number(limit)).limit(limit).sort({ createdAt: -1 }).exec();
            }
            const totalFilteredData = await ProductModel.find(search).countDocuments();
            const totalData = await ProductModel.find().countDocuments();
            response.extra = {
                page,
                limit,
                totalFilteredData,
                totalData
            };
            response.data = data;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async delete(query = {}, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findOneAndUpdate(query, { isDeleted: true }, { new: true, session });;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async toggleStatus(query = {}, data) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findOneAndUpdate(query, data, { new: true });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async toggleFeatured(query = {}, data) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findOneAndUpdate(query, data, { new: true });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async pushImage(productId, imageId, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findByIdAndUpdate(productId, { $push: { images: imageId } }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async pullImage(productId, imageId, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findByIdAndUpdate(productId, { $pull: { images: imageId } }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    /** */
    static async saveReview(data) {
        try {
            const response = { status: false, data: null };
            response.data = await ProductModel.findByIdAndUpdate(data.product, { ratings: data.ratings, reviewsCount: data.reviewsCount }, { new: true })
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async overview() {
        try {
            const response = { status: false, data: null };
            const totalProducts = await ProductModel.find().countDocuments();
            response.data = { totalProducts }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}  