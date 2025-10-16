import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';

// GET - Seed database with sample posts
export async function GET() {
  try {
    await connectDB();
    
    // Sample blog posts
    const samplePosts = [
      {
        title: 'Best Loan Apps in Kenya Without CRB in 2025',
        slug: 'best-loan-apps-kenya-without-crb-2025',
        excerpt: 'Discover the top-rated loan apps that don\'t check CRB. Get instant loans even with a bad credit history.',
        content: `
# Best Loan Apps in Kenya Without CRB in 2025

If you've been blacklisted by CRB, don't worry! There are still several legitimate loan apps that can help you access quick cash.

## Top 5 Apps:

### 1. Branch
- Loan limit: KES 250 to KES 70,000
- Interest: From 10% per month
- No CRB check for first-time borrowers

### 2. Tala
- Loan limit: KES 1,000 to KES 50,000
- Interest: Competitive rates
- Fast approval within minutes

### 3. Okash
- Loan limit: KES 500 to KES 50,000
- Flexible repayment terms
- Ideal for emergencies

### 4. Zenka
- Loan limit: Up to KES 30,000
- Quick disbursement
- Build your credit score

### 5. KCB M-Pesa
- Bank-backed security
- Loan limit: KES 50 to KES 1 million
- Lower interest rates

## Tips for Success:
- Start with small loans and repay on time
- Build your borrowing limit gradually
- Never borrow from multiple apps at once
- Read terms and conditions carefully

Remember: Always borrow responsibly and only what you can repay!
        `,
        category: 'Loans & Credit',
        icon: '📱',
        featured: true,
      },
      {
        title: 'How to Save KES 10,000 on a Small Salary',
        slug: 'save-10000-small-salary-kenya',
        excerpt: 'Practical saving strategies that work for everyday Kenyans. Start building your emergency fund today.',
        content: `
# How to Save KES 10,000 on a Small Salary

Saving money on a tight budget seems impossible, but with the right strategies, you can save KES 10,000 or more!

## The 50/30/20 Rule (Adjusted for Kenya)

- **50%** - Essentials (rent, food, transport)
- **30%** - Wants (entertainment, eating out)
- **20%** - Savings (your future!)

## Practical Tips:

### 1. Cut Unnecessary Expenses
- Make tea at home instead of buying (saves KES 100/day = KES 3,000/month)
- Pack lunch (saves KES 200/day = KES 6,000/month)
- Use matatu instead of boda (saves KES 100/day = KES 3,000/month)

### 2. Automate Your Savings
- Set up M-Pesa auto-sweep to M-Shwari Lock Savings
- Save before you spend, not after

### 3. Side Hustle Ideas
- Online freelancing (writing, design)
- Sell items online (Jiji, Facebook Marketplace)
- Part-time tutoring

### 4. Join a Chama
- Group savings with accountability
- Access to low-interest loans
- Build financial discipline

## The Challenge:
Save KES 350 per day for 30 days = KES 10,500! 

You can do this! 💪
        `,
        category: 'Money Tips',
        icon: '💰',
        featured: true,
      },
      {
        title: 'Top SACCOs for Investment in Kenya 2025',
        slug: 'top-saccos-investment-kenya-2025',
        excerpt: 'Compare the best SACCOs with highest returns. Learn how to grow your wealth through cooperative societies.',
        content: `
# Top SACCOs for Investment in Kenya 2025

SACCOs (Savings and Credit Cooperative Organizations) are one of the best investment vehicles in Kenya. Here are the top performers:

## Best SACCOs by Category:

### For High Dividends:
1. **Mwalimu National SACCO** - 12% dividends
2. **Kenya Bankers SACCO** - 11% dividends
3. **Stima SACCO** - 10.5% dividends

### For Easy Access:
1. **Harambee SACCO** - Open to all
2. **Safaricom SACCO** - Tech employees
3. **UN SACCO** - International organizations

### For Asset Financing:
1. **Tower SACCO** - Great vehicle loans
2. **Ukulima SACCO** - Agricultural financing
3. **Boresha SACCO** - Home mortgages

## How to Choose a SACCO:

1. **Check Financial Stability**
   - Look at annual reports
   - Verify SASRA licensing

2. **Compare Interest Rates**
   - Loan interest
   - Savings dividends
   - Fixed deposit returns

3. **Consider Accessibility**
   - Mobile banking
   - Branch locations
   - Customer service

4. **Membership Requirements**
   - Entry fees
   - Monthly contributions
   - Eligibility criteria

## Getting Started:

1. Visit SACCO offices with your ID
2. Fill membership forms
3. Pay registration fee (usually KES 1,000 - 5,000)
4. Start monthly contributions
5. Access loans after 3-6 months

**Pro Tip:** Join multiple SACCOs to diversify your savings and access different loan products!
        `,
        category: 'Investments',
        icon: '📈',
        featured: true,
      },
      {
        title: 'How to Clear CRB Status Fast in Kenya',
        slug: 'clear-crb-status-fast-kenya',
        excerpt: 'Step-by-step guide to remove your name from CRB listing. Restore your credit score quickly.',
        content: `
# How to Clear CRB Status Fast in Kenya

Being CRB-listed can prevent you from accessing loans and credit. Here's how to clear your name:

## Step-by-Step Process:

### Step 1: Know Your Status
- Get your CRB report from:
  - Metropol CRB
  - TransUnion CRB
  - Creditinfo CRB
- Cost: KES 50 - 200

### Step 2: Identify Your Debts
- List all lenders
- Note amounts owed
- Check disputed entries

### Step 3: Pay Off Debts
**Priority Order:**
1. Small debts (under KES 5,000) - Clear first
2. Bank loans
3. Mobile loan apps
4. Utility bills

### Step 4: Request Clearance Certificate
- Contact each lender
- Request clearance letter
- Get official stamp

### Step 5: Submit to CRB
- Send clearance certificates to CRB offices
- Request delisting
- Timeline: 30-60 days

## Negotiation Tips:

### If You Can't Pay Full Amount:
- Request payment plan
- Negotiate discounts (30-50% possible)
- Get agreement in writing

### For Disputed Entries:
- File formal dispute with CRB
- Provide evidence
- Follow up weekly

## Prevention Tips:

1. **Set Loan Reminders**
   - Use phone calendar
   - Enable M-Pesa reminders

2. **Borrow Responsibly**
   - Only take loans you can repay
   - Read terms carefully

3. **Build Emergency Fund**
   - Save 3 months expenses
   - Reduce loan dependency

## Important Contacts:

- **Metropol CRB:** 0709 092 000
- **TransUnion:** 0711 049 000
- **Creditinfo:** 0709 153 000

**Remember:** Once cleared, your CRB status updates within 24-48 hours. You can access credit again!
        `,
        category: 'Loans & Credit',
        icon: '✅',
        featured: false,
      },
      {
        title: '10 Best Side Hustles in Kenya That Pay Well',
        slug: 'best-side-hustles-kenya-2025',
        excerpt: 'Earn extra income with these proven side hustles. From freelancing to small businesses.',
        content: `
# 10 Best Side Hustles in Kenya That Pay Well

Need extra cash? These side hustles can help you earn KES 5,000 to KES 50,000+ monthly!

## Online Side Hustles:

### 1. Freelance Writing
- **Potential Earnings:** KES 10,000 - 50,000/month
- **Platforms:** Upwork, Fiverr, Freelancer
- **Skills Needed:** Good writing, research

### 2. Virtual Assistant
- **Potential Earnings:** KES 15,000 - 40,000/month
- **Tasks:** Email management, scheduling, data entry
- **Flexible hours:** Work from home

### 3. Social Media Management
- **Potential Earnings:** KES 20,000 - 60,000/month
- **Clients:** Small businesses, influencers
- **Skills:** Content creation, engagement

### 4. Online Tutoring
- **Potential Earnings:** KES 500 - 2,000/hour
- **Subjects:** Math, English, Sciences
- **Platforms:** Tutor.com, Preply

### 5. Graphic Design
- **Potential Earnings:** KES 15,000 - 80,000/month
- **Tools:** Canva, Adobe Photoshop
- **Projects:** Logos, flyers, social media posts

## Offline Side Hustles:

### 6. Catering/Baking
- **Potential Earnings:** KES 10,000 - 100,000/month
- **Start small:** Weekend orders
- **Market:** Birthdays, events, offices

### 7. Car Wash Business
- **Potential Earnings:** KES 20,000 - 80,000/month
- **Investment:** KES 5,000 startup
- **Location:** Busy neighborhoods

### 8. Mobile Money Agent
- **Potential Earnings:** KES 15,000 - 50,000/month
- **Requirements:** KES 50,000 float
- **Benefits:** Steady daily income

### 9. Photography
- **Potential Earnings:** KES 5,000 - 30,000/event
- **Events:** Weddings, birthdays, graduations
- **Investment:** Good camera (can start with phone!)

### 10. Thrift Store/Mtumba
- **Potential Earnings:** KES 30,000 - 150,000/month
- **Investment:** KES 10,000 - 30,000
- **Platform:** Physical stall or online

## Tips for Success:

1. **Start Small:** Don't quit your job immediately
2. **Be Consistent:** Dedicate specific hours weekly
3. **Market Yourself:** Use social media
4. **Quality Service:** Build good reputation
5. **Save Profits:** Don't spend all earnings

**Pro Tip:** Combine 2-3 hustles for maximum income!
        `,
        category: 'Money Tips',
        icon: '💼',
        featured: false,
      },
      {
        title: 'How to Invest in Kenyan Stock Market for Beginners',
        slug: 'invest-kenyan-stock-market-beginners',
        excerpt: 'Complete guide to buying stocks at NSE. Start investing with as little as KES 5,000.',
        content: `
# How to Invest in Kenyan Stock Market for Beginners

The Nairobi Securities Exchange (NSE) offers great investment opportunities. Here's how to start:

## Why Invest in Stocks?

- **Potential Returns:** 10-20% annually
- **Dividends:** Regular income
- **Wealth Growth:** Long-term gains
- **Diversification:** Spread your risk

## Getting Started:

### Step 1: Open a CDS Account
- **What:** Central Depository System account
- **Where:** Any licensed stockbroker
- **Cost:** KES 100 - 200
- **Time:** 2-3 days

### Step 2: Choose a Stockbroker
**Top Brokers:**
- **Genghis Capital:** Low fees, great for beginners
- **NCBA Investment Bank:** Full service
- **Standard Investment Bank:** User-friendly platform
- **AIB-AXYS Africa:** Good research

### Step 3: Fund Your Account
- Minimum: KES 5,000
- M-Pesa deposits accepted
- Bank transfer available

### Step 4: Start Buying
- Choose stocks wisely
- Start with blue-chip companies
- Diversify across sectors

## Best Stocks for Beginners:

### Blue Chip (Stable):
1. **Safaricom (SCOM)** - Telco leader
2. **EABL** - East African Breweries
3. **KCB Group** - Major bank
4. **Equity Group** - Reliable bank

### Growth Potential:
1. **Bamburi Cement**
2. **Kenya Power (KPLC)**
3. **Britam**

## Investment Strategies:

### 1. Buy and Hold
- Purchase quality stocks
- Hold for 3-5+ years
- Collect dividends

### 2. Dollar-Cost Averaging
- Invest fixed amount monthly
- Reduces timing risk
- Builds discipline

### 3. Dividend Investing
- Focus on dividend-paying stocks
- Reinvest dividends
- Compound growth

## Important Tips:

1. **Do Research:** Read financial reports
2. **Start Small:** Don't invest money you need
3. **Be Patient:** Stocks need time to grow
4. **Diversify:** Don't put all eggs in one basket
5. **Keep Learning:** Follow market news

## Costs to Know:

- **Brokerage Fee:** 1.3% - 2% per transaction
- **CDS Fee:** 0.06% per transaction
- **Stamp Duty:** 0.1%

## Red Flags to Avoid:

- "Get rich quick" schemes
- Investing borrowed money
- Following crowd blindly
- Panic selling

**Remember:** Stock market investing requires patience and discipline. Start small, learn continuously!
        `,
        category: 'Investments',
        icon: '📊',
        featured: false,
      },
      {
        title: 'M-Pesa Savings: Which Option is Best for You?',
        slug: 'mpesa-savings-options-comparison',
        excerpt: 'Compare M-Shwari, KCB M-Pesa, and Fuliza. Find the best M-Pesa savings account.',
        content: `
# M-Pesa Savings: Which Option is Best for You?

M-Pesa offers multiple savings and loan products. Let's compare them:

## 1. M-Shwari (Safaricom + CBA)

### Savings Account:
- **Interest Rate:** 3-4% per year
- **Minimum:** No minimum balance
- **Access:** Instant withdrawal
- **Lock Savings:** Higher interest (7%)

### Loans:
- **Limit:** KES 100 - 50,000
- **Interest:** 7.5% for 30 days
- **Repayment:** 30 days
- **Eligibility:** 6 months M-Pesa usage

**Best For:** Emergency savings, quick loans

## 2. KCB M-Pesa

### Savings Account:
- **Interest Rate:** 4-5% per year
- **Minimum:** No minimum
- **Fixed Deposit:** Up to 7% interest
- **Access:** Instant

### Loans:
- **Limit:** KES 50 - 1,000,000
- **Interest:** From 2.5% per month
- **Repayment:** 1-12 months
- **Eligibility:** Active M-Pesa user

**Best For:** Larger loans, better interest

## 3. Fuliza M-Pesa

### Overdraft Service:
- **Limit:** KES 100 - 70,000
- **Fee:** 1.083% daily
- **Access:** Instant
- **Repayment:** Automatic when you receive money

**Best For:** Short-term emergency only

## 4. Mali (Equity Bank)

### Savings:
- **Interest:** 3-6% per year
- **Minimum:** KES 0
- **Access:** Instant

### Loans:
- **Limit:** Up to KES 3 million
- **Interest:** Competitive rates
- **Repayment:** Flexible

**Best For:** Competitive interest rates

## Side-by-Side Comparison:

| Feature | M-Shwari | KCB M-Pesa | Fuliza | Mali |
|---------|----------|------------|--------|------|
| **Savings Interest** | 3-4% | 4-5% | N/A | 3-6% |
| **Max Loan** | 50K | 1M | 70K | 3M |
| **Loan Interest** | 7.5%/30d | 2.5%/mo | 1.083%/day | Varies |
| **CRB Check** | Yes | Yes | Yes | Yes |

## Which Should You Choose?

### Choose M-Shwari if:
- You need simple, quick access
- Small loan requirements
- First-time digital banking

### Choose KCB M-Pesa if:
- You want better interest rates
- Need larger loans
- Want flexible repayment

### Choose Fuliza if:
- Emergency only!
- Need instant top-up
- Can repay within days

### Choose Mali if:
- Want highest savings interest
- Need very large loans
- Prefer Equity Bank

## Pro Tips:

1. **Use Lock Savings:** Higher interest rates
2. **Borrow Responsibly:** Only when necessary
3. **Build Your Limit:** Start small, repay on time
4. **Compare Rates:** Don't stick to one option
5. **Avoid Fuliza:** Use only for real emergencies

**Remember:** These are products with CRB reporting. Late payments affect your credit score!
        `,
        category: 'Money Tips',
        icon: '📱',
        featured: false,
      },
      {
        title: 'Real Estate Investment in Kenya: Complete Guide',
        slug: 'real-estate-investment-kenya-guide',
        excerpt: 'Learn how to invest in Kenyan property. From buying land to rental income strategies.',
        content: `
# Real Estate Investment in Kenya: Complete Guide

Real estate is one of the most profitable investments in Kenya. Here's how to start:

## Why Invest in Real Estate?

- **Appreciation:** Property values increase over time
- **Rental Income:** Monthly cash flow
- **Inflation Hedge:** Property beats inflation
- **Tangible Asset:** Physical security

## Types of Real Estate Investments:

### 1. Land Investment
**Pros:**
- Lower entry cost
- High appreciation in growth areas
- Low maintenance

**Cons:**
- No immediate income
- Can take years to profit
- Must verify genuine title

**Where to Buy:**
- Konza City environs
- Malindi/Kilifi (tourism)
- Naivasha (industrial growth)
- Kitengela/Athi River

### 2. Rental Apartments
**Pros:**
- Monthly income
- Property appreciation
- Tax benefits

**Cons:**
- High initial capital
- Maintenance costs
- Tenant management

**Best Locations:**
- Kasarani, Ruaka (young professionals)
- Westlands (expats)
- Kitengela (affordable)

### 3. Commercial Property
**Pros:**
- Higher rental yields (8-12%)
- Longer leases
- Professional tenants

**Cons:**
- Very expensive
- Harder to fill vacancies
- Economic sensitivity

### 4. REITs (Real Estate Investment Trusts)
**Pros:**
- Start with KES 5,000
- No property management
- Liquid investment

**Available REITs:**
- Fahari I-REIT
- ILAM Fahari I-REIT
- Acorn D-REIT

## Steps to Buy Property:

### 1. Save Deposit (20-30%)
- Property: KES 3M
- Deposit needed: KES 600K - 900K

### 2. Get Pre-Approved for Mortgage
- Check with multiple banks
- Compare interest rates (10-14%)
- Prepare documents (ID, payslips, KRA)

### 3. Search for Property
- Online: BuyRentKenya, Property24
- Agents: Use licensed realtors
- Site visits: Always visit physically

### 4. Due Diligence (Critical!)
- **Land Search:** Verify owner at Lands Office
- **Check Rates:** County owed amounts
- **Verify Title:** Must be genuine
- **Survey:** Check boundaries
- **Lawyer:** MUST use property lawyer

### 5. Make Offer & Negotiate
- Research market prices
- Make written offer
- Negotiate price
- Agree on deposit

### 6. Complete Purchase
- Sign Sale Agreement
- Pay stamp duty (4%)
- Transfer title (costs ~2%)
- Register property

## Financing Options:

### 1. Bank Mortgage
- **Interest:** 10-14% per year
- **Repayment:** Up to 25 years
- **Requirement:** 20-30% deposit

### 2. SACCO Loans
- **Interest:** 12-14%
- **Benefit:** Flexible terms
- **Requirement:** Active membership

### 3. Developer Payment Plans
- **Options:** 6-24 months
- **Benefit:** No bank involved
- **Note:** Higher total cost

## Rental Yield Expectations:

- **Nairobi CBD:** 4-6% per year
- **Suburbs:** 6-8% per year
- **Satellite towns:** 7-10% per year
- **Commercial:** 8-12% per year

## Common Mistakes to Avoid:

1. **Skipping Due Diligence:** Always verify!
2. **Buying Without Lawyer:** Recipe for disaster
3. **Emotional Buying:** Stick to budget
4. **Ignoring Location:** Location is everything
5. **No Exit Strategy:** Know when to sell

## Tax Benefits:

- **Mortgage Interest:** Tax deductible (up to KES 300K/year)
- **Depreciation:** Reduces taxable income
- **Rental Income:** Taxed at 10% (residential)

## Starting with Little Money:

### Option 1: Land Layaway
- Buy land on installment
- KES 10,000 - 50,000 monthly
- Own after 1-3 years

### Option 2: REITs
- Invest from KES 5,000
- Earn dividends
- Sell anytime

### Option 3: Chama Investment
- Pool money with friends
- Buy together
- Share returns

**Pro Tip:** Start with REITs to learn the market, then buy physical property when ready!
        `,
        category: 'Investments',
        icon: '🏘️',
        featured: false,
      },
      {
        title: 'Emergency Fund: How Much Should You Save?',
        slug: 'emergency-fund-how-much-to-save',
        excerpt: 'Build your financial safety net. Calculate your ideal emergency fund amount.',
        content: `
# Emergency Fund: How Much Should You Save?

An emergency fund is your financial safety net. Here's how to build one:

## What is an Emergency Fund?

Money set aside for unexpected expenses:
- Medical emergencies
- Job loss
- Car/house repairs
- Family emergencies
- Unexpected bills

## How Much Do You Need?

### Minimum: 3 Months Expenses
**Example:** Monthly expenses = KES 40,000
- Emergency fund = KES 120,000

### Ideal: 6 Months Expenses
**Example:** Monthly expenses = KES 40,000
- Emergency fund = KES 240,000

### Maximum: 12 Months (for unstable income)
**For:** Freelancers, business owners
**Example:** Monthly expenses = KES 40,000
- Emergency fund = KES 480,000

## Calculate Your Number:

### Step 1: List Monthly Expenses
- Rent/Mortgage
- Food/Groceries
- Transport
- Utilities (water, electricity, internet)
- Insurance
- School fees
- Minimum loan payments

**Total:** KES _______

### Step 2: Multiply by Target Months
- Minimum (3 months): Total × 3
- Ideal (6 months): Total × 6
- Maximum (12 months): Total × 12

## Where to Keep Emergency Fund:

### ❌ Don't Keep In:
- Regular M-Pesa (too easy to spend)
- Investments (not liquid enough)
- Under mattress (inflation eats it)

### ✅ Best Options:

1. **M-Shwari Lock Savings**
   - Interest: 7% per year
   - Access: 1-month notice
   - Safe

2. **SACCO Deposit Account**
   - Interest: 8-10%
   - Access: Within days
   - Higher returns

3. **Money Market Fund**
   - Interest: 10-12%
   - Access: 2-3 days
   - Best returns

4. **High-Interest Savings (Bank)**
   - Interest: 5-7%
   - Access: Instant
   - Very liquid

**Recommended Split:**
- 50% - Money Market Fund (highest interest)
- 30% - SACCO (good access + returns)
- 20% - M-Shwari/Bank (instant access)

## How to Build Your Fund:

### Method 1: Percentage of Income
- Save 10-20% of every paycheck
- Automate the transfer
- Don't touch it!

### Method 2: Fixed Amount Monthly
- Decide amount (e.g., KES 5,000)
- Set standing order
- Treat like a bill

### Method 3: Windfall Savings
- Bonus/commission = 50% to emergency fund
- Tax refund = all to fund
- Side hustle = 30% to fund

## Sample Timeline:

**Goal:** KES 120,000 emergency fund
**Monthly Saving:** KES 10,000
**Timeline:** 12 months

| Month | Saved | Total |
|-------|-------|-------|
| 1 | 10,000 | 10,000 |
| 3 | 10,000 | 30,000 |
| 6 | 10,000 | 60,000 |
| 12 | 10,000 | 120,000 ✅ |

## When to Use Emergency Fund:

### ✅ Use For:
- Job loss
- Medical emergency
- Urgent car/house repair
- Death in family
- Essential appliance breaks

### ❌ Don't Use For:
- Vacation
- New phone/laptop
- Shopping sale
- Eating out
- Non-urgent wants

## After Using It:

1. **Don't Panic:** It's there for this reason
2. **Replenish ASAP:** Priority #1
3. **Adjust if Needed:** Maybe you need more
4. **Learn:** Why did you need it?

## Tips for Success:

1. **Automate:** Set standing order
2. **Out of Sight:** Different account
3. **Start Small:** Even KES 1,000 helps
4. **Celebrate Milestones:** Every KES 10K saved
5. **Don't Compare:** Your fund is personal

## Emergency Fund Myths:

**Myth 1:** "I don't need one, I have credit cards"
- ❌ Credit = debt + interest

**Myth 2:** "I'll save later when I earn more"
- ❌ Start now, even with KES 500

**Myth 3:** "Emergencies won't happen to me"
- ❌ Everyone faces unexpected expenses

**Myth 4:** "I can use my investment"
- ❌ Investments take time to liquidate

**Remember:** An emergency fund gives you peace of mind and financial security!
        `,
        category: 'Money Tips',
        icon: '🛡️',
        featured: false,
      },
      {
        title: 'Understanding Loan Interest Rates in Kenya',
        slug: 'understanding-loan-interest-rates-kenya',
        excerpt: 'Learn how interest rates work. Compare flat rate vs reducing balance and save money.',
        content: `
# Understanding Loan Interest Rates in Kenya

Interest rates can be confusing. Let's break them down so you never overpay again!

## Types of Interest Rates:

### 1. Flat Rate Interest
**How it works:** Interest calculated on original amount throughout

**Example:** 
- Loan: KES 100,000
- Rate: 15% flat for 1 year
- Interest: 15% × 100,000 = KES 15,000
- Total repayment: KES 115,000
- Monthly: KES 9,583

**Used by:** Mobile loan apps, some microfinance

### 2. Reducing Balance Interest
**How it works:** Interest calculated on remaining balance

**Example:**
- Loan: KES 100,000
- Rate: 15% reducing for 1 year
- Interest: ~KES 8,300
- Total repayment: KES 108,300
- Monthly: KES 9,025

**Used by:** Banks, SACCOs

## Key Difference:

**Same 15% rate:**
- Flat rate: You pay KES 15,000 interest
- Reducing balance: You pay KES 8,300 interest

**You save almost 50% with reducing balance!**

## Annual Percentage Rate (APR):

**What is it?**
- True cost of loan including all fees
- Must be disclosed by lenders
- Helps compare loans accurately

**Example:**
- Interest rate: 15%
- Processing fee: 3%
- Insurance: 2%
- **Total APR: 20%**

## CBK Interest Rate Cap:

**What happened:**
- 2016: Government capped rates at 13%
- 2019: Cap removed
- Now: Market determines rates

**Current Average Rates (2025):**
- Bank loans: 13-16%
- SACCO loans: 12-14%
- Mobile apps: 15-30%
- Microfinance: 18-30%
- Shylocks: 50-100%+ (avoid!)

## How to Compare Loans:

### Don't Just Look At Interest Rate!

**Loan A:**
- Interest: 12%
- Processing fee: 5%
- Insurance: 3%
- **Real cost: 20%**

**Loan B:**
- Interest: 15%
- No processing fee
- No insurance
- **Real cost: 15%**

**Loan B is cheaper!**

## Loan Fees to Watch:

1. **Processing Fee:** 1-5% of loan
2. **Insurance:** 1-3% (mandatory)
3. **Appraisal Fee:** KES 2,000 - 10,000
4. **Stamp Duty:** 0.1% (legal)
5. **Late Payment:** 5-10% penalty

## Interest Calculation Examples:

### Example 1: Flat Rate
**Loan:** KES 50,000
**Rate:** 10% flat for 6 months
**Calculation:**
- Interest = 50,000 × 10% = 5,000
- Total = 55,000
- Monthly = 55,000 ÷ 6 = KES 9,167

### Example 2: Reducing Balance
**Loan:** KES 50,000
**Rate:** 10% reducing for 6 months
**Monthly Payment:** ~KES 8,560
**Total Interest:** ~KES 1,357

**Difference:** KES 3,643 saved!

## Best Practices:

1. **Always Ask:** "Is this flat or reducing balance?"
2. **Get APR:** Ask for total cost including fees
3. **import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';

// GET - Seed database with sample posts
export async function GET() {
  try {
    await connectDB();
    
    // Sample blog posts
    const samplePosts = [
      {
        title: 'Best Loan Apps in Kenya Without CRB in 2025',
        slug: 'best-loan-apps-kenya-without-crb-2025',
        excerpt: 'Discover the top-rated loan apps that don\'t check CRB. Get instant loans even with a bad credit history.',
        content: `
# Best Loan Apps in Kenya Without CRB in 2025

If you've been blacklisted by CRB, don't worry! There are still several legitimate loan apps that can help you access quick cash.

## Top 5 Apps:

### 1. Branch
- Loan limit: KES 250 to KES 70,000
- Interest: From 10% per month
- No CRB check for first-time borrowers

### 2. Tala
- Loan limit: KES 1,000 to KES 50,000
- Interest: Competitive rates
- Fast approval within minutes

### 3. Okash
- Loan limit: KES 500 to KES 50,000
- Flexible repayment terms
- Ideal for emergencies

### 4. Zenka
- Loan limit: Up to KES 30,000
- Quick disbursement
- Build your credit score

### 5. KCB M-Pesa
- Bank-backed security
- Loan limit: KES 50 to KES 1 million
- Lower interest rates

## Tips for Success:
- Start with small loans and repay on time
- Build your borrowing limit gradually
- Never borrow from multiple apps at once
- Read terms and conditions carefully

Remember: Always borrow responsibly and only what you can repay!
        `,
        category: 'Loans & Credit',
        icon: '📱',
        featured: true,
      },
      {
        title: 'How to Save KES 10,000 on a Small Salary',
        slug: 'save-10000-small-salary-kenya',
        excerpt: 'Practical saving strategies that work for everyday Kenyans. Start building your emergency fund today.',
        content: `
# How to Save KES 10,000 on a Small Salary

Saving money on a tight budget seems impossible, but with the right strategies, you can save KES 10,000 or more!

## The 50/30/20 Rule (Adjusted for Kenya)

- **50%** - Essentials (rent, food, transport)
- **30%** - Wants (entertainment, eating out)
- **20%** - Savings (your future!)

## Practical Tips:

### 1. Cut Unnecessary Expenses
- Make tea at home instead of buying (saves KES 100/day = KES 3,000/month)
- Pack lunch (saves KES 200/day = KES 6,000/month)
- Use matatu instead of boda (saves KES 100/day = KES 3,000/month)

### 2. Automate Your Savings
- Set up M-Pesa auto-sweep to M-Shwari Lock Savings
- Save before you spend, not after

### 3. Side Hustle Ideas
- Online freelancing (writing, design)
- Sell items online (Jiji, Facebook Marketplace)
- Part-time tutoring

### 4. Join a Chama
- Group savings with accountability
- Access to low-interest loans
- Build financial discipline

## The Challenge:
Save KES 350 per day for 30 days = KES 10,500! 

You can do this! 💪
        `,
        category: 'Money Tips',
        icon: '💰',
        featured: true,
      },
      {
        title: 'Top SACCOs for Investment in Kenya 2025',
        slug: 'top-saccos-investment-kenya-2025',
        excerpt: 'Compare the best SACCOs with highest returns. Learn how to grow your wealth through cooperative societies.',
        content: `
# Top SACCOs for Investment in Kenya 2025

SACCOs (Savings and Credit Cooperative Organizations) are one of the best investment vehicles in Kenya. Here are the top performers:

## Best SACCOs by Category:

### For High Dividends:
1. **Mwalimu National SACCO** - 12% dividends
2. **Kenya Bankers SACCO** - 11% dividends
3. **Stima SACCO** - 10.5% dividends

### For Easy Access:
1. **Harambee SACCO** - Open to all
2. **Safaricom SACCO** - Tech employees
3. **UN SACCO** - International organizations

### For Asset Financing:
1. **Tower SACCO** - Great vehicle loans
2. **Ukulima SACCO** - Agricultural financing
3. **Boresha SACCO** - Home mortgages

## How to Choose a SACCO:

1. **Check Financial Stability**
   - Look at annual reports
   - Verify SASRA licensing

2. **Compare Interest Rates**
   - Loan interest
   - Savings dividends
   - Fixed deposit returns

3. **Consider Accessibility**
   - Mobile banking
   - Branch locations
   - Customer service

4. **Membership Requirements**
   - Entry fees
   - Monthly contributions
   - Eligibility criteria

## Getting Started:

1. Visit SACCO offices with your ID
2. Fill membership forms
3. Pay registration fee (usually KES 1,000 - 5,000)
4. Start monthly contributions
5. Access loans after 3-6 months

**Pro Tip:** Join multiple SACCOs to diversify your savings and access different loan products!
        `,
        category: 'Investments',
        icon: '📈',
        featured: true,
      },
      {
        title: 'How to Clear CRB Status Fast in Kenya',
        slug: 'clear-crb-status-fast-kenya',
        excerpt: 'Step-by-step guide to remove your name from CRB listing. Restore your credit score quickly.',
        content: `
# How to Clear CRB Status Fast in Kenya

Being CRB-listed can prevent you from accessing loans and credit. Here's how to clear your name:

## Step-by-Step Process:

### Step 1: Know Your Status
- Get your CRB report from:
  - Metropol CRB
  - TransUnion CRB
  - Creditinfo CRB
- Cost: KES 50 - 200

### Step 2: Identify Your Debts
- List all lenders
- Note amounts owed
- Check disputed entries

### Step 3: Pay Off Debts
**Priority Order:**
1. Small debts (under KES 5,000) - Clear first
2. Bank loans
3. Mobile loan apps
4. Utility bills

### Step 4: Request Clearance Certificate
- Contact each lender
- Request clearance letter
- Get official stamp

### Step 5: Submit to CRB
- Send clearance certificates to CRB offices
- Request delisting
- Timeline: 30-60 days

## Negotiation Tips:

### If You Can't Pay Full Amount:
- Request payment plan
- Negotiate discounts (30-50% possible)
- Get agreement in writing

### For Disputed Entries:
- File formal dispute with CRB
- Provide evidence
- Follow up weekly

## Prevention Tips:

1. **Set Loan Reminders**
   - Use phone calendar
   - Enable M-Pesa reminders

2. **Borrow Responsibly**
   - Only take loans you can repay
   - Read terms carefully

3. **Build Emergency Fund**
   - Save 3 months expenses
   - Reduce loan dependency

## Important Contacts:

- **Metropol CRB:** 0709 092 000
- **TransUnion:** 0711 049 000
- **Creditinfo:** 0709 153 000

**Remember:** Once cleared, your CRB status updates within 24-48 hours. You can access credit again!
        `,
        category: 'Loans & Credit',
        icon: '✅',
        featured: false,
      },
    ];
    
    // Check if posts already exist
    const existingPosts = await Post.countDocuments();
    
    if (existingPosts > 0) {
      return NextResponse.json({
        success: false,
        message: 'Database already has posts. Delete them first if you want to reseed.',
        existingCount: existingPosts,
      });
    }
    
    // Insert sample posts
    const posts = await Post.insertMany(samplePosts);
    
    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully!',
      count: posts.length,
      data: posts,
    });
    
  } catch (error) {
    console.error('Seeding error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}