import CategoryModel from "./category.schema.js";
import Helper from "../../utilities/helper.js";
import BucketRepository from "../bucket/bucket.repository.js";
import mongoose from "mongoose";

export default class CategoryRepository {

    static async save(data, session = null) {
        try {
            const response = { status: false, data: null };
            const docData = mongoose.Types.ObjectId.isValid(data._id) ? await CategoryModel.findById(data._id).session(session) : new CategoryModel();

            docData.name = data.name || null;
            docData.parentId = mongoose.Types.ObjectId.isValid(data.parentId) ? data.parentId : null;
            docData.type = mongoose.Types.ObjectId.isValid(data.parentId) ? 'Sub Category' : 'Main Category';
            docData.description = data.description || null;
            docData.status = data.status || true;
            docData.featured = data.featured || false;

            if (data._id && data.imageId && docData.imageId) {
                await BucketRepository.delete({ _id: docData.imageId }, session);
            }

            if (data.imageId) {
                const bucSrvRes = await BucketRepository.save(data.imageId, session);
                docData.imageId = bucSrvRes.data._id ? bucSrvRes.data._id : null;
            }

            response.data = await docData.save({ session });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}, ignoreID = null) {
        try {
            const response = { status: false, data: null, extra: {} };
            const search = {
                _id: mongoose.Types.ObjectId.isValid(query._id) ? query._id : undefined,
                categoryId: query.categoryId ? query.categoryId : undefined,
                name: query.name ? query.name : undefined,
            };
            Helper.clearSearch(search);
            let data = null;
            if (query.forEdit) {
                data = await CategoryModel.findOne({ $or: [search], _id: { $ne: ignoreID } }).populate('imageId');
            } else {
                data = await CategoryModel.findOne({ $or: [search], _id: { $ne: ignoreID } }).populate('imageId');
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
                _id: mongoose.Types.ObjectId.isValid(query._id) ? query._id : undefined,
                status: query.status == 'true' ? true : query.status == 'false' ? false : undefined,
                featured: query.featured == 'true' ? true : query.featured == 'false' ? false : undefined,
                parentId: mongoose.Types.ObjectId.isValid(query.parentId) ? query.parentId : undefined,
                type: query.type == 'Main Category' ? 'Main Category' : query.type == 'Sub Category' ? 'Sub Category' : undefined,
                $or: query.key ? [
                    {
                        name: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        categoryId: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                    {
                        description: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    },
                ] : '',
            };

            Helper.clearSearch(search);

            let data = [];

            if (query.isAll) {
                data = await CategoryModel.find().select('_id name').sort({ createdAt: -1 });;
            }
            else if (query.isParent) {
                data = await CategoryModel.find({ parentId: null }).select('_id name').sort({ createdAt: -1 });
            }
            else if (query.isSub) {
                data = await CategoryModel.find({ parentId: { $ne: null } }).select('_id name').sort({ createdAt: -1 });
            }
            else {
                data = await CategoryModel.find(search).populate('parentId').skip((Number(page) - 1) * Number(limit)).limit(limit).sort({ [query.sortBy || 'createdAt']: query.order == 'ascend' ? 1 : query.order == 'descend' ? -1 : -1, });
            }

            const totalFilteredData = await CategoryModel.find(search).countDocuments();
            const totalData = await CategoryModel.find().countDocuments();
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

    static async toggleStatus(query = {}, data) {
        try {
            const response = { status: false, data: null };
            response.data = await CategoryModel.findOneAndUpdate(query, data, { new: true });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async toggleFeatured(query = {}, data) {
        try {
            const response = { status: false, data: null };
            response.data = await CategoryModel.findOneAndUpdate(query, data, { new: true });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async delete(query = {}, session) {
        try {
            const response = { status: false, data: null };
            const mainCategory = await CategoryModel.findOneAndUpdate(query, { isDeleted: true }, { new: true, session });
            await CategoryModel.updateMany({ parentId: mainCategory._id }, { isDeleted: true }, { new: true, session });
            response.data = { _id: mainCategory._id };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    /** */
    static async overview() {
        try {
            const response = { status: false, data: null };
            const totalMainCategories = await CategoryModel.find({ parentId: null }).countDocuments();
            const totalSubCategories = await CategoryModel.find({ parentId: { $ne: null } }).countDocuments();
            const totalCategories = totalMainCategories + totalSubCategories;
            response.data = { totalCategories, totalMainCategories, totalSubCategories };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }

    }
}



