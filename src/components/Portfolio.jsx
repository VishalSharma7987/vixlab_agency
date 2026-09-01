import { useMemo, useState } from 'react'
import Icon from './Icon'
import { useReveal, useCardTilt, useEdgeFade, scrollItemIntoView } from '../lib/motion'
import { scrollToEl } from '../lib/smoothScroll'
import SplitHeading from './SplitText'
import ProjectCover from './ProjectCover'

const filters = [
  { label: 'All', value: 'all' },
  { label: 'AI Projects', value: 'ai' },
  { label: 'React.js', value: 'react' },
  { label: 'Next.js', value: 'next' },
  { label: 'WordPress', value: 'wordpress' },
  { label: 'Shopify', value: 'shopify' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Node.js', value: 'node' },
  { label: 'Figma', value: 'figma' },
  { label: 'Other', value: 'other' },
]

const projects = [
  {
    title: 'Toasty Coffee Company',
    category: 'DTC Coffee Store',
    client: 'US coffee brand',
    desc: 'Flavoured coffee blends sold through a review-driven storefront, with a press-logo carousel, live Instagram feed and FAQ built into the homepage.',
    result: 'Featured in Forbes, 1,300+ reviews',
    tech: ['Shopify', 'Liquid', 'Custom Theme', 'JavaScript'],
    initials: 'TC',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(239,68,68,0.1))',
    tags: ['shopify'],
    link: 'https://teamtoasty.com/',
  },
  {
    title: 'Plume',
    category: 'Age-Gated Store',
    client: 'US hemp brand',
    desc: 'A product-first catalogue with a 21+ age gate, lab certificates attached to every product, separate-domain verification and per-state shipping rules.',
    result: 'Lab COA published on every product',
    tech: ['Shopify', 'Liquid', 'Age Verification', 'Shop Pay'],
    initials: 'PL',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.1))',
    tags: ['shopify'],
    link: 'https://www.plumehemp.com/',
  },
  {
    title: 'MANSCAPED',
    category: 'Headless Shopify Plus',
    client: 'Global grooming brand',
    desc: 'A high-conversion storefront built around bundle kits, savings badges and animated product storytelling, with a subscription plan driving repeat orders.',
    result: 'Bundle-led checkout with subscription plan',
    tech: ['Shopify Plus', 'Headless', 'JavaScript', 'Subscriptions'],
    initials: 'MS',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.22), rgba(30,41,59,0.12))',
    tags: ['shopify'],
    link: 'https://www.manscaped.com/',
  },
  {
    title: 'Silk & Willow',
    category: 'Wedding Decor Store',
    client: 'Luxury textiles brand',
    desc: 'Plant-dyed silk ribbons and botanical textiles presented through large editorial imagery, collection carousels, a press wall and a sustainability story.',
    result: 'Featured in Vogue, Brides and Anthropologie',
    tech: ['Shopify', 'Liquid', 'Klaviyo', 'Product Reviews'],
    initials: 'SW',
    bg: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(168,85,247,0.1))',
    tags: ['shopify'],
    link: 'https://www.silkandwillow.com/',
  },
  {
    title: 'Highlights Market',
    category: 'Multi-Brand Store',
    client: 'California THCA brand',
    desc: 'A video-led storefront with hero video backgrounds, a mega-menu grouped by sub-brand, shoppable video gallery and strict per-state shipping notices.',
    result: 'Three sub-brands in one storefront',
    tech: ['Shopify', 'Liquid', 'Shopify Video', 'Mega Menu'],
    initials: 'HM',
    bg: 'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(236,72,153,0.1))',
    tags: ['shopify'],
    link: 'https://highlightsxmarket.com/',
  },
  {
    title: 'Maguire Shoes',
    category: 'Multi-Region Storefront',
    client: 'Canadian footwear brand',
    desc: 'European-made leather footwear with transparent pricing, seasonal lookbooks, factory stories and a UGC carousel, plus integrated retail and wholesale.',
    result: 'Separate CA and US storefronts',
    tech: ['Shopify', 'Liquid', 'Multi-Region', 'Swiper'],
    initials: 'MG',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(99,102,241,0.1))',
    tags: ['shopify'],
    link: 'https://maguireshoes.com/',
  },
  {
    title: 'Rothy\'s',
    category: 'Shopify Plus Store',
    client: 'Sustainable footwear brand',
    desc: 'A large-scale build with mega-menus, faceted collection filters, wishlist, live chat, order tracking, a referral programme and a custom bag builder.',
    result: 'Ships to 35+ countries and currencies',
    tech: ['Shopify Plus', 'Shopify Markets', 'Swym Wishlist', 'GTM'],
    initials: 'RO',
    bg: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(59,130,246,0.1))',
    tags: ['shopify'],
    link: 'https://rothys.com/',
  },
  {
    title: 'Artisaire',
    category: 'Custom Configurator',
    client: 'Canadian stationery studio',
    desc: 'Hand-poured wax seals and wedding stationery, with a design-your-own artwork flow, a sealing wax calculator, a seal planner and a wholesale portal.',
    result: 'Multi-currency across USD, CAD and GBP',
    tech: ['Shopify', 'Liquid', 'Configurator', 'AfterShip'],
    initials: 'AR',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(217,119,6,0.1))',
    tags: ['shopify'],
    link: 'https://artisaire.com/',
  },
  {
    title: 'Bruvi',
    category: 'Hardware + Subscription',
    client: 'US coffee-tech brand',
    desc: 'Hardware and consumables sold side by side, with auto-delivery subscriptions, a coffee quiz, roaster partner sections and a companion brewing app.',
    result: 'Featured by WIRED, CNET and Forbes',
    tech: ['Shopify', 'Subscriptions', 'Zendesk', 'Afterpay'],
    initials: 'BR',
    bg: 'linear-gradient(135deg, rgba(120,53,15,0.28), rgba(245,158,11,0.12))',
    tags: ['shopify'],
    link: 'https://bruvi.com/',
  },
  {
    title: 'Cowboy',
    category: 'Headless Hydrogen',
    client: 'Belgian e-bike brand',
    desc: 'A headless storefront for connected e-bikes, with test-ride booking, leasing, refurbished stock, a bike-finder quiz and video-led product storytelling.',
    result: '14 regional storefronts',
    tech: ['Hydrogen', 'React', 'Remix', 'Shopify Oxygen'],
    initials: 'CB',
    bg: 'linear-gradient(135deg, rgba(30,41,59,0.35), rgba(6,182,212,0.12))',
    tags: ['shopify', 'react'],
    link: 'https://cowboy.com/',
  },
  {
    title: 'Allbirds',
    category: 'Shopify Plus Store',
    client: 'Sustainable footwear brand',
    desc: 'High-traffic storefront with mega-menus, best-seller grids, a region selector and an in-drawer cart that tracks progress toward free shipping.',
    result: 'International shipping with regional pricing',
    tech: ['Shopify Plus', 'Shopify Markets', 'Cart Drawer', 'GTM'],
    initials: 'AB',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(132,204,22,0.1))',
    tags: ['shopify'],
    link: 'https://www.allbirds.com/',
  },
  {
    title: 'BLK & Bold',
    category: 'Global Shopify Store',
    client: 'Specialty coffee brand',
    desc: 'Coffee, tea and merch sold direct alongside a retail store locator, wholesale requests, subscriptions and an impact report tied to youth programmes.',
    result: 'Stocked in 11,000+ retailers',
    tech: ['Shopify', 'Shopify Markets', 'Store Locator', 'Shop Pay'],
    initials: 'BB',
    bg: 'linear-gradient(135deg, rgba(217,119,6,0.22), rgba(120,53,15,0.12))',
    tags: ['shopify'],
    link: 'https://blkandbold.com/',
  },
  {
    title: 'Fresh Heritage',
    category: 'Subscription Store',
    client: 'Mens grooming brand',
    desc: 'Natural beard care sold through bundles and subscriptions, with a grooming blog, instalment payments and a charity partnership funding scholarships.',
    result: '30,000+ customers, 2,600+ five-star reviews',
    tech: ['Shopify', 'Judge.me', 'Subscriptions', 'Cloudflare'],
    initials: 'FH',
    bg: 'linear-gradient(135deg, rgba(5,150,105,0.22), rgba(20,83,45,0.12))',
    tags: ['shopify'],
    link: 'https://www.freshheritage.com/',
  },
  {
    title: 'NeoCommerce',
    category: 'E-commerce Platform',
    client: 'D2C retail brand',
    desc: 'Replaced a slow Shopify build with a custom storefront. Inventory syncs across three warehouses and checkout went from six steps to two.',
    result: 'Checkout completion up 31%',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    initials: 'NC',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))',
    tags: ['react', 'node', 'fullstack'],
  },
  {
    title: 'Support Agent',
    category: 'AI Assistant',
    client: 'SaaS company',
    desc: 'A support assistant trained on their documentation and past tickets. It answers what it can and hands the rest to a human with context attached.',
    result: 'First-response time down from 6h to under a minute',
    tech: ['LLM APIs', 'LangChain', 'Python', 'Pinecone'],
    initials: 'SA',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.1))',
    tags: ['ai'],
  },
  {
    title: 'DocuMind',
    category: 'RAG Search',
    client: 'Legal services firm',
    desc: 'Their team was searching 9,000 contracts by filename. We built retrieval over the whole archive, with answers that cite the clause they came from.',
    result: 'Contract lookups cut from 20 minutes to seconds',
    tech: ['Next.js', 'OpenAI', 'Supabase', 'pgvector'],
    initials: 'DM',
    bg: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(99,102,241,0.1))',
    tags: ['ai', 'next', 'fullstack'],
  },
  {
    title: 'VoiceDesk',
    category: 'Voice AI',
    client: 'Dental clinic group',
    desc: 'An after-hours phone agent that books, moves and cancels appointments straight into their scheduling system, then texts a confirmation.',
    result: '62% of out-of-hours calls handled without staff',
    tech: ['Node.js', 'Twilio', 'Whisper', 'GPT'],
    initials: 'VD',
    bg: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(236,72,153,0.1))',
    tags: ['ai', 'node'],
  },
  {
    title: 'PulseBoard',
    category: 'Analytics Dashboard',
    client: 'Ad-tech startup',
    desc: 'A reporting dashboard their clients log into directly. Live campaign metrics, saved views per account and CSV exports that finance actually accepts.',
    result: 'Replaced 30+ hours a month of manual reporting',
    tech: ['React', 'Redux Toolkit', 'Recharts', 'Vite'],
    initials: 'PB',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.1))',
    tags: ['react'],
  },
  {
    title: 'LuxeRealty',
    category: 'Real Estate Website',
    client: 'Real estate agency',
    desc: 'A listings site their agents can update without calling us. Virtual tours, saved searches and a CMS built around how the team already worked.',
    result: 'Enquiries doubled in four months',
    tech: ['Next.js', 'Sanity', 'Tailwind', 'Vercel'],
    initials: 'LR',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(99,102,241,0.1))',
    tags: ['next'],
  },
  {
    title: 'FleetLink',
    category: 'Logistics Portal',
    client: 'Freight operator',
    desc: 'Dispatchers, drivers and customers each get their own view of the same shipment. Role-based access, live status and an audit trail on every change.',
    result: 'Status-chasing calls down by two thirds',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    initials: 'FL',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(99,102,241,0.1))',
    tags: ['next', 'node', 'fullstack'],
  },
  {
    title: 'Meridian Law',
    category: 'WordPress Website',
    client: 'Law practice',
    desc: 'A custom theme rather than a page builder, so editors get clean, locked-down blocks and the site still scores well on Core Web Vitals.',
    result: 'Load time from 4.8s to 1.1s',
    tech: ['WordPress', 'ACF Pro', 'PHP', 'WP Rocket'],
    initials: 'ML',
    bg: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(99,102,241,0.1))',
    tags: ['wordpress'],
  },
  {
    title: 'Verdant Wellness',
    category: 'WooCommerce Store',
    client: 'Supplements brand',
    desc: 'Subscriptions, bundle pricing and a loyalty tier rebuilt on WooCommerce after their old plugin stack kept breaking at renewal time.',
    result: 'Failed renewals down from 14% to under 2%',
    tech: ['WordPress', 'WooCommerce', 'PHP', 'Stripe'],
    initials: 'VW',
    bg: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(132,204,22,0.1))',
    tags: ['wordpress'],
  },
  {
    title: 'Aurelia Skincare',
    category: 'Headless Shopify',
    client: 'Beauty brand',
    desc: 'Storefront moved onto Hydrogen while Shopify kept handling orders and fulfilment, so the team stayed in the admin they already knew.',
    result: 'Mobile LCP down to 1.4s, revenue per session up 22%',
    tech: ['Shopify Hydrogen', 'Remix', 'Storefront API'],
    initials: 'AS',
    bg: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(244,63,94,0.1))',
    tags: ['shopify', 'react'],
  },
  {
    title: 'TrailForge',
    category: 'Shopify Plus Store',
    client: 'Outdoor gear retailer',
    desc: 'Custom theme with a fitment finder, a bundle builder and a B2B price list that only appears once a wholesale account is logged in.',
    result: 'Average order value up 18%',
    tech: ['Shopify Plus', 'Liquid', 'Alpine.js', 'Klaviyo'],
    initials: 'TF',
    bg: 'linear-gradient(135deg, rgba(132,204,22,0.2), rgba(16,185,129,0.1))',
    tags: ['shopify'],
  },
  {
    title: 'StreamRelay',
    category: 'Realtime Service',
    client: 'Fintech platform',
    desc: 'A notification service sitting between their core system and every client app. Delivery guarantees, retries and a dead-letter queue they can replay.',
    result: 'Handles 4M events a day at p99 under 90ms',
    tech: ['Node.js', 'Fastify', 'Redis', 'WebSockets'],
    initials: 'SR',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(6,182,212,0.1))',
    tags: ['node'],
  },
  {
    title: 'Fintrust System',
    category: 'Design System',
    client: 'Banking product team',
    desc: 'Every screen was drifting. We built one Figma library with variables, light and dark modes, and handoff specs their engineers could work from directly.',
    result: 'New screens shipped in days instead of weeks',
    tech: ['Figma', 'Variables', 'Auto Layout', 'Tokens Studio'],
    initials: 'FS',
    bg: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(59,130,246,0.1))',
    tags: ['figma'],
  },
  {
    title: 'Orbit UI Kit',
    category: 'Product Design',
    client: 'Health startup',
    desc: 'End-to-end product design before a line of code: flows, wireframes, a clickable prototype and the usability round that killed two bad ideas early.',
    result: 'Prototype closed their seed round',
    tech: ['Figma', 'Prototyping', 'User Testing'],
    initials: 'OK',
    bg: 'linear-gradient(135deg, rgba(244,63,94,0.2), rgba(168,85,247,0.1))',
    tags: ['figma'],
  },
  {
    title: 'HealthTrack',
    category: 'Mobile App',
    client: 'Fitness startup',
    desc: 'React Native app for a coaching business. Syncs with Apple Health and Google Fit, and coaches get a web panel to review client progress.',
    result: '12k installs in the first quarter',
    tech: ['React Native', 'Firebase', 'HealthKit'],
    initials: 'HT',
    bg: 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(244,63,94,0.1))',
    tags: ['react', 'other'],
  },
  {
    title: 'AutoFlow',
    category: 'Workflow Automation',
    client: 'Logistics firm',
    desc: 'Their ops team was rekeying orders between a CRM, an invoicing tool and Slack. We moved the whole chain into n8n with error alerting.',
    result: 'Around 40 hours a week returned to the team',
    tech: ['n8n', 'HubSpot', 'Slack', 'REST APIs'],
    initials: 'AF',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(16,185,129,0.1))',
    tags: ['other'],
  },
]

// Cards shown before the visitor asks for more, and how many each press adds.
// Six fills two rows on the widest grid and one row per breakpoint below it.
const PAGE_SIZE = 6

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const reveal = useReveal()
  const tilt = useCardTilt('.portfolio-card')
  const filterBar = useEdgeFade()

  const counts = useMemo(() => {
    const map = { all: projects.length }
    for (const f of filters) {
      if (f.value === 'all') continue
      map[f.value] = projects.filter(p => p.tags.includes(f.value)).length
    }
    return map
  }, [])

  const filtered = active === 'all'
    ? projects
    : projects.filter(p => p.tags.includes(active))

  const shown = filtered.slice(0, visibleCount)
  const remaining = filtered.length - shown.length
  const expandable = filtered.length > PAGE_SIZE

  const selectFilter = (value, btn) => {
    setActive(value)
    // A new tab starts from the top again, otherwise switching from a long
    // list to a short one leaves the count reading "12 of 3".
    setVisibleCount(PAGE_SIZE)
    scrollItemIntoView(filterBar.current, btn)
  }

  const collapse = () => {
    setVisibleCount(PAGE_SIZE)
    // Without this the page is left hanging in the whitespace where the
    // cards that just disappeared used to be.
    scrollToEl('#portfolio')
  }

  // Nothing to show yet - skip the section rather than render a header
  // over a row of zeroed filter tabs and an empty grid.
  if (projects.length === 0) return null

  return (
    <section className="section portfolio reveal-group" id="portfolio" ref={reveal}>
      <div className="container">
        <div className="section-header reveal-head">
          <div className="section-label"><span>◈</span> Our Work</div>
          <h2 className="section-title">
            <SplitHeading
              parts={['Recent ', { word: 'work', className: 'gradient-text' }]}
            />
          </h2>
          <p className="section-description">
            Projects from the last two years, grouped by the stack they were built
            on, with what changed for the client afterwards. Some sit under NDA, so
            those carry no public link.
          </p>
        </div>
      </div>

      <div className="portfolio-filter-bar">
        <div className="container">
          <div
            className="portfolio-filter"
            role="tablist"
            aria-label="Filter projects by tech stack"
            ref={filterBar}
          >
            {filters.map(f => (
              <button
                key={f.value}
                role="tab"
                aria-selected={active === f.value}
                className={`filter-btn ${active === f.value ? 'active' : ''}`}
                onClick={(e) => selectFilter(f.value, e.currentTarget)}
                id={`filter-${f.value}`}
              >
                {f.label}
                <span className="filter-count">{counts[f.value]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="portfolio-grid tilt-grid" ref={tilt}>
          {shown.map((project, i) => (
            <div
              key={project.title}
              // Cards past the first page arrive after the group has already
              // revealed, so a transition would never fire - they animate in
              // on their own keyframes instead.
              className={`portfolio-card reveal-item${i >= PAGE_SIZE ? ' portfolio-card-enter' : ''}`}
              style={{ '--i': i % PAGE_SIZE }}
              id={`project-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Project Visual - generated cover art */}
              <div className="portfolio-img-placeholder">
                <ProjectCover
                  title={project.title}
                  initials={project.initials}
                  bg={project.bg}
                  isPrivate={!project.link}
                  category={project.category}
                  tags={project.tags}
                />
              </div>

              <div className="portfolio-info">
                <div className="portfolio-category">{project.category} · {project.client}</div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.desc}</p>
                <div className="portfolio-tech">
                  {project.tech.map(t => (
                    <span key={t} className="portfolio-tech-tag">{t}</span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    className="portfolio-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project
                    <Icon name="external" size={14} strokeWidth={1.8} />
                  </a>
                ) : (
                  <div className="portfolio-note">
                    <Icon name="lock" size={13} strokeWidth={1.7} />
                    <span>
                      Private client project. The client has asked us not to publish
                      screenshots or a live link, so we have left them out. Happy to
                      walk you through it on a call.
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {expandable && (
          <div className="portfolio-more">
            <p className="portfolio-more-count" aria-live="polite">
              Showing {shown.length} of {filtered.length} projects
            </p>
            {remaining > 0 ? (
              <button
                type="button"
                id="portfolio-show-more"
                className="btn btn-secondary portfolio-more-btn"
                onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
              >
                Show {Math.min(remaining, PAGE_SIZE)} more
                <Icon name="arrowDown" size={16} strokeWidth={1.8} />
              </button>
            ) : (
              <button
                type="button"
                id="portfolio-show-less"
                className="btn btn-secondary portfolio-more-btn"
                onClick={collapse}
              >
                Show less
                <Icon
                  name="arrowDown"
                  size={16}
                  strokeWidth={1.8}
                  style={{ transform: 'rotate(180deg)' }}
                />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
