import mongoose from "mongoose";
import Helper from "../../utilities/helper.js";
import VariantModel from "./variant.schema.js";

export default class VariantsRepository {

    static async bulkDelete(query = {}, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await VariantModel.updateMany(query, { isDeleted: true }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async save(data) {
        try {
            const response = { status: false, data: null };
            const docData = data?._id ? await VariantModel.findById(data._id) : new VariantModel();

            docData.productId = mongoose.Types.ObjectId.isValid(data.productId) ? data.productId : null;
            docData.attributes = data.attributes ? data.attributes : [];
            docData.price = data.price ? data.price : 0;
            docData.stock = data.stock ? data.stock : 0;

            response.data = await docData.save();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}) {
        try {
            const response = { status: false, data: null, extra: {} };

            const search = {
                _id: mongoose.Types.ObjectId.isValid(query._id) ? query._id : undefined,
                productId: mongoose.Types.ObjectId.isValid(query.productId) ? query.productId : undefined,
            };

            Helper.clearSearch(search);

            let data = null;

            if (query.forEdit) {
                data = await VariantModel.findOne(search);
            } else {
                data = await VariantModel.findOne(search).populate('images');
            }

            response.data = data;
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
                _id: query._id ? query._id : undefined,
                productId: mongoose.Types.ObjectId.isValid(query.productId) ? query.productId : undefined,
            };
            Helper.clearSearch(search);
            let data = [];
            if (query.isAll) {
                data = await VariantModel.find(search).sort({ createdAt: -1 }).lean();
            } else {
                data = await VariantModel.find(search).skip((Number(page) - 1) * Number(limit)).limit(limit).sort({ createdAt: -1 }).exec();
            }
            const totalFilteredData = await VariantModel.find(search).countDocuments();
            const totalData = await VariantModel.find().countDocuments();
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
            response.data = await VariantModel.findOneAndUpdate(query, { isDeleted: true, session });
            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }
    }

    static async pushImage(variantId, imageId, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await VariantModel.findByIdAndUpdate(variantId, { $push: { images: imageId } }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async pullImage(variantId, imageId, session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await VariantModel.findByIdAndUpdate(variantId, { $pull: { images: imageId } }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }
}