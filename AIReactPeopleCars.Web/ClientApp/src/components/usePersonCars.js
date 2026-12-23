import { useEffect, useState } from 'react';
import { api } from './api';

export default function usePersonCars(id) {
    const [person, setPerson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        setLoading(true); setError(''); setPerson(null);
        api(`/people/${encodeURIComponent(id)}/cars`, { signal: controller.signal }).then(setPerson)
            .catch(e => { if (e.name !== 'AbortError') setError(e.message); })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, [id]);
    return { person, loading, error };
}
