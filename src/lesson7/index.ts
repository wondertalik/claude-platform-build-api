import 'dotenv/config';
import Anthropic from '@anthropic-ai/sdk';
import type { MessageParam } from '@anthropic-ai/sdk/resources';
import { addUserMessage } from '#core';

const client = new Anthropic();

const model = 'claude-haiku-5-5';

const messages = Array<MessageParam>();

addUserMessage(messages, 'Write a 1 sentence description of a fake database');

const stream = client.messages
  .stream({
    messages: messages,
    model: model,
    max_tokens: 1000
  })
  .on('text', (text) => {
    console.log(text);
  });

const messsage = await stream.finalMessage();
const textBlock = messsage.content.find((block) => block.type === 'text');
if (textBlock && textBlock.type === 'text') {
  console.log(textBlock.text);
}
