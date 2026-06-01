import { getBackendHealth } from './_services/getBackendHealth';
import { getBackendInfo } from './_services/getBackendInfo';

export default async function HomePage() {
  const backendHealth = await getBackendHealth();
  const backendInfo = await getBackendInfo();

  return (
    <main>
      <h1>Beauty Match</h1>
      <p>Base inicial do front-end em Next.js</p>
      <p>
        Back-end:{' '}
        {backendHealth
          ? `${backendHealth.name} (${backendHealth.status})`
          : 'indisponivel'}
      </p>
      <p>Mensagem da API: {backendInfo?.message ?? 'sem resposta'}</p>
    </main>
  );
}
