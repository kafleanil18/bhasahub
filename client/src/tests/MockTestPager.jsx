import { useState } from 'react';
import './MockTestPager.css';

// Mock test lists show this many tests per page.
export const MOCK_TESTS_PER_PAGE = 5;

// One page of `items`. The page goes back to 1 whenever `resetKey` changes (a new filter, say), and
// stays in range when the list shrinks.
export function useMockTestPage(items, resetKey = '') {
  const [page, setPage] = useState(1);
  const [key, setKey] = useState(resetKey);
  if (key !== resetKey) { setKey(resetKey); setPage(1); }
  const pages = Math.max(1, Math.ceil(items.length / MOCK_TESTS_PER_PAGE));
  const current = Math.min(page, pages);
  const start = (current - 1) * MOCK_TESTS_PER_PAGE;
  return { page: current, pages, setPage, total: items.length, start, visible: items.slice(start, start + MOCK_TESTS_PER_PAGE) };
}

// Previous / page numbers / Next under a mock test list. Nothing shows when everything fits on one page.
export default function MockTestPager({ paging, onChange, label = 'Mock test pages', tone }) {
  const { page, pages, total, start, visible, setPage } = paging;
  if (pages <= 1) return null;
  const go = next => { setPage(next); onChange?.(next); };
  return <nav className={`mock-test-pager${tone === 'light' ? ' is-light' : ''}`} aria-label={label}>
    <p aria-live="polite">Showing {start + 1}–{start + visible.length} of {total}</p>
    <div>
      <button type="button" disabled={page <= 1} onClick={() => go(page - 1)}>Previous</button>
      {Array.from({ length: pages }, (_, index) => index + 1).map(number => <button
        key={number}
        type="button"
        className={number === page ? 'is-current' : ''}
        aria-current={number === page ? 'page' : undefined}
        aria-label={`Page ${number}`}
        onClick={() => go(number)}
      >{number}</button>)}
      <button type="button" disabled={page >= pages} onClick={() => go(page + 1)}>Next</button>
    </div>
  </nav>;
}
