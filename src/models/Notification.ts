import mongoose, { Schema, model, models } from 'mongoose';

const NotificationSchema = new Schema({
  title: { type: String, required: true },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
  date: { type: Date, default: Date.now }
});

const NotificationModel = models.Notification || model('Notification', NotificationSchema);
export default NotificationModel;
