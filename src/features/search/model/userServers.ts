import { useEffect, useMemo, useState } from 'react';
import { dnf } from '@/shared/api/dnf';
import { SERVER_NAME_MAP } from '@/shared/constants/servers';

export type ServerOption = { label: string; value: string };

export function useServers() {
  const [options, setOptions] = useState<ServerOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const staticServerOptions = useMemo<ServerOption[]>(
    () => [{ label: '전체', value: 'all' }, ...Object.entries(SERVER_NAME_MAP).filter(([v]) => v !== 'all').map(([value, label]) => ({ label, value }))],
    []
  );

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    dnf.get('/servers')
      .then((res) => {
        const rows = Array.isArray(res.data?.rows) ? res.data.rows : [];
        const serverOptions: ServerOption[] = rows.map((r: any) => ({
          label: r.serverName,
          value: r.serverId,
        }));
        const withAll: ServerOption[] = [{ label: '전체', value: 'all' }, ...serverOptions];
        if (isMounted) setOptions(withAll);
      })
      .catch((error) => {
        if (!isMounted) return;
        setError(error?.message ?? 'failed to load servers');
        setOptions(staticServerOptions);
      })
      .finally(() => isMounted && setLoading(false));

    return () => { isMounted = false; };
  }, []);

  return { options: options.length ? options : staticServerOptions, loading, error };
}