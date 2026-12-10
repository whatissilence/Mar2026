import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 255,
        trim: true
    },
    age: {
        type: Number,
        min: 0,
        max: 120,
        default: 18
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        validate: {
            validator: function (v) {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: props => `${props.value} is not a valid email address!`
        }
    },
    mother: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'Person',
    },
    hobbies: [{
        type: String,
        lowercase: true,
    }],
    address: {
        country: String,
        city: String,
        street: String,
        zipCode: String
    }
}, {
    collection: "persons",
    timestamps: true
})

export default mongoose.model("Person", personSchema);