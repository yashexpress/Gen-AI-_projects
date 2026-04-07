import {ChatOpenAI} from '@langchain/openai'
import {ChatPromptTemplate} from '@langchain/core/prompts'
import {StringOutputParser, CommaSeparatedListOutputParser} from '@langchain/core/output_parsers'
import {StructuredOutputParser} from 'langchain/output_parsers'

const model = new ChatOpenAI({
    modelName: 'gpt-3.5-turbo',
    temperature: 0.8,
    maxTokens: 700,
    verbose: false
});

async function stringParser(){
    const prompt = ChatPromptTemplate.fromTemplate(
        'Write a short description for the following product: {product_name}'
    );

    const parser = new StringOutputParser();

    // Creating a chain: connecting the model with the prompt
    const chain = prompt.pipe(model).pipe(parser);

    const response = await chain.invoke({
        product_name: 'bicycle'
    })

    console.log(response);
}

async function commaSeparatedParser(){
    const prompt = ChatPromptTemplate.fromTemplate(
        'Provide the first 5 ingredients, separated by commas, for: {word}'
    );

    const parser = new CommaSeparatedListOutputParser();

    // Creating a chain: connecting the model with the prompt
    const chain = prompt.pipe(model).pipe(parser);

    const response = await chain.invoke({
        word: 'bread'
    })

    console.log(response);
}

async function structuredParser(){
    const templatePrompt = ChatPromptTemplate.fromTemplate(`
    Extract information from the following phrase.
    Formatting instructions: {format_instructions}
    Phrase: {phrase}
    `);

    const outputParser = StructuredOutputParser.fromNamesAndDescriptions({
        name: 'The name of the person',
        likes: 'what the person likes'
    })

    const chain = templatePrompt.pipe(model).pipe(outputParser);

    const result = await chain.invoke({
        phrase: 'John likes Pineapple pizza',
        format_instructions: outputParser.getFormatInstructions()
    });

    console.log(result)

}

//stringParser();
//commaSeparatedParser();
structuredParser();
