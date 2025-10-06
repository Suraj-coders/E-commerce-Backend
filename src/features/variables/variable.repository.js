import VariableModel from "./variable.schema.js";

export default class VariableRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null };
            response.data = await VariableModel.findOneAndUpdate({}, data, { new: true });
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await VariableModel.findOne(query);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

}  