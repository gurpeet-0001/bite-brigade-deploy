import mongoose, { Schema } from "mongoose";

const items = new Schema(
    {
        img_link: {
            type: String,
            required: true
        },
        item: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        }

    }
)

const fooditem = mongoose.model('food_item', items);

export default fooditem;