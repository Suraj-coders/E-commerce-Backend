import Helper from "../../utilities/helper.js";
import AttributeModel from "./attribute.schema.js";

export default class AttributeRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null };
            const docData = data?._id ? await AttributeModel.findById(data._id) : new AttributeModel();
            docData.name = data.name ? data.name : null;
            docData.values = data.values ? data.values : null;
            response.data = await docData.save();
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
                status: query.status == 1 || query.status == 0 ? query.status : undefined,
                $or: query.key ? [
                    {
                        name: { '$regex': new RegExp(query.key || ''), $options: 'i' }
                    }
                ] : '',
            };
            Helper.clearSearch(search);
            let data = [];
            if (query.isAll) {
                data = await AttributeModel.find({ status: 1 }).select('name values').exec();
            } else {
                data = await AttributeModel.find(search).skip((Number(page) - 1) * Number(limit)).limit(limit).exec();
            }
            const totalFilteredData = await AttributeModel.find(search).countDocuments();
            const totalData = await AttributeModel.find().countDocuments();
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
}



