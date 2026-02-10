import { useEffect, useState } from 'react';
import { http } from '@/shared/api/http';
import type { Option } from './types';

export function useSearchOptions(resourcePath: string) {
  const [options, setOptions] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    http
      .get(resourcePath)
      .then((res) => {
        const rawItems = Array.isArray(res.data) ? res.data : [];
        const optionList: Option[] = rawItems.map((item: unknown) => {
          if (typeof item === 'string') return { label: item, value: item };
          const obj = item as Record<string, unknown>;
          const label = (obj.label ?? obj.name ?? obj.value ?? obj.id ?? '') as string;
          const value = (obj.value ?? obj.id ?? obj.code ?? obj.label ?? '') as string;
          return { label: String(label), value: String(value) };
        });
        if (isMounted) setOptions(optionList);
      })
      .catch((error) => isMounted && setError(error?.message ?? '옵션 목록을 불러오지 못했습니다.'))
      .finally(() => isMounted && setLoading(false));

    return () => {
      isMounted = false;
    };
  }, [resourcePath]);

  return { options, loading, error };
}