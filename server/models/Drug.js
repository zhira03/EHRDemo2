const mongoose = require('mongoose');

const drugSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  genericName: String,
  manufacturer: String,
  class: String,
  type: String,
  strength: String,
  form: String, // tablet, capsule, liquid, injection, etc.
  sideEffects: [String],
  contraindications: [String],
  interactions: [{
    drugName: String,
    severity: {
      type: String,
      enum: ['mild', 'moderate', 'severe']
    },
    description: String
  }],
  dosageInformation: {
    adultsStandard: String,
    pediatric: String,
    geriatric: String
  },
  storageInstructions: String,
  warnings: [String],
  approvalDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Drug', drugSchema);
