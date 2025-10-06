import mongoose from "mongoose";
import CategoryRepository from "./category.repository.js";

export default class CategoryController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            const srvRes = await CategoryRepository.save({ ...req.body, imageId: req?.files?.imageId }, session);

            await session.commitTransaction();
            const { data: [first] } = await CategoryRepository.list({ _id: srvRes.data._id });

            if (srvRes.status) {
                response.data = first;
                response.status = true;
                response.message = req.body._id ? "Category updated" : "Category Created";
            }

            session.endSession();
            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async list(req, res) {

        const response = { status: false, data: null, message: "Request failed", error: [], extra: {} };
        try {
            const srvRes = await CategoryRepository.list(req.query, req.query.page, req.query.limit);

            if (srvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = srvRes.data;
                response.extra = srvRes.extra;
            }

            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async delete(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            const srvRes = await CategoryRepository.delete({ _id: req.body._id }, session);
            await session.commitTransaction();
            if (srvRes.status) {
                response.status = true;
                response.data = srvRes.data;
                response.message = "Category deleted";
            }
            session.endSession();
            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async details(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await CategoryRepository.details({ _id: req.params.category_id, forEdit: req.query.forEdit });
            if (srvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = srvRes.data
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    /** */
    static async toggleStatus(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };

        try {
            const srvRes = await CategoryRepository.toggleStatus({ _id: req.body.categoryId }, { status: req.body.status });

            if (srvRes.status) {
                response.status = true;
                response.data = { _id: srvRes.data._id, status: srvRes.data.status }
                response.message = `Category status changed to ${req.body.status ? "Active" : "Inactive"}`;
            }
            return res.json(response);
        } catch (err) {

            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async toggleFeatured(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await CategoryRepository.toggleFeatured({ _id: req.body.categoryId }, { featured: req.body.featured });

            if (srvRes.status) {
                response.status = true;
                response.data = { _id: srvRes.data._id, featured: srvRes.data.featured }
                response.message = `Featured status changed ${req.body.featured ? "Featured" : "Unfeatured"}`;
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async overview(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            const categorySrvRes = await CategoryRepository.overview();

            if (categorySrvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = { ...categorySrvRes.data };
            }

            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }
}