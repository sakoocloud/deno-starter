const port = Number(Deno.env.get('PORT') ?? 8000);

Deno.serve({ hostname: '0.0.0.0', port }, (request) => {
  switch (new URL(request.url).pathname) {
    case '/':
      return new Response('Hello from Deno on SakooCloud!\n');
    case '/healthz':
      return new Response('ok\n');
    default:
      return new Response('Not found\n', { status: 404 });
  }
});
