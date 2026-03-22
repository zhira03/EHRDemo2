const Drug = require('../models/Drug');

const checkDrugInteractions = async (medications) => {
  try {
    const interactions = [];
    const drugs = medications.map(m => m.drug);

    for (let i = 0; i < drugs.length; i++) {
      for (let j = i + 1; j < drugs.length; j++) {
        const drug1 = await Drug.findById(drugs[i]);
        const drug2 = await Drug.findById(drugs[j]);

        if (drug1 && drug2) {
          const interaction = drug1.interactions?.find(
            inter => inter.drugName.toLowerCase() === drug2.name.toLowerCase()
          );

          if (interaction) {
            interactions.push({
              drugA: drug1.name,
              drugB: drug2.name,
              severity: interaction.severity,
              description: interaction.description
            });
          }
        }
      }
    }

    return interactions;
  } catch (error) {
    console.error('Error checking drug interactions:', error);
    return [];
  }
};

module.exports = { checkDrugInteractions };
