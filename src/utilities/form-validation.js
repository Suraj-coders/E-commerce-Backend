import { validationResult } from 'express-validator'
import HttpStatus from 'http-status-codes'

export function formValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const customErrors = {
            success: false,
            message: errors.array()[0].msg,
            errors: errors.array({ onlyFirstError: true }),
            code: HttpStatus.StatusCodes.UNPROCESSABLE_ENTITY,
            resCode: HttpStatus.StatusCodes.UNPROCESSABLE_ENTITY,
        }
        return res.status(HttpStatus.StatusCodes.UNPROCESSABLE_ENTITY).type('json').send(`${JSON.stringify(customErrors, null, 2)}\n`)
    } else {
        next()
    }
}