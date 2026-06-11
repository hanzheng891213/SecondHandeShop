export default {
  async fetch(request: Request, env: any): Promise<Response> {
    try {
      const assets = env.ASSETS;
      if (!assets) {
        return new Response('ASSETS binding not found', { status: 500 });
      }

      let response = await assets.fetch(request);
      if (response.status !== 404) return response;

      return assets.fetch(new Request(new URL('/index.html', request.url)));
    } catch (e: any) {
      return new Response(`Worker error: ${e.message}\n${e.stack || ''}`, {
        status: 500,
        headers: { 'content-type': 'text/plain' },
      });
    }
  },
};
