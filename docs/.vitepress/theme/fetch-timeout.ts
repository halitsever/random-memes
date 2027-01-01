export interface Options { seconds: number; retries: number; cancel: boolean; body: 'json' | 'text' }

const MESSAGES = (cancel: boolean) => `  if (error.name === "TimeoutError") console.log("The server took too long.");
${cancel ? '  else if (error.name === "AbortError") console.log("Cancelled.");\n' : ''}  else console.log("Failed:", error.message);`

/** Writes a helper that gives up after a set time, with a call that shows each way it can end. */
export function write({ seconds, retries, cancel, body }: Options): string {
  const name = body === 'json' ? 'getJson' : 'getText'
  const ms = Math.round(seconds * 1000)
  const timeout = `AbortSignal.timeout(${ms})`
  const signal = cancel ? `AbortSignal.any([signal, ${timeout}])` : timeout
  const args = cancel ? 'url, signal' : 'url'
  const request = (pad: string) =>
    [`const res = await fetch(url, { signal: ${signal} });`, 'if (!res.ok) throw new Error(`HTTP ${res.status}`);', `return ${retries ? 'await ' : ''}res.${body}();`].map((l) => pad + l).join('\n')
  const helper = retries
    ? `async function ${name}(${args}) {
  for (let attempt = 0; ; attempt++) {
    try {
${request('      ')}
    } catch (error) {
      // A TypeError is a network failure. HTTP errors${cancel ? ' and a cancelled request' : ''} are not tried again.
      const again = error.name === "TimeoutError" || error.name === "TypeError";
      if (!again || attempt === ${retries}) throw error;
      await new Promise((done) => setTimeout(done, 1000 * 2 ** attempt));
    }
  }
}`
    : `async function ${name}(${args}) {
${request('  ')}
}`
  return `${helper}

${cancel ? 'const user = new AbortController(); // call user.abort() from your Cancel button\n' : ''}try {
  const data = await ${name}("https://example.com/api"${cancel ? ', user.signal' : ''});
  console.log(data);
} catch (error) {
${MESSAGES(cancel)}
}
`
}

/** The longest time the call can take, pauses between tries included. */
export const longest = ({ seconds, retries }: Options) => seconds * (retries + 1) + (2 ** retries - 1)
