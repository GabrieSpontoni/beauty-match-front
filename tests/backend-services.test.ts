import { getBackendHealth } from '../app/[locale]/_services/getBackendHealth';
import { getBackendInfo } from '../app/[locale]/_services/getBackendInfo';

describe('backend services', () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_API_BASE_URL;
    jest.resetAllMocks();
  });

  it('should return backend health when response is ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ name: 'beauty-match-back', status: 'ok' }),
    } as Response);

    const result = await getBackendHealth();

    expect(result).toEqual({ name: 'beauty-match-back', status: 'ok' });
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/api/health', {
      cache: 'no-store',
    });
  });

  it('should return null for health when response is not ok', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'https://api.example.com';
    global.fetch = jest.fn().mockResolvedValue({ ok: false } as Response);

    const result = await getBackendHealth();

    expect(result).toBeNull();
    expect(global.fetch).toHaveBeenCalledWith('https://api.example.com/api/health', {
      cache: 'no-store',
    });
  });

  it('should return null for health when request throws', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('network error'));

    const result = await getBackendHealth();

    expect(result).toBeNull();
  });

  it('should return backend info when response is ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: 'Integracao front-back funcionando' }),
    } as Response);

    const result = await getBackendInfo();

    expect(result).toEqual({ message: 'Integracao front-back funcionando' });
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/api/info', {
      cache: 'no-store',
    });
  });

  it('should return null for info when response is not ok', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'https://api.example.com';
    global.fetch = jest.fn().mockResolvedValue({ ok: false } as Response);

    const result = await getBackendInfo();

    expect(result).toBeNull();
    expect(global.fetch).toHaveBeenCalledWith('https://api.example.com/api/info', {
      cache: 'no-store',
    });
  });

  it('should return null for info when request throws', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('network error'));

    const result = await getBackendInfo();

    expect(result).toBeNull();
  });
});
