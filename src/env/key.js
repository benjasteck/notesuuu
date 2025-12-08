import { model } from '../firebase.js'

/**
 * Summarizes the given text using the Gemini model and extracts the result
 * from the deeply nested response structure confirmed by user logs.
 * * @param {string} text The text to be summarized.
 * @returns {Promise<string>} The summary text or a failure message.
 */
export async function summarizeText(text) {
  const prompt = `Return a summary of the following text in bullet points only, no extra text:\n\n${text}`

  try {
    const result = await model.generateContent(prompt)
    const response = result.response
    const summary = response.text()
    console.log(text)
    return summary // 👈 THIS IS THE KEY
  } catch (err) {
    console.error('🛑 Error calling Firebase AI (Gemini):', err)
    return 'AI request failed due to an error.'
  }
}
export async function translateText(text) {
  const prompt = `Detect the language of the text and return it translated to english. if text is already english just return the text as is. dont add extra text.:\n\n${text}`

  try {
    const result = await model.generateContent(prompt)
    const response = result.response
    const summary = response.text()
    console.log(text)
    return summary // 👈 THIS IS THE KEY
  } catch (err) {
    console.error('🛑 Error calling Firebase AI (Gemini):', err)
    return 'AI request failed due to an error.'
  }
}
