import { useEffect, useState } from 'react';

export function useLocalStorageState(initialValue, storageLoader, storageSaver) {
  const [state, setState] = useState(() => storageLoader() ?? initialValue);

  useEffect(() => {
    storageSaver(state);
  }, [state, storageSaver]);

  return [state, setState];
}
