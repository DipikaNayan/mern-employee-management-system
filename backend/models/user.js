import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  taskTitle: {
    type: String,
    required: true,
  },

  taskDescription: {
    type: String,
    required: true,
  },

  taskDate: {
    type: String,
  },

  category: {
    type: String,
  },

  active: {
    type: Boolean,
    default: false,
  },

  newTask: {
    type: Boolean,
    default: true,
  },

  completed: {
    type: Boolean,
    default: false,
  },

  failed: {
    type: Boolean,
    default: false,
  },
});

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "employee"],
      default: "employee",
    },

    taskNumbers: {
      active: {
        type: Number,
        default: 0,
      },

      newTask: {
        type: Number,
        default: 0,
      },

      completed: {
        type: Number,
        default: 0,
      },

      failed: {
        type: Number,
        default: 0,
      },
    },

    tasks: [taskSchema],
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
