const axios = require('axios');

const diagnosePlant = async (imageBase64) => {
  const apiKey = process.env.PLANT_ID_API_KEY;

  try {
    const response = await axios.post(
      'https://api.plant.id/v2/health_assessment',
      {
        images: [imageBase64],
        organs: ['leaf'],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Api-Key': apiKey,
        },
      }
    );

    return response.data;
  } catch (error) {
    throw new Error(`Erreur Plant.id: ${error.response?.data?.message || error.message}`);
  }
};

module.exports = { diagnosePlant };
