const Joi = require("joi")
const createUserSchema = Joi.object({
    name: Joi.string().min(3).max(50).required().messages({
        "string.empty": "Name is reuired",
        "string.min": "Name must be atleast 3 character long",
        "string.max": "Name is too long",
    }),
    username: Joi.string().min(3).max(8).required().messages({
        "string.empty": "Username is reuired",
        "string.min": "Username must be atleast 3 character long",
        "string.max": "Maximum character",
    }),
    password: Joi.string()
        .pattern(new RegExp("^[a-zA-Z0-9]{3,30}$"))
        .required()
        .messages({
        "string.pattern.base": "Password must be between 3 and 30 alphanumeric characters.",
        "any.required": "Password is a required field.",
    }),
    email: Joi.string()
        .pattern(new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$"))
        .required()
        .messages({
        "string.pattern.base": "Please enter valid email",
        "any.required": "Email is required",
    }),
});
module.exports = createUserSchema;
//# sourceMappingURL=userValidations.js.map