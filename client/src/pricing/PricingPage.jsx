import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInPath } from '../navigation/paths';
import { formatRs, planLabel, usePlans } from './plans';
import { FEATURE_GROUPS } from './features';
import Checkout from './Checkout';
import './PricingPage.css';

const API = `${window.API_BASE_URL}/api/plans`;
import ContactLinks from '../components/ContactLinks';
import { CONTACT_PHONE } from '../components/contactPhone';
import { apiFetch } from '../lib/apiClient';
const formatDate = value => new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

async function call(path = '', options = {}) {
  const response = await apiFetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

function Check() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>;
}

export default function PricingPage({ user }) {
  const navigate = useNavigate();
  const student = user?.role === 'student';
  const staff = !!user && !student;
  const plans = usePlans();
  const [status, setStatus] = useState({ pass: null, request: null });
  const [statusReady, setStatusReady] = useState(!student);
  const [loading, setLoading] = useState(student);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const noticeRef = useRef(null);

  const load = useCallback(async () => {
    if (!student) return;
    try { setStatus(await call('/my')); setStatusReady(true); setError(''); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [student]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => { if (notice) noticeRef.current?.focus(); }, [notice]);

  const pending = status.request?.status === 'pending' ? status.request : null;
  // A payment sent from checkout, waiting for an admin to check it. A pending request without one
  // dates from before checkout: the student still has to pay for it.
  const checking = pending?.payment?.method ? pending : null;
  const [checkoutPlan, setCheckoutPlan] = useState(null);
  const choose = plan => {
    if (!user) { navigate(signInPath('/pricing')); return; }
    if (!student || busy || checking) return;
    setError(''); setNotice('');
    setCheckoutPlan(plan);
  };
  const paymentSent = request => {
    setStatus(previous => ({ ...previous, request: { ...request, payment: { method: request.payment?.method, submittedAt: request.payment?.submittedAt } } }));
  };
  const closeCheckout = () => {
    const sent = status.request?.status === 'pending' && status.request?.payment?.method && checkoutPlan;
    setCheckoutPlan(null);
    if (sent) setNotice(`Thank you. We’re checking your payment for the ${checkoutPlan.label} plan and will start it as soon as it’s confirmed.`);
  };
  const cancel = async () => {
    if (busy) return;
    setBusy('cancel'); setError(''); setNotice('');
    try { await call('/requests/my', { method: 'DELETE' }); setStatus(previous => ({ ...previous, request: null })); setNotice('Your plan request was cancelled.'); }
    catch (err) { setError(err.message); }
    finally { setBusy(''); }
  };

  return <main className="pricing-page" aria-labelledby="pricing-title">
    <div className="container pricing-inner">
      <header className="pricing-intro">
        <p className="pricing-eyebrow">One-time payment</p>
        <h1 id="pricing-title">Pay once. <em>Learn for life.</em></h1>
        <p>Unlock every HSK course, the whole practice studio and every mock test. No subscriptions, renewals or automatic charges.</p>
      </header>

      {notice && <div className="pricing-banner is-success" role="status" tabIndex={-1} ref={noticeRef}>{notice}</div>}
      {error && <div className="pricing-banner is-error" role="alert">{error}</div>}
      {student && !loading && status.pass && <div className="pricing-banner is-active" role="status">
        {status.pass.plan === 'lifetime' ? <strong>Your lifetime access is active.</strong> :
          <strong>Limited access · {Math.max(0, Math.ceil((new Date(status.pass.expiresAt) - Date.now()) / 86400000))} days left, until {formatDate(status.pass.expiresAt)}.</strong>}
      </div>}
      {student && !loading && checking && <div className="pricing-banner is-pending" role="status">
        <div><strong>We’re checking your payment for the {planLabel(checking.plan)} plan{checking.liveClass ? ' with live classes' : ''}.</strong> You sent it{checking.payment.submittedAt ? ` on ${formatDate(checking.payment.submittedAt)}` : ''}. Your courses, the practice studio and every mock test unlock as soon as it’s confirmed, usually within a day.</div>
      </div>}
      {student && !loading && pending && !checking && <div className="pricing-banner is-pending" role="status">
        <div>Your previous request has no payment attached. You can choose lifetime access below.</div>
        <button type="button" className="pricing-link" onClick={cancel} disabled={!!busy}>{busy === 'cancel' ? 'Cancelling…' : 'Cancel request'}</button>
      </div>}
      {student && !loading && status.request?.status === 'denied' && !status.pass && <div className="pricing-banner" role="status">Your last plan request wasn’t approved. You can choose a plan again, or message us if you have a question.</div>}

      <section className="pricing-grid" aria-label="Plans">
        {!plans.length && <p role="status">Waiting for the current price. If it doesn’t appear, refresh the page.</p>}
        {plans.map(plan => {
          const active = status.pass?.plan === 'lifetime';
          return <article key={plan.id} className={`pricing-card ${active ? 'is-active' : 'is-featured'}`} aria-labelledby="plan-lifetime">
            <div className="pricing-card-top">
              <h2 id="plan-lifetime">{plan.label}</h2>
              <span className="pricing-badge">{active ? 'Active' : 'All courses'}</span>
            </div>
            <p className="pricing-price"><strong>{formatRs(plan.price)}</strong><span>one time</span></p>
            <p className="pricing-monthly">Study at your own pace. Your access never expires.</p>
            {active ? <p className="pricing-active-until"><Check/> Lifetime access confirmed</p>
              : <button type="button" className="pricing-choose" disabled={staff || !!checking || !!busy || loading || !statusReady} onClick={() => choose(plan)}>
                {checking ? 'Payment being checked' : !user ? 'Sign in to get lifetime access' : 'Get lifetime access'}
              </button>}
          </article>;
        })}
      </section>

      <section className="pricing-features" aria-labelledby="pricing-features-title">
        <header className="pricing-features-intro">
          <p className="pricing-eyebrow">What you get</p>
          <h2 id="pricing-features-title">Everything on the platform</h2>
          <p>Courses, exam practice, nine practice tools and progress tracking, all in one place. A plan unlocks every HSK course, the whole practice studio and every mock test. A free account includes one full HSK 1 mock test, and you can ask for a free week of the practice studio and the other mock tests.</p>
        </header>
        <div className="pricing-feature-groups">
          {FEATURE_GROUPS.map(group => <article key={group.id} className={`pricing-feature-group is-${group.id}`} aria-labelledby={`features-${group.id}`}>
            <div className="pricing-feature-head">
              <span className="pricing-feature-mark" lang="zh-CN" aria-hidden="true">{group.mark}</span>
              <div><h3 id={`features-${group.id}`}>{group.title}</h3><p>{group.summary}</p></div>
            </div>
            <ul>{group.items.map(([title, description, tag]) => <li key={title}><Check/><div><strong>{title}{tag && <span className="pricing-feature-tag">{tag}</span>}</strong><span>{description}</span></div></li>)}</ul>
            {group.action && CONTACT_PHONE && <div className="pricing-feature-action"><span>{group.action}</span><ContactLinks/></div>}
          </article>)}
        </div>
      </section>

      <section className="pricing-steps" aria-labelledby="pricing-steps-title">
        <h2 id="pricing-steps-title">How it works</h2>
        <ol>
          <li><span aria-hidden="true">1</span><div><strong>Choose how to pay</strong><p>Select bank transfer or merchant QR.</p></div></li>
          <li><span aria-hidden="true">2</span><div><strong>Pay</strong><p>Pay from your own bank or wallet app, using the account or QR we show you.</p></div></li>
          <li><span aria-hidden="true">3</span><div><strong>Upload the screenshot</strong><p>A screenshot of your payment is required, so we can check it.</p></div></li>
          <li><span aria-hidden="true">4</span><div><strong>Start learning</strong><p>Every course, practice tool and mock test unlocks once your payment is confirmed.</p></div></li>
        </ol>
      </section>
    </div>
    {checkoutPlan && <Checkout key={checkoutPlan.id} plan={checkoutPlan} onSubmitted={paymentSent} onClose={closeCheckout} />}
  </main>;
}
