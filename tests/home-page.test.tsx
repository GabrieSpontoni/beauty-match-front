import { render, screen } from '@testing-library/react';
import HomePage from '../app/[locale]/page';

describe('HomePage', () => {
  it('should render app title', async () => {
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ name: 'beauty-match-back', status: 'ok' }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'Integracao front-back funcionando' }),
      } as Response);

    global.fetch = fetchMock;

    const page = await HomePage();

    render(page);

    expect(screen.getByRole('heading', { name: 'Beauty Match' })).toBeInTheDocument();
    expect(
      screen.getByText('Back-end: beauty-match-back (ok)'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Mensagem da API: Integracao front-back funcionando'),
    ).toBeInTheDocument();
  });

  it('should render fallback when backend is unavailable', async () => {
    const fetchMock = jest.fn().mockRejectedValue(new Error('network error'));
    global.fetch = fetchMock;

    const page = await HomePage();
    render(page);

    expect(screen.getByText('Back-end: indisponivel')).toBeInTheDocument();
    expect(screen.getByText('Mensagem da API: sem resposta')).toBeInTheDocument();
  });
});
