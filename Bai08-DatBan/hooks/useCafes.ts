import { useEffect, useState } from 'react';
import { fetchCafesPage, fetchLocalCafes } from '../services/api';
import type { Cafe } from '../types';

export default function useCafes() {
  const [cafes, setCafes] = useState<Cafe[]>([]);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [request, setRequest] = useState({ source: 'pages' });

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (request.source === 'api') {
          const items = await fetchLocalCafes();
          if (active) {
            setCafes(items);
            setMessage('Đã tải dữ liệu từ API.');
          }
          return;
        }

        let totalPages = 1;
        const all: Cafe[] = [];
        for (let page = 1; page <= totalPages; page++) {
          const result = await fetchCafesPage(page);
          if (!active) return;
          totalPages = result.totalPages;
          all.push(...result.items);
          setCafes([...all]);
          setProgress(page / totalPages);
        }
        await new Promise(resolve => setTimeout(resolve, 400));
      } catch {
        if (active) setMessage(request.source === 'api'
          ? 'Chưa tải được API. Vẫn giữ dữ liệu hiện có.'
          : 'Không tải được danh sách. Hãy thử lại.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [request]);

  function reload(source: 'pages' | 'api') {
    if (loading) return;
    setProgress(0);
    setMessage('');
    setLoading(true);
    setRequest({ source });
  }
  return { cafes, progress, loading, message, source: request.source, reload };
}
