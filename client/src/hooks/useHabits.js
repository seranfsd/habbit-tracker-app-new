import { useEffect, useState } from 'react';
import { getHabits, errMsg } from '../services/api';

export default function useHabits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    getHabits().then(setHabits).catch((e) => setError(errMsg(e))).finally(() => setLoading(false));
  }, []);
  return { habits, setHabits, loading, error, setError };
}
