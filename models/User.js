const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },
  },
  { timestamps: true },
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  // Skip hashing if password is not modified
  if (!this.isModified("password")) {
    return next();
  }
  
  try {
    // Hash the password
    this.password = await bcrypt.hash(this.password, 10);
    // Call next if it's a function
    if (typeof next === 'function') {
      next();
    }
  } catch (error) {
    // Call next with error if it's a function
    if (typeof next === 'function') {
      next(error);
    } else {
      throw error;
    }
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
