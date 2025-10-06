import mongoose from "mongoose";
import Helper from "../../utilities/helper.js";
import BucketModel from "./bucket.schema.js";

export default class BucketRepository {

    static async bulkDelete(IDs = [], session = null) {
        try {
            const response = { status: false, data: null };
            response.data = await BucketModel.updateMany({ _id: { $in: IDs } }, { isDeleted: true }, { new: true, session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async save(data, session = null) {
        try {
            const response = { status: false, data: null };

            const docData = mongoose.Types.ObjectId.isValid(data?._id) ? await BucketModel.findById(data._id).session(session) : new BucketModel();
            docData.name = data.name ? data.name : null;
            docData.size = data.size ? data.size : null;
            docData.mimetype = data.mimetype ? data.mimetype : null;
            docData.image = data ? data : null;

            response.data = await docData.save({ session });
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
                $or: query.key ? [
                    {
                        altName: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        imageId: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ] : '',
            };

            Helper.clearSearch(search);

            let data = [];
            if (query.isAll) {
                data = await BucketModel.find().sort({ createdAt: -1 });
            } else {
                data = await BucketModel.find(search).skip((Number(page) - 1) * Number(limit)).limit(limit).sort({ createdAt: -1 }).exec();
            }
            const totalFilteredData = await BucketModel.find(search).countDocuments();
            const totalData = await BucketModel.find().countDocuments();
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
            response.data = await BucketModel.findOneAndUpdate(query, { isDeleted: true }, { new: true, session });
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
                imageId: query.imageId ? query.imageId : undefined,
            };

            Helper.clearSearch(search);

            if (query.forEdit) {
                response.data = await BucketModel.findOne(query);
            } else {
                response.data = await BucketModel.findOne(query);
            }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    /** */
    static async bulkSave(images) {
        try {
            const response = { status: false, data: null };
            response.data = await BucketModel.insertMany(images);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }


}