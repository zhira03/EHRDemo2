const Drug = require('../models/Drug');

// Get all drugs
exports.getAllDrugs = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { genericName: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const drugs = await Drug.find(query).limit(50);
    res.json(drugs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching drugs', error: error.message });
  }
};

// Get single drug
exports.getDrug = async (req, res) => {
  try {
    const drug = await Drug.findById(req.params.id);
    if (!drug) {
      return res.status(404).json({ message: 'Drug not found' });
    }
    res.json(drug);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching drug', error: error.message });
  }
};

// Check interactions between drugs
exports.checkInteractions = async (req, res) => {
  try {
    const { drugIds } = req.body;

    if (!Array.isArray(drugIds) || drugIds.length < 2) {
      return res.status(400).json({ message: 'At least 2 drug IDs required' });
    }

    const drugs = await Drug.find({ _id: { $in: drugIds } });
    const interactions = [];

    for (let i = 0; i < drugs.length; i++) {
      for (let j = i + 1; j < drugs.length; j++) {
        const drug1 = drugs[i];
        const drug2 = drugs[j];

        const interaction = drug1.interactions?.find(
          inter => inter.drugName.toLowerCase() === drug2.name.toLowerCase()
        );

        if (interaction) {
          interactions.push({
            drug1: drug1.name,
            drug2: drug2.name,
            severity: interaction.severity,
            description: interaction.description
          });
        }
      }
    }

    res.json({
      drugs: drugs.map(d => ({ id: d._id, name: d.name })),
      interactions: interactions,
      hasCriticalInteractions: interactions.some(i => i.severity === 'severe')
    });
  } catch (error) {
    res.status(500).json({ message: 'Error checking interactions', error: error.message });
  }
};

// Create drug (admin only)
exports.createDrug = async (req, res) => {
  try {
    const { name, genericName, manufacturer, interactions, warnings } = req.body;

    let drug = await Drug.findOne({ name });
    if (drug) {
      return res.status(400).json({ message: 'Drug already exists' });
    }

    drug = new Drug({
      name,
      genericName,
      manufacturer,
      interactions,
      warnings
    });

    await drug.save();
    res.status(201).json(drug);
  } catch (error) {
    res.status(500).json({ message: 'Error creating drug', error: error.message });
  }
};
