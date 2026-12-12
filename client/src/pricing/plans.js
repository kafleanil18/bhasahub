import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/apiClient';

export const PLANS = [{ id: 'lifetime', label: 'Lifetime access', price: 5999 }];
export const formatRs = amount => `NPR ${Math.round(amount).toLocaleString('en-IN')}`;
export const planLabel = id => PLANS.find(plan => plan.id === id)?.label || id?.replace('-', ' ');

// Today's plans and prices. Wait for the server price before offering checkout.
export function usePlans() {
  const [plans, setPlans] = useState([]);
  useEffect(() => {
    let active = true;
    apiFetch('/api/plans', { auth: false })
      .then(response => (response.ok ? response.json() : null))
      .then(rows => {
        if (!active) return;
        if (!Array.isArray(rows) || !rows.some(row => row.id === 'lifetime' && row.price > 0)) throw new Error();
        setPlans(PLANS.map(plan => {
          const row = rows.find(item => item.id === plan.id);
          return row && Number.isFinite(row.price) ? { ...plan, price: row.price } : plan;
        }));
      })
      .catch(() => { if (active) setPlans(null); });
    return () => { active = false; };
  }, []);
  return plans ?? [];
}
