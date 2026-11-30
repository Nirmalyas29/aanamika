import { useCallback, useEffect, useState } from 'react';

/** Loads a list and reloads it after each change; an expired login returns to the form. */
export function useAdminList(load, key, onExpired) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  const fail = useCallback(
    (err) => (err.status === 401 ? onExpired() : setError(err.message)),
    [onExpired]
  );
  const refresh = useCallback(
    () => load().then((data) => setItems(data[key])).catch(fail),
    [load, key, fail]
  );
  useEffect(() => {
    refresh();
  }, [refresh]);

  const run = async (action) => {
    setError('');
    try {
      await action();
      await refresh();
      return true;
    } catch (err) {
      fail(err);
      return false;
    }
  };
  return { items, error, run, refresh };
}
