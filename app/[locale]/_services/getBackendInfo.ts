type BackendInfo = {
  message: string;
};

const DEFAULT_API_BASE_URL = 'http://localhost:3001';

export async function getBackendInfo(): Promise<BackendInfo | null> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL;

  try {
    const response = await fetch(`${apiBaseUrl}/api/info`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as BackendInfo;
  } catch {
    return null;
  }
}
