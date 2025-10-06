import jwt from "jsonwebtoken"
import bcrypt from 'bcryptjs';
import CustomerRepository from "./customer.repository.js";
import OrderRepository from "../order/order.repository.js";


export default class CustomerController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] }
        try {
            const { name, email, password, phone } = req.body;
            const { customerId } = req;
            const obj = { _id: customerId, name, email, password, phone };
            const srvRes = await CustomerRepository.save(obj);

            if (srvRes.status) {
                response.status = true;
                response.message = _id ? "Profile updated" : "Profile created";
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }

    static async login(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] }
        try {
            const { email, password } = req.body;
            const obj = { email };
            const srvRes = await CustomerRepository.details(obj);
            const isPasswordCorrect = await bcrypt.compare(password, srvRes?.data?.password);
            if (srvRes.data && isPasswordCorrect) {
                const token = jwt.sign({ customerId: srvRes.data._id }, process.env.JWT_SECRET_KEY, { expiresIn: '24h' });
                response.status = true;
                response.message = "Login Successful";
                response.data = { token };
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }

    static async overview(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] }
        try {
            const srvRes = await CustomerRepository.overview();
            if (srvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = srvRes.data;
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }
}