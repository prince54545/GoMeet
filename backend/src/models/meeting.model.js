import mongoose, {Schema} from "mongoose";

const meetingSchema = new Schema(
    {
        user_id: {type: String},
        meetingCode: {type: String, requied: true},
        date: {type: Date, default: Date.now, requied: true}
    }
)

const Meeting = mongoose.model("Meeting", meetingSchema);

export {Meeting};