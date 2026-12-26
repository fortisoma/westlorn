# FORTISOMA Premium Website Engineering Standard
Version: 1.0.0
Status: Proposed implementation baseline — not a production approval
Applies to: FORTISOMA-owned public websites

## 1. Purpose
Build distinctive, category-credible digital experiences that communicate each company's actual purpose, earn trust, explain value and create measurable next steps. The standard is shared; visual identities, content, interaction models and information architecture must remain company-specific.

## 2. Non-negotiable principles
1. Originality over template resemblance. Reference sites are quality benchmarks, never source designs to copy.
2. Brand specificity. Each site needs a recognisable visual grammar: art direction, type system, palette, layout logic, graphic language, motion principles and voice.
3. Substance before spectacle. Every visual element must clarify the proposition, demonstrate a capability or improve orientation.
4. Evidence-led claims. No invented clients, results, credentials, research validation, certifications, product availability or operational capabilities.
5. Conversion with integrity. One clear primary action per audience journey; no dark patterns, fake urgency or misleading lead capture.
6. Accessibility by design. Target WCAG 2.2 AA; keyboard operation, visible focus, semantic structure, contrast, labels, reduced motion and useful error states.
7. Performance by design. Set and measure Core Web Vitals; optimise images, fonts, scripts and rendering. Avoid animation that harms input responsiveness or reading.
8. Responsive completeness. Design and test mobile, tablet, laptop and wide desktop—not merely shrink desktop layouts.
9. Maintainability. Prefer semantic, modular components and documented tokens; minimise dependencies and avoid fragile one-off hacks.
10. Privacy and security. Collect the minimum data necessary; disclose purpose and retention; secure forms and integrations; no tracking before required consent.

## 3. Required design deliverables
- Brand experience brief and audience/proposition map.
- Sitemap and conversion journey for every intended audience.
- Design tokens for colour, typography, spacing, grid, radii, elevation and motion.
- Distinctive hero art direction and bespoke visual assets.
- Component inventory with interaction and responsive states.
- Page-level content hierarchy and proof/claims register.
- Mobile-first layouts and reduced-motion alternatives.
- Contact/enquiry specification, privacy impact and data-flow notes where collection exists.

## 4. Required experience architecture
Each site must include, where relevant to its real business:
- Clear positioning and audience identification.
- Specific capabilities/products with understandable outcomes and limitations.
- Method, process or operating model where it materially increases trust.
- Evidence, research, case studies or credentials only when substantiated.
- Dedicated audience/product pathways rather than one generic CTA.
- About, contact and appropriate legal/privacy information.
- Functional navigation, contact routes and forms; no decorative dead ends.

Do not force identical page counts or a universal sitemap across the portfolio. Depth follows the business model and available evidence.

## 5. Interaction and motion
Interactions must have a purpose, work with keyboard and touch, expose state accessibly and respect prefers-reduced-motion. Avoid scroll hijacking, inaccessible hover-only content, gratuitous parallax and motion that blocks content. Every interactive element needs loading, success, empty and error states as applicable.

## 6. Engineering quality gates
### Gate A — Discover and specify
Inspect repository, audience, approved positioning, domain, claims, existing assets and technical constraints. Record decisions and unknowns. No unsupported assumptions become public copy.

### Gate B — Design
Approve sitemap, conversion journeys, brand-specific art direction, design tokens and responsive component states. Benchmark against leading work for craft, not imitation.

### Gate C — Build
Implement in an isolated feature branch. Preserve existing working behaviour unless a documented change is intended. Keep content, components and tokens maintainable. Add metadata, social sharing, favicon, sitemap/robots and canonical URL only when domain is confirmed.

### Gate D — Verify
Run automated and manual checks:
- HTML validity and semantic landmarks.
- Keyboard-only navigation, focus order and visible focus.
- Screen-reader labels, headings, landmarks and form errors.
- WCAG 2.2 AA contrast and interaction checks.
- Reduced-motion behaviour.
- Responsive checks at narrow mobile, standard mobile, tablet, laptop and wide desktop.
- Broken links, CTA destinations, form validation and submission/error paths.
- Lighthouse performance, accessibility, best practices and SEO.
- Core Web Vitals using real-user data when available.
- Security headers, dependency review and form/data handling.
- Cross-browser checks on current Chromium, Firefox and WebKit/Safari.
Capture evidence, environment, date, tool versions, findings and unresolved defects.

### Gate E — Release
Production release requires approved content, verified contact routes, confirmed domain/DNS/hosting, privacy/legal review where relevant, no unresolved critical defects and explicit release approval. A merged branch or successful build alone does not mean production-ready.

## 7. Quality targets
- WCAG 2.2 AA: required target.
- Lighthouse: aim for 90+ in Performance, Accessibility, Best Practices and SEO on representative production routes; document unavoidable trade-offs rather than gaming scores.
- Core Web Vitals: target LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 at the 75th percentile when field data exists.
- Zero broken primary navigation or conversion links.
- No critical/high security findings at release.
- All public factual claims traceable to approved evidence.

## 8. Status vocabulary
Proposed != Approved != Designed != Implemented != Verified != Released != Operational.
Report each state separately. Never describe a site as world-class, award-winning, production-ready or independently verified without evidence supporting that exact claim.

## 9. Portfolio-wide governance
FORTISOMA owns the common quality bar and release discipline. Each operating company owns its proposition, audience, evidence and brand identity. Reusable engineering primitives may be shared; brand expression and page content must not be cloned. Work may proceed in parallel in isolated branches, but no branch is merged or released without its own review and gates.

## 10. Benchmark protocol
Compare each site against a curated set of best-in-class examples for visual hierarchy, typography, composition, interaction, mobile craft, accessibility, performance and conversion clarity. Record screenshots, criteria, scores and concrete deltas. Benchmarking is not a substitute for user testing or evidence of commercial effectiveness.
