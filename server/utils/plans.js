const PLANS = Object.freeze([
  Object.freeze({ id: 'lifetime', label: 'Lifetime access', price: 5999 }),
]);
const PLAN_IDS = PLANS.map(plan => plan.id);

function findPlan(id) {
  return PLANS.find(plan => plan.id === id) || null;
}

module.exports = { PLANS, PLAN_IDS, findPlan };
