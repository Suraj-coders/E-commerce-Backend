import Validation from "../../utilities/form-validation2.js";
import AdminRepository from "./admin.repository.js";

export default class AdminValidation {

    static async save(req, res, next) {
        const response = { status: false, data: null, message: "Request failed", error: [] }
        try {
            const { name, email, password, phone } = req.body;
            let validationResult = true;

            const validation = [
                Validation.validateName(name, "Name", true),
                Validation.validateEmail(email, true, true),
                Validation.validatePhone(phone, true, true),
                Validation.validatePassword(password, true),
            ];

            validation.forEach((elem) => {
                if (!elem.status) {
                    response.error.push(elem.message);
                    validationResult = false;
                }
            });

            const isEmailPresent = await AdminRepository.details({ email });
            const isPhonePresent = await AdminRepository.details({ phone });

            if (isEmailPresent.data) {
                response.error.push("Email address already registered");
                validationResult = false;
            }

            if (isPhonePresent.data) {
                response.error.push("Phone number already registered");
                validationResult = false;
            }

            if (validationResult) {
                return next();
            }

            response.message = response.error[0];
            return res.json(response);
        } catch (err) {
            return res.status(500).json(response)
        }
    }

    static login(req, res, next) {
        const response = { status: false, data: null, message: "Wrong Credentials", error: [] }

        const { email, password } = req.body;

        let validationResult = true;

        const validation = [
            Validation.validateEmail(email, true),
            Validation.validatePassword(password, true),
        ];

        validation.forEach((elem) => {
            if (!elem.status) {
                response.error.push(elem.message);
                validationResult = false;
            }
        });

        if (validationResult) {
            return next();
        }

        response.message = response.error[0];
        return res.json(response);

    }
}