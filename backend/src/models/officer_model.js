// src/models/Officer.model.js
import mongoose from 'mongoose';

const officerSchema = new mongoose.Schema(
  {}, 
  {
    strict: false,
    collection: 'officer-collection',
    timestamps: false,
    // ЦЕ ВАЖЛИВО! Дозволяємо використовувати числові _id
    _id: true,
    // І ще одне — вимкнути автогенерацію ObjectId
    autoIndex: true
  }
);

// Додатково — примусово вказуємо, що _id може бути числом
officerSchema.set('id', false); // не створювати віртуальне поле id
officerSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;  // додамо зручне поле id, якщо захочеш
    delete ret.__v;
    return ret;
  }
});

export default mongoose.model('Officer', officerSchema);