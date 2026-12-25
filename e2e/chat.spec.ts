import { expect, test } from '@playwright/test';

test('chat API rejects invalid payloads before calling the model', async ({
  request,
}) => {
  const empty = await request.post('/api/chat', { data: { message: '' } });
  expect(empty.status()).toBe(400);

  const missing = await request.post('/api/chat', { data: {} });
  expect(missing.status()).toBe(400);

  const tooLong = await request.post('/api/chat', {
    data: { message: 'x'.repeat(1001) },
  });
  expect(tooLong.status()).toBe(400);

  const badHistory = await request.post('/api/chat', {
    data: { message: 'Hello', history: [{ role: 'system', text: 'nope' }] },
  });
  expect(badHistory.status()).toBe(400);

  const invalidJson = await request.post('/api/chat', {
    headers: { 'Content-Type': 'application/json' },
    data: 'not-json',
  });
  expect(invalidJson.status()).toBe(400);
});

test('assistant shows a single reply bubble while the response loads', async ({
  page,
}) => {
  await page.route('**/api/chat', async (route) => {
    // Hold the response open so the loading state is observable.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.fulfill({
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: "He's busy shipping portfolio case studies!",
    });
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Open AI assistant' }).click();

  const dialog = page.getByRole('dialog');
  const assistantBubbles = dialog.locator('[aria-live="polite"] > .justify-start');

  await dialog
    .getByRole('textbox', { name: 'Message' })
    .fill('What is Steven working on?');
  await dialog.getByRole('button', { name: 'Send message' }).click();

  // While loading: just the greeting plus one loading bubble — no extra
  // blank bubble rendered alongside the thinking indicator.
  await expect(assistantBubbles).toHaveCount(2);
  await expect(assistantBubbles.nth(1)).toContainText('Assistant is thinking');

  // The same bubble then fills with the streamed reply.
  await expect(assistantBubbles.nth(1)).toContainText(
    "He's busy shipping portfolio case studies!",
  );
  await expect(assistantBubbles).toHaveCount(2);
});

test('sending mid-stream stops the first reply and keeps the second one loading', async ({
  page,
}) => {
  // Playwright cannot fulfill a route in chunks, so stub fetch with streams that
  // stay open until the test releases them or the request is aborted.
  await page.addInitScript(() => {
    const realFetch = window.fetch;
    const streams: ReadableStreamDefaultController<Uint8Array>[] = [];
    const encoder = new TextEncoder();
    Object.assign(window, {
      pushReply: (index: number, text: string) =>
        streams[index].enqueue(encoder.encode(text)),
      endReply: (index: number) => streams[index].close(),
    });
    const stubbedFetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      if (input !== '/api/chat') return realFetch(input, init);
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          streams.push(controller);
          init?.signal?.addEventListener('abort', () =>
            controller.error(new DOMException('Aborted', 'AbortError')),
          );
        },
      });
      return new Response(body, { status: 200 });
    };
    Object.assign(window, { fetch: stubbedFetch });
  });
  type StreamWindow = Window & {
    pushReply: (index: number, text: string) => void;
    endReply: (index: number) => void;
  };

  await page.goto('/');
  await page.getByRole('button', { name: 'Open AI assistant' }).click();

  const dialog = page.getByRole('dialog');
  const replies = dialog.locator('[aria-live="polite"] > .justify-start');
  const input = dialog.getByRole('textbox', { name: 'Message' });
  const send = dialog.getByRole('button', { name: 'Send message' });

  await input.fill('First question');
  await send.click();
  await expect(replies.nth(1)).toContainText('Assistant is thinking');
  await page.evaluate(() =>
    (window as unknown as StreamWindow).pushReply(0, 'Partial first reply'),
  );
  await expect(replies.nth(1)).toContainText('Partial first reply');

  await input.fill('Second question');
  await send.click();
  await expect(replies.nth(1)).toContainText('(stopped)');
  await expect(replies.nth(2)).toContainText('Assistant is thinking');
  await expect(replies.nth(2)).not.toContainText('(stopped)');

  await page.evaluate(() => {
    const w = window as unknown as StreamWindow;
    w.pushReply(1, 'Complete second reply');
    w.endReply(1);
  });
  await expect(replies.nth(2)).toHaveText('Complete second reply');
  await expect(replies.nth(1)).toContainText('Partial first reply');
});
