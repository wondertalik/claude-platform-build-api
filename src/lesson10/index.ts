import 'dotenv/config';
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';

function generate_dataset() {
  const prompt = `
Generate an evaluation dataset for a prompt evaluation. The dataset will be used to evaluate prompts that generate Python, JSON, or Regex specifically for AWS-related tasks. Generate an array of JSON objects, each representing task that requires Python, JSON, or a Regex to complete.

Example output:
\`\`\`json
[
  {
    "task": "Description of task",
  },
  ...additional
]
\`\`\`

* Focus on tasks that can be solved by writing a single Python function, a single JSON object, or a single regex
* Focus on tasks that do not require writing much code

Please generate 3 objects.
    `;

  const client = new Anthropic();
  const tasks = z.array(
    z.object({
      task: z.string()
    })
  );

  const message = client.messages.create({
    model: 'claude-haiku-5-5',
    max_tokens: 1000,
    messages: [],
    output_config: { format: zodOutputFormat(tasks) }
  });
}
