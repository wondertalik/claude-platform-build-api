import 'dotenv/config';
import { z } from 'zod';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import Anthropic from '@anthropic-ai/sdk';
import { type MessageParam } from '@anthropic-ai/sdk/resources';
import { addUserMessage } from '#core';

// The example is different, the academy lesson is about 4.5,
// so using stop_sequences is not an option
//
//   error: {
//     type: 'error',
//     error: {
//       type: 'invalid_request_error',
//       message: 'This model does not support assistant message prefill. The conversation must end with a user message.'
//     },
//     request_id: 'req_011ChxPegKjkBWMYDtwvSg9A'
//   },
//   apiMessage: 'This model does not support assistant message prefill. The conversation must end with a user message.',
//   type: 'invalid_request_error',
//   errorCode: null,
//   details: null
// }

const client = new Anthropic();

const contactInfoSchema = z.object({
  name: z.string(),
  eventPattern: z.object({
    source: z.array(z.string()),
    'detail-type': z.array(z.string()),
    detail: z
      .object({
        state: z.array(z.string())
      })
      .optional()
  })
});

const model = 'claude-haiku-5-5';

async function chat(messages: MessageParam[], system?: string) {
  const message = await client.messages.parse({
    model,
    max_tokens: 16000,
    messages,
    system,
    output_config: { format: zodOutputFormat(contactInfoSchema) }
  });

  if (!message.parsed_output) {
    throw new Error(`No parsed output (stop_reason: ${message.stop_reason})`);
  }

  return message.parsed_output;
}

const messages = Array<MessageParam>();

addUserMessage(messages, 'Generate a very short event bridge rule as json');

const response = await chat(messages);

console.log(JSON.stringify(response, null, 2));
