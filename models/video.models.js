import mongoose, {Schema} from "mongoose";
import mongooseAggreatePaginate from "mongoose-aggregate-paginate-v2"; // used for pagination of aggregate results like search results in videos
const videoSchema = new Schema({
    videoFile: {
        type: String,  // cloudinary Url
        required: true,
    },
    thumbnail:{
        type: String,  // cloudinary Url
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    duration: {
        type: Number,
        required: true,
    },
    views: {
        type: Number,
        default: 0,
    },
    isPublished: {
        type: Boolean,
        default: true
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
}, {timestamps: true});

videoSchema.plugin(mongooseAggreatePaginate); // adding pagination plugin to video schema
export const Video = mongoose.model("Video", videoSchema);
