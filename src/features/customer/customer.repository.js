import Helper from "../../utilities/helper.js";
import CustomerModel from "./customer.schema.js";

export default class CustomerRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null };
            const docData = data?._id ? await CustomerModel.findById(_id) : new CustomerModel();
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
            Helper.clearSearch(query);
            const docData = await CustomerModel.findOne(query);
            response.status = true
            response.data = docData;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async overview() {
        try {
            const response = { status: false, data: null };
            const startOfDay = new Date();
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date();
            endOfDay.setHours(23, 59, 59, 999)

            const totalCustomers = await CustomerModel.find().countDocuments();
            const totalActiveCustomers = await CustomerModel.find({ status: "Active" }).countDocuments();
            const totalInactiveCustomers = await CustomerModel.find({ status: "Inactive" }).countDocuments();
            const totalSuspendedCustomers = await CustomerModel.find({ status: "Suspended" }).countDocuments();
            const todayRegisteredCustomers = await CustomerModel.countDocuments({ createdAt: { $gte: startOfDay, $lte: endOfDay } }).countDocuments();

            response.data = { totalCustomers, totalActiveCustomers, totalInactiveCustomers, totalSuspendedCustomers, todayRegisteredCustomers };
            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }
    }
}