// Demo responses used when VITE_GOOGLE_KEY is not configured
const agentResponses = {
  CEO: {
    responses: [
      `### Strategic Vision & Market Analysis

**Market Opportunity**
This concept addresses sustained consumer demand for direct, transparent sourcing. Initial wedge: dense metro areas where convenience and provenance command a clear margin.

**Target Audience**
- Health-conscious households (25–45)
- Environmentally aware families buying weekly staples
- Busy professionals seeking reliable quality without grocery markup

**Competitive Advantage**
- Direct producer-to-buyer margin capture
- Real-time inventory and dynamic route batching
- Verified producer profiles with transparent sourcing metrics

**Go-to-Market Strategy**
1. Onboard 50 supply partners across 3 pilot neighborhoods
2. Launch with zero-fee consumer trial and transparent take-rate for producers
3. Drive acquisition through local community hubs and recurring referral credits
4. Expand to 10 metros once unit retention exceeds 60% at 90 days

**Key Risks**
Seasonal supply volatility, cold-chain logistics cost, and early marketplace liquidity balance.`,

      `### Vision Refinement & Strategic Positioning

**Core Mission**
Give independent producers direct distribution economics while giving urban buyers reliable same-day access.

**Positioning**
- Lead with freshness guarantees and transparent producer payouts
- Anchor trust with verified batch dates and customer reviews
- Convert one-off buyers into weekly recurring baskets

**Revenue Streams**
1. Marketplace transaction fee (10% take rate)
2. Featured producer placement and demand analytics
3. Recurring weekly subscription bundles
4. B2B office pantry partnerships

**Target Metrics**
- Customer acquisition cost: < $25
- Average order value: > $38
- 30-day repeat purchase rate: > 60%
- Producer retention: > 90% quarterly`,
    ],
  },
  CTO: {
    responses: [
      `### Technical Architecture & MVP Plan

**Recommended Stack**
- **Client**: React (Web) + React Native / Expo (iOS & Android)
- **API & Workers**: Node.js + TypeScript with PostgreSQL and Redis
- **Infrastructure**: Managed Postgres, object storage CDN, Stripe Connect for split payouts

**MVP Scope (Weeks 1–12)**
1. Account auth and verified producer onboarding
2. Geo-indexed catalog search with real-time stock counts
3. Cart, scheduled delivery windows, and Stripe Connect checkout
4. Order state machine with live fulfillment updates

**Technical Risks & Mitigations**
- **Inventory race conditions**: Atomic Postgres stock reservations with short checkout TTL
- **Route efficiency**: Batch orders by postal zone and time window before dispatch
- **Payment compliance**: Offload KYC/payouts to Stripe Connect

**Security & Reliability**
Enforce role-based access control, signed webhooks, rate limiting at the edge, and automated daily database backups.`,

      `### Phase 2 Architecture & Scaling Strategy

**Platform Evolution**
- **Demand forecasting**: Time-series inventory alerts for supply partners
- **Search & ranking**: Hybrid geo + semantic filtering for seasonal discovery
- **Observability**: OpenTelemetry tracing, structured logs, and P95 latency alerts

**Performance Baseline**
- Edge-cached catalog pages and responsive image sizing (\`srcset\` / WebP)
- Indexed spatial queries (PostGIS) for sub-50ms radius lookups
- Idempotent background job queues for notifications and payouts

**Data Governance**
Maintain strict PII isolation, audit logs for financial mutations, and GDPR/CCPA export and deletion endpoints.`,
    ],
  },
  CMO: {
    responses: [
      `### Marketing Strategy & Positioning

**Brand Identity**
- **Promise**: Direct from independent producers, delivered the same day
- **Tone**: Concrete, transparent, grounded — zero exaggerated claims
- **Tagline**: Know where your order comes from

**Acquisition Channels**
1. **Local SEO**: Landing pages per neighborhood and seasonal category
2. **Creator & Chef Partnerships**: Weekly recipe drops using live platform inventory
3. **Neighborhood Sampling**: QR-tracked weekend pop-ups with first-order credit
4. **Lifecycle Email**: Harvest availability alerts and smart reorder reminders

**Launch Campaign**
- Highlight 10 founding producers with short origin profiles
- Give $15 / Get $15 two-sided referral loop unlocked after first delivery
- Publish weekly price-and-freshness comparison breakdowns`,

      `### Growth Loops & Retention Plan

**Retention Mechanics**
- One-click weekly basket templates based on past orders
- Predictable delivery-day reminders via SMS/push
- Early access to limited-batch seasonal drops for subscribers

**Referral & Community**
- Neighborhood group-buy thresholds that waive delivery fees
- Verified buyer reviews tied to completed orders
- Producer spotlight newsletters driving organic word-of-mouth

**Measurement**
Track payback period by channel, Week-4 cohort retention, and referral k-factor weekly.`,
    ],
  },
  CFO: {
    responses: [
      `### Financial Model & Unit Economics

**Revenue Architecture**
- **Primary**: 10% transaction take rate on gross merchandise value
- **Secondary**: Producer SaaS tier ($79/mo) for inventory & demand forecasting
- **Tertiary**: Recurring delivery membership ($12/mo)

**Year 1 Projections**

| Quarter | Active Users | Monthly Revenue |
| :--- | :--- | :--- |
| Q1 | 500 | $15,000 |
| Q2 | 2,000 | $60,000 |
| Q3 | 5,000 | $150,000 |
| Q4 | 10,000 | $300,000 |

**Initial Capital Allocation ($375K)**
- Product & Engineering: $150K
- Go-to-Market & Supply Onboarding: $100K
- Operations, Legal & Compliance: $50K
- Working Capital Reserve: $75K

**Unit Economics**
- Average Order Value: $45
- Blended CAC: $25
- 36-Month LTV: $180 (LTV:CAC = 7.2x)
- Gross Margin (net of processing): 68%`,

      `### Capital Strategy & Financial Controls

**Funding Roadmap**
- **Pre-Seed / Seed**: $500K for 18 months of runway across 3 pilot zones
- **Series A**: $2.5M upon proving positive contribution margin per delivery zone

**Operating Discipline**
- 13-week rolling cash-flow forecast updated weekly
- Strict contribution-margin gate before launching new delivery zones
- Automated ledger reconciliation with Stripe Connect payouts

**Path to Break-Even**
Contribution-positive at ~3,200 weekly orders; company EBITDA break-even targeted at ~8,000 monthly active buyers.`,
    ],
  },
};

// async function runSupervisor(idea) {
//   const finalOutput = {};

//   for (const [role, agent] of Object.entries(agents)) {
//     const result = await agent.invoke({
//       messages: [{ role: "user", content: idea }]
//     });
//     const content = result.messages.slice(-1)[0].content;
//     finalOutput[role] = { responses: [content] };
//   }

//   return finalOutput;
// }

// (async () => {
//   const idea = "Build a mobile platform that connects urban consumers directly with local farmers.";
//   const plan = await runSupervisor(idea);
//   console.log(JSON.stringify(plan, null, 2));
// })();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { createReactAgent } from "@langchain/langgraph/prebuilt";

const agentPrompts = {
  CEO: `You are the CEO of a startup. Provide strategic vision, market opportunity, go-to-market strategy, and key risks.`,
  CTO: `You are the CTO of a startup. Describe the tech stack, MVP roadmap, scaling strategy, and security architecture.`,
  CMO: `You are the CMO of a startup. Provide brand identity, digital marketing, launch campaign strategy, and retention ideas.`,
  CFO: `You are the CFO of a startup. Outline revenue streams, financial projections, funding strategy, and unit economics.`,
};

const agentCache = {};
const REQUEST_TIMEOUT_MS = 15000;

const getModelCandidates = () => {
  const customModel = import.meta.env.VITE_GEMINI_MODEL?.trim();
  const defaults = ["models/gemini-3.8-flash", "models/gemini-3.5-flash-lite"];
  return customModel ? [customModel, ...defaults.filter((m) => m !== customModel)] : defaults;
};

const getFallbackResponse = (agent, idea, reason) => {
  return new Promise((resolve) => {
    const delay = Math.random() * 1200 + 600;
    setTimeout(() => {
      const options = agentResponses[agent]?.responses || [
        `${agent} analysis for: ${idea}`,
      ];
      const pick = options[Math.floor(Math.random() * options.length)];
      console.info(`[CoPilotX][${agent}] Output source: SIMULATED (${reason})`);
      resolve({ content: pick, source: "simulated" });
    }, delay);
  });
};

const invokeWithModel = async (agent, idea, model, apiKey) => {
  const cacheKey = `${agent}:${model}`;
  if (!agentCache[cacheKey]) {
    const llm = new ChatGoogleGenerativeAI({
      apiKey,
      model,
      maxRetries: 0,
    });
    agentCache[cacheKey] = await createReactAgent({
      llm,
      tools: [],
      name: agent,
      prompt: agentPrompts[agent] || `You are the ${agent} of a startup.`,
    });
  }

  const executor = agentCache[cacheKey];
  const result = await Promise.race([
    executor.invoke({
      messages: [{ role: "user", content: idea }],
    }),
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new Error(`${model} timed out after ${REQUEST_TIMEOUT_MS / 1000}s`)),
        REQUEST_TIMEOUT_MS
      )
    ),
  ]);

  return result.messages.at(-1)?.content;
};

export const generateAgentBrief = async (agent, idea) => {
  const apiKey = import.meta.env.VITE_GOOGLE_KEY;
  if (!apiKey) {
    return getFallbackResponse(agent, idea, "VITE_GOOGLE_KEY not set");
  }

  const models = getModelCandidates();
  let lastError;

  for (const model of models) {
    try {
      const content = await invokeWithModel(agent, idea, model, apiKey);
      console.info(`[CoPilotX][${agent}] Output source: AI (${model})`);
      return {
        content: content || `${agent} has no response.`,
        source: "ai",
        model,
      };
    } catch (error) {
      lastError = error;
      console.warn(`[CoPilotX][${agent}] ${model} failed (${error.message}), trying next fallback...`);
    }
  }

  return getFallbackResponse(agent, idea, `All AI models failed: ${lastError?.message}`);
};

export const simulateAgentResponse = async (agent, idea) => {
  const { content } = await generateAgentBrief(agent, idea);
  return content;
};
