import AddressModel from "./address.schema.js";

export default class AddressRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null };
            const docData = data?._id ? await AddressModel.findById(data._id) : new AddressModel();

            docData.address = data.address ? data.address : null;
            docData.city = data.city ? data.city : null;
            docData.state = data.state ? data.state : null;
            docData.pinCode = data.pinCode ? data.pinCode : null;
            docData.country = data.country ? data.country : null;
            docData.label = data.label ? data.label : null;
            docData.customerId = data.customerId ? data.customerId : null;

            response.data = await docData.save();
            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }
    }

    static async details(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await AddressModel.findOne(query);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async delete(query = {}) {
        try {
            const response = { status: false, data: null };
            const data = await AddressModel.findOneAndDelete(query);
            response.data = { _id: data._id }
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

}