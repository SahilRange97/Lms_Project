import mongoose, { Document, Model, Schema } from "mongoose"
import bcrypt from "bcryptjs"
import { string } from "prop-types";

const emailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export interface IUser extends Document {
    email: string;
    password: string;
    name: string;
    avatar: {
        public_id: string;
        url: string;
    }
    role: string;
    isVerified: boolean;
    courses: Array<{ courseId: string }>
    comparePassword: (password: string) => Promise<boolean>;
}

const userSchema: Schema<IUser> = new Schema({
    name: {
        type: String,
        required: [true, "please enter your name"]
    },
    email: {
        type: String,
        required: [true, "please enter your email"],
        validate: {
            validator: function (value: string) {
                return emailRegexPattern.test(value);
            },
            message: "please enter valid email"
        }
    },
    password: {
        type: String,
        required: [true, "please enter your password"],
        minLength: [6, "password must be at least 6 characters"],
        select: false
    },
    role: {
        type: String,
        default: "User"
    },
    avatar: {
        public_id: String,
        url: String
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    courses: [
        {
            courseId: String
        }
    ]
}, {
    timestamps: true
});
userSchema.pre<IUser>("save", async function (next) {
    if (!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10);
    next();
});
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password);
};

const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);

export default User;    