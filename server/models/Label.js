const { Schema, model, Types } = require('mongoose');

const labelSchema = new Schema(
  {
    name: { type: String, required: true },
    color: { type: String, default: '#000000' },
    userId: { type: Types.ObjectId, ref: 'User', required: true, index: true }
  },
  { timestamps: true }
);

labelSchema.method('toSafeJSON', function toSafeJSON() {
  return {
    id: this._id.toString(),
    name: this.name,
    color: this.color,
    userId: this.userId?.toString?.() || this.userId,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
});

module.exports = model('Label', labelSchema);