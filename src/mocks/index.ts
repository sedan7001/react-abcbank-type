export async function initMocks() {
  if (typeof window === 'undefined') {
    // 서버사이드 중복 초기화 방지
    if ((global as any).__msw_initialized) return;
    (global as any).__msw_initialized = true;

    const { server } = await import('./server');
    server.listen({ onUnhandledRequest: 'bypass' });
    console.log('[MSW] Server-side mocking enabled.');
  } else {
    const { worker } = await import('./browser');
    await worker.start({
      onUnhandledRequest: 'bypass',
    });
  }
}
