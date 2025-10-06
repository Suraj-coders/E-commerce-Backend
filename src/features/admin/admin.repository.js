import AdminModel from "./admin.schema.js";

export default class AdminRepository {
    static async save(data) {
        try {
            const response = { status: false, data: null };
            const docData = data?._id ? await AdminModel.findById(_id) : new AdminModel();
            docData.name = data.name ? data.name : null;
            docData.email = data.email ? data.email : null;
            docData.phone = data.phone ? data.phone : null;
            docData.password = data.password ? data.password : null;
            const res = await docData.save();
            response.data = res;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await AdminModel.findOne(query);;
            response.status = true
            return response;
        } catch (err) {
            throw err;
        }
    }
}