# Product Requirements Document

## Traditional Craft Directory

**Status:** Product definition and front-end prototype  
**Phase:** 1 — discovery directory  
**Product name:** Karigar

## 1. Product summary

Karigar is a web-based directory for discovering India's traditional craft practitioners and communities. Visitors can explore craft traditions and regions, find reviewed artisan profiles, and contact practitioners directly. The directory is not a marketplace and does not handle transactions.

The long-term product depends on accurate, consented, and reviewable information. The prototype deliberately starts without artisan profiles rather than inventing people or presenting unverified contact details as genuine.

## 2. Problem and opportunity

Traditional artisans can have limited digital visibility, rely on intermediaries to reach buyers, and be difficult for institutions and researchers to find. Craft information is also fragmented and may not be consistently verified.

A centralized, carefully maintained directory can improve discoverability, support direct connections, and document craft traditions while respecting the people and communities who sustain them.

## 3. Objectives

### Primary objectives

- Create a centralized directory of traditional artisans.
- Improve discovery by craft type, specialization, and region.
- Give visitors a direct way to contact listed practitioners.
- Make artisan information and craft summaries reviewable and traceable.
- Promote fair visibility for small-scale practitioners and craft communities.

### Secondary objectives

- Increase awareness of regional craftsmanship.
- Support the preservation and documentation of traditional crafts.
- Encourage ethical, direct sourcing.
- Support artisan livelihoods through increased digital exposure.

### Non-goals for Phase 1

- Online payments, checkout, or e-commerce.
- Order, logistics, or delivery management.
- Native mobile applications.
- AI-based recommendations.

## 4. Users and needs

| User | Need |
|---|---|
| Buyer or curious visitor | Find practitioners by craft or region and contact them without a marketplace intermediary. |
| Researcher or institution | Browse craft and regional information and find relevant practitioners. |
| Artisan or community representative | Have an accurate profile and contact details published with permission. |
| Directory administrator | Add, edit, review, verify, and maintain accurate profiles and reference information. |

## 5. User journeys

### Visitor

1. Arrives at the directory.
2. Browses by craft or region, or searches the artisan directory.
3. Opens a public profile to review the practitioner's background, specialization, experience, workshop information, and contact options.
4. Contacts the practitioner directly outside the platform.

### Administrator

1. Receives a profile submission or identifies an authoritative source.
2. Confirms identity, facts, permission to publish, and contact details.
3. Records supporting evidence and review information.
4. Creates or edits the profile and marks it public only after review.
5. Rechecks profiles periodically and corrects or removes outdated information.

## 6. Functional requirements

### 6.1 Discovery and navigation

- Provide connected pages for Home, Artisans, Crafts, Regions, Our approach, Admin, and individual artisan profiles.
- Allow search across public artisan names, craft specializations, regions, and profile descriptions.
- Filter public artisan listings by craft and region.
- Allow visitors to open a craft or region and continue to matching directory results.
- Show only reviewed and approved profiles publicly.
- Provide clear empty states when no reviewed listings match.

### 6.2 Artisan profiles

An approved profile may contain:

- Artisan name and background.
- Craft specialization and technique description.
- Years of experience, when known.
- Workshop location or address, when permission has been granted.
- Contact phone or email, when permission has been granted.
- Images of artwork or products with appropriate permission and attribution.
- Region or cultural origin associated with the practice.
- Verification status, review date, and supporting source references (administrative fields).

### 6.3 Craft and region catalog

- Provide browseable craft categories and regional indexes.
- Store craft name, category, region of origin, description, materials or techniques where supported, and reference sources.
- Clearly distinguish general introductory summaries from authoritative or community-reviewed knowledge.

### 6.4 Administration

- Authorized administrators can create, edit, review, verify, unverify, and remove artisan profiles.
- Administrators can manage craft categories and regions.
- Review actions must record who reviewed the profile, when, which evidence was checked, and whether publication consent was confirmed.
- Administrators can correct, unpublish, or remove information that is inaccurate, outdated, or no longer permitted for publication.

## 7. Data requirements and policy

### Artisan record

Required before publication: name, craft specialization, region, review outcome, evidence references, and permission to publish. Optional fields include background, experience, workshop details, contact details, and images.

### Craft record

Craft name, category, region or regions, descriptive summary, relevant materials and techniques, and one or more references. Community knowledge should be represented respectfully and checked with knowledgeable practitioners where feasible.

### Data quality rules

- Do not create fictional sample people or infer contact information.
- Prefer government, recognized craft organization, and other reliable sources; retain the exact references used for each profile.
- Obtain and document permission before publishing personal or workshop contact information and images.
- A directory verification badge means profile information was reviewed; it is not a product-quality guarantee, certification, or endorsement.
- Provide a correction and removal process.
- Minimize collection and retention of personal information.

## 8. Non-functional requirements

- **Accessibility:** semantic page structure, keyboard navigation, visible focus, readable contrast, descriptive image text, and responsive controls.
- **Responsive design:** support mobile, tablet, and desktop browsing.
- **Privacy and security:** protect contact information in transit and at rest; restrict administration to authenticated, authorized users; validate inputs; log administrative changes; and apply retention and access controls.
- **Performance:** keep search and filtering responsive as the verified directory grows; index backend search fields where required.
- **Reliability:** handle unavailable sources, invalid input, storage failures, and empty results explicitly.
- **Scalability:** separate public read access from authorized content management and support a persistent data store.
- **Maintainability:** keep craft references, artisan facts, and review metadata editable without code changes.

## 9. Success measures

Track the following with privacy-conscious analytics and a defined reporting period:

- Number of published artisan profiles.
- Number and proportion of profiles reviewed and verified.
- Craft and region coverage.
- Profile views and visitor engagement.
- Direct-contact link interactions, without recording private communications.
- Profile corrections, removals, and time to resolve reported issues.
- Adoption by artisans, researchers, institutions, and buyers.

The prototype does not currently collect analytics; baseline definitions and privacy notices are required before launch.

## 10. Assumptions and constraints

### Assumptions

- Artisans or authorized representatives are willing to provide information and consent to publication.
- Information can be checked against reliable sources or directly with practitioners and organizations.
- Visitors have internet access and can contact practitioners independently.

### Constraints and risks

- Digital literacy and connectivity may limit artisan participation.
- Initial verification is manual and requires staff capacity.
- Contact information and images require careful consent, access, and removal controls.
- Regional and cultural craft knowledge may be incomplete or disputed; broad summaries must not substitute for community expertise.
- Phase 1 does not facilitate sales or fulfill orders.

## 11. Acceptance criteria

- Visitors can navigate all directory pages and discover crafts by region or category.
- Search and filters return matching public profiles and do not expose pending or rejected records.
- A public profile displays the approved fields and only offers contact methods supplied with permission.
- Administrators can maintain profiles and catalog data through an authorized interface.
- Profile review evidence and consent are recorded before publication.
- Unavailable results, validation errors, and persistence failures are communicated clearly.
- The interface works on mobile and desktop and can be operated using a keyboard.
- The production system uses persistent, access-controlled storage; it does not rely on browser storage for personal contact information.

## 12. Prototype status and production gaps

The current implementation is a static, browser-based prototype with Home, Artisans, Crafts, Regions, Our approach, Admin, and dynamic artisan profile views. It demonstrates navigation, filtering, local profile entry, and a pending-to-verified workflow. The artisan directory starts empty to avoid fabricated listings.

This prototype does **not** meet production security or data-governance requirements: it has no backend, authentication, durable shared database, consent workflow, review evidence log, or analytics. Admin records are held in browser `localStorage`; no real personal or contact information should be entered. Catalog descriptions and images are illustrative and are not independently validated craft-specific records. Production use requires an authorized backend, privacy and consent controls, source-backed data, and an operational manual verification process.

## 13. Future enhancements

- Multilingual interface and localized craft descriptions.
- Artisan onboarding assistance and assisted data collection.
- Mobile application.
- Direct order support and e-commerce, subject to a separate scope and operational model.
- Government scheme information and integrations.
