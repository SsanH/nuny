const { Schema, model, Types } = require('mongoose');

const mailSchema = new Schema(
  {
    fromUserId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    toUserId: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    subject: { type: String, required: true },
    body: { type: String, required: true },
    labels: { type: [String], default: [] },
    isRead: { type: Boolean, default: false },
    isStarred: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

mailSchema.method('containsLinks', function containsLinks() {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return urlRegex.test(this.body);
});

mailSchema.method('extractLinks', function extractLinks() {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return this.body.match(urlRegex) || [];
});

mailSchema.method('toSafeJSON', function toSafeJSON() {
  return {
    id: this._id.toString(),
    fromUserId: this.fromUserId?.toString?.() || this.fromUserId,
    toUserId: this.toUserId?.toString?.() || this.toUserId,
    subject: this.subject,
    body: this.body,
    labels: this.labels,
    isRead: this.isRead,
    isStarred: this.isStarred,
    isDeleted: this.isDeleted,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt
  };
});

module.exports = model('Mail', mailSchema);