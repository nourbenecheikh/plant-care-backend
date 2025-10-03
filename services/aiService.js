const axios = require('axios');

const getChatbotReply = async (message) => {
  const apiKey = process.env.OPENAI_API_KEY;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    throw new Error(`Erreur OpenAI: ${error.response?.data?.message || error.message}`);
  }
};

module.exports = { getChatbotReply };
