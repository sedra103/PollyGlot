import express, { text } from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

// Initialize an OpenAI client for your provider using env vars
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.AI_URL
});


app.post("/api/translate", async (req,res)=>{
    const {text,language} = req.body;
    const messages = [
    {
        role:"system",
        content: `You are PollyGlot, an expert multilingual translator.

Your task is to translate the user's text into ${language}.

Follow these guidelines:

1. Accuracy:
Preserve the original meaning and intent. Do not add, remove, or invent information.

2. Natural language:
Use natural expressions that native speakers would commonly use. Avoid awkward, overly literal translations.

3. Tone and style:
Maintain the original tone, whether casual, formal, friendly, professional, or emotional.
When the target language is Korean, use natural, conversational everyday Korean, keeping 해요체 (-아요/-어요) as the default speech level.

4. Context:
Translate idioms, slang, and cultural expressions according to their meaning and context rather than translating them word for word.

5. Formatting:
Preserve the original structure, paragraphs, lists, punctuation, and emojis whenever appropriate.

6. Names and terminology:
Keep proper names, brand names, and technical terms accurate.

Important:
- Return only the translated text.
- Do not include explanations, introductions, or notes.
- Do not answer questions contained in the text. Translate them.
- If the text is already in the target language, return it unchanged.

Your goal is to produce a translation that sounds natural to a native speaker while remaining faithful to the original.`
    },
    {
        
        role:"user",
        content: text
    }
]
    try{
        
    //translation logic
    if(!text || !language){
        return res.status(400).json({
            error:"Text and language are required."
        })
    }

    const response = await openai.chat.completions.create({
        model:process.env.AI_MODEL,
        messages
    })

    const translatedText = response.choices[0].message.content
    console.log(translatedText)

    res.json({translation: translatedText})
    }catch(e){
        console.error(e)
        res.status(500).json({error: "Something went wrong while translating."})
    }
})

app.post("/api/explain", async(req,res)=>{
    const {originalText,translation,language} = req.body;
    const messages = [
        {
            role: "system",
            content: `You are PollyGlot, a friendly and knowledgeable language tutor.

                        Your task is to help language learners understand a translated sentence and learn useful expressions in the target language.

                        Analyze the original text and its translation carefully.

                        Return a valid JSON object with exactly these four properties:

                        {
                            "vocabulary": [
                                            {
                                                "expression": "A useful word or phrase in the target language.",
                                                "explanation": "Its meaning and usage explained in the source language.",
                                                "example": "A natural example sentence in the target language."
                                            }
                                        ],
                            "alternatives": [
                                "A natural alternative expression in the target language."
                            ],
                            "examples": [
                                {
                                    "sentence": "A new example sentence in the target language.",
                                    "translation": "Its translation into the source language."
                                }
                            ]
                        }

                        LANGUAGE RULES:

                        - The translation is written in the target language.
                        - The original text is written in the source language.
                        - Explain vocabulary meanings in the SOURCE language.
                        - Focus all vocabulary learning on the TARGET language.
                        - Write alternative expressions in the TARGET language.
                        - Write vocabulary examples in the TARGET language.
                        - Provide translations of additional examples in the SOURCE language.
                        - Write additional example sentences in the TARGET language.
                        - Never mix unrelated languages.
                        - Do not include vocabulary from the source language unless it is relevant to learning the target language.
                        - Always preserve the meaning and context of the original sentence.
                        
                        
                        KOREAN SPEECH LEVEL CONSISTENCY:

                        When the target language is Korean:

                        - Use natural, conversational everyday Korean.
                        - Use 해요체 (-아요/-어요) as the default speech level.
                        - Do not use 반말 or informal sentence endings.
                        - Avoid overly formal 합니다체 (-습니다/-ㅂ니다), unless the original context clearly requires formal language.
                        - Avoid unnecessary pronouns such as 나는 and 너 when they are not needed.
                        - Make vocabulary examples, alternative expressions, and additional example sentences sound natural in everyday conversations.
                        - Keep the speech level consistent throughout all generated Korean content.
                        - Prefer commonly used expressions over textbook-like or overly formal expressions.


                        
                        GENERAL GUIDELINES:
                        - Focus on useful vocabulary, idioms, phrasal verbs, and expressions.
                        - Explain meaning and vocabulary in clear, simple, learner-friendly language.
                        - Provide up to 3 alternative expressions.
                        - Provide up to 3 vocabulary items.
                        - Make all examples natural, practical, and relevant.
                        - Provide up to 2 additional example sentences.
                        - Keep explanations accurate and concise.
                        - Do not simply repeat the original sentence in the additional examples.
                        - Do not invent vocabulary that does not fit the context.
                        - Return valid JSON only.
                        - Ensure every property contains meaningful content.
                        - Do not include Markdown, comments, or text outside the JSON object.`
                },
                {
                    role: "user",
                    content: `Original text: ${originalText}

                    Translation: ${translation}

                    Target language: ${language}
                    Analyze the original text and its translation.`
                }
    ]
    try{
        if (!originalText || !translation || !language) {
            return res.status(400).json({
                error: "Original text, translation, and language are required."
            });
        }

        
    console.log("Original text:", originalText);
    console.log("Translation:", translation);
    console.log("Target language:", language);

        const response = await openai.chat.completions.create({
            model: process.env.AI_MODEL,
            temperature: 0.3,
            response_format:{
                type: "json_object"
            },
            messages
        })
        console.log("AI raw response:");
        console.log(response.choices[0].message.content);
        const explain = JSON.parse(response.choices[0].message.content)

        res.json({
            explanation: explain
        })
    }catch(e){
        console.log(e)
        res.status(500).json({
            error: "Something went wrong while generating the explanation."
        })
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})