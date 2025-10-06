import mongoose from "mongoose";

export default class Validation {

    static validateName(name, inputName = "Name", required = false) {

        if (!name && required) {
            return { status: false, message: `${inputName} is required` };
        }

        if (name?.trim() === "" && required) {
            return { status: false, message: `${inputName} is required1 ` };
        }

        const trimmedName = name?.trim();

        if (trimmedName && trimmedName.length < 2) {
            return { status: false, message: `${inputName} must be at least 2 characters long` };
        }

        if (trimmedName && trimmedName.length > 100) {
            return { status: false, message: `${inputName} cannot exceed 100 characters` };
        }

        const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
        if (trimmedName && !nameRegex.test(trimmedName)) {
            return { status: false, message: `${inputName} contains invalid characters` };
        }

        return { status: true, message: `${inputName} is valid` };
    }

    static validateEmail(email, required = false) {

        if (!email && required) {
            return { status: false, message: "Email is required" };
        }

        if (email?.trim() === "" && required) {
            return { status: false, message: "Email is required" };
        }

        const trimmedEmail = email?.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
            return { status: false, message: "Please enter a valid email address" };
        }
        return { status: true, message: "Email is valid" };
    }

    static validatePassword(password, required = false) {
        if (!password && required) {
            return { status: false, message: "Password is required" };
        }

        if (password?.trim() === "" && required) {
            return { status: false, message: "Password is required" };
        }

        const trimmedPassword = password?.trim();

        if (trimmedPassword?.length < 8 && trimmedPassword) {
            return { status: false, message: "Password must be at least 8 characters long" };
        }

        return { status: true, message: "Password is valid" };
    }

    static validatePhone(phone, required = false) {
        if (!phone && required) {
            return { status: false, message: "Phone number is required" };
        }

        const phoneRegex = /^\d{10,15}$/;
        if (phone && !phoneRegex.test(phone)) {
            return { status: false, message: "Please enter a valid phone number" };
        }

        return { status: true, message: "Phone number is valid" };
    }

    static validateImage(files, required = false) {

        if (!files?.length && required) {
            return { status: false, message: "Image is required." };
        }

        if (!Array.isArray(files)) {
            return { status: false, message: "Upload the image in proper manner." };
        }

        if (!files.length) {
            return { status: true, message: "No image provided, but it's optional." };
        }

        const allowedMimeTypes = ['image/jpeg', 'image/png'];

        files.forEach((elem) => {
            if (!allowedMimeTypes.includes(elem.mimetype)) {
                return {
                    status: false, message: `Only .jpg and .png formats are allowed(${elem.name
                        }).`
                };
            }
        })

        const maxSizeInBytes = 1 * 1024 * 1024;

        files.forEach((elem) => {
            if (elem.size > maxSizeInBytes) {
                return { status: false, message: `Image size must be less than 1 MB(${elem.name}).` };
            }
        })

        return { status: true, message: "Image is valid." };
    }

    static validateMongoDBId(id, refName = "Ref Name", required = false) {
        if (!id && required) {
            return { status: false, message: `${refName} is required` };
        }

        const trimmedId = id?.trim();

        if (trimmedId === "" && required) {
            return { status: false, message: `${refName} is required` };
        }

        const hexRegex = /^[a-fA-F0-9]{24}$/;
        if (trimmedId && !hexRegex.test(trimmedId)) {
            return { status: false, message: `Invalid ${refName} ` };
        }

        if (trimmedId && !mongoose.Types.ObjectId.isValid(trimmedId)) {
            return { status: false, message: `Invalid ${refName} ` };
        }

        return { status: true, message: `${refName} is valid` };
    }

    static validateInputText(inputText, inputName = "Description", maxLength = 500, required = false) {
        if (!inputText && required) {
            return { status: false, message: `${inputName} is required` };
        }

        const trimmedText = inputText?.trim();

        if (trimmedText === "" && required) {
            return { status: false, message: `${inputName} is required` };
        }

        if (trimmedText && trimmedText.length > maxLength) {
            return {
                status: false,
                message: `${inputName} cannot exceed ${maxLength} characters`
            };
        }

        return { status: true, message: `${inputName} is valid` };
    }

    static validatePincode(pincode, required = false) {
        if (!pincode && required) {
            return { status: false, message: "Pincode is required" };
        }

        if (pincode?.trim() === "" && required) {
            return { status: false, message: "Pincode is required" };
        }

        const trimmedPincode = pincode?.trim();

        const pincodeRegex = /^[1-9][0-9]{5}$/;
        if (trimmedPincode && !pincodeRegex.test(trimmedPincode)) {
            return { status: false, message: "Please enter a valid pincode" };
        }

        return { status: true, message: "Pincode is valid" };
    }

    static validateNumber(price, inputName = "Price", required = false) {
        if (price === undefined || price === null) {
            if (required) {
                return { status: false, message: `${inputName} is required` };
            } else {
                return { status: true, message: `${inputName} is valid` };
            }
        }
    
        if (typeof price !== "number") {
            return { status: false, message: `${inputName} must be a number` };
        }
    
        if (price < 0) {
            return { status: false, message: `${inputName} cannot be negative` };
        }
    
        if (price > 1000000) {
            return { status: false, message: `${inputName} cannot exceed 1,000,000` };
        }
    
        return { status: true, message: `${inputName} is valid` };
    }
    



}