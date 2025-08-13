const { Schema, model } = require('mongoose');

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    email: { type: String, required: true },
    name: { type: String, required: true },
    profilePicture: { type: String, default: null }
  },
  { timestamps: true }
);

userSchema.method('toSafeJSON', function toSafeJSON() {
  return {
    id: this._id.toString(),
    username: this.username,
    email: this.email,
    name: this.name,
    profilePicture: this.profilePicture,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
});

module.exports = model('User', userSchema);