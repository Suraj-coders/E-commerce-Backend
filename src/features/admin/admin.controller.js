import jwt from "jsonwebtoken"
import bcrypt from 'bcryptjs';
import AdminRepository from "./admin.repository.js";

export default class AdminController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] }
        try {
            const { name, email, password, phone } = req.body;
            
            const obj = { name, email, password, phone };
            const srvRes = await AdminRepository.save(obj);
            if (srvRes.status) {
                response.status = true;
                response.message = "Request successful";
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
            const srvRes = await AdminRepository.details(obj);
            const isPasswordCorrect = await bcrypt.compare(password, srvRes?.data?.password);
            if (srvRes.data && isPasswordCorrect) {
                const token = jwt.sign({ adminId: srvRes._id }, process.env.JWT_SECRET_KEY, { expiresIn: '24h' });
                response.status = true;
                response.message = "Login Successful";
                response.data = { token };
            }

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

}