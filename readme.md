# **India Advertisement – Final Product Architecture**

# **India Advertisement**

Architecture finalized

National business discovery and local advertising platform

[ListifyPro – Laravel Business Directory, Service Booking & Vendor Marketplace by clustercoding](https://images.openai.com/static-rsc-4/gjFEcleBcqs0rVKKUBiXK9BifrAG3Z163ke0YcJm2erfzZuZmzJo6-tmvbfU7G1pvPwar0L1GNvk4dcfDfDLD4dJnyXmj1UQAW5GA_3GOHIJrkBgdrf66UYqepjZ2Q9z5tAqFLebqS5PfylVzE2OmLTcju_ZgK1lKgvFKwscz3Y?purpose=inline)

[codecanyon.net](https://codecanyon.net/item/business-directory-pro/20446795?utm_source=chatgpt.com)

# **India**

National market, phased launch

# **All**

Business categories

# **Freemium**

Free listings + paid visibility

# **Web + PWA**

Responsive application

## **1. Technology architecture**

I recommend a modular monolithic architecture rather than microservices. You don't need the operational overhead of multiple services at the beginning.

**Next.js 16 – Public Website + PWA + Dashboards**

Customer · Business Owner · Sales Agent · Admin

**Payload CMS 3 – Application Backend**

REST API · Local API · Authentication · Access Control · Hooks

**PostgreSQL**

Business data, users, transactions, geography

**S3 Storage**

Images, logos, documents

**Redis (later)**

Caching, queues, rate limits

**External services**

Razorpay, SMS, email, WhatsApp

| Layer         | Technology                        |
| ------------- | --------------------------------- |
| Frontend      | Next.js 16 App Router             |
| UI            | Tailwind CSS + shadcn/ui          |
| Forms         | React Hook Form + Zod             |
| Data fetching | TanStack Query                    |
| Client state  | Zustand                           |
| Backend       | Payload CMS 3                     |
| Database      | PostgreSQL                        |
| ORM           | Payload database adapter          |
| Search        | PostgreSQL initially              |
| Geo search    | PostGIS                           |
| Storage       | S3-compatible storage             |
| Payments      | Razorpay                          |
| PWA           | Web App Manifest + Service Worker |

**Important:** Use Payload as the single source of truth for business data. Avoid maintaining a separate Laravel or Express backend for the same domain.

## **2. User roles and permissions**

Four primary roles, with permissions enforced on the server.

| Role             | Access                                  |
| ---------------- | --------------------------------------- |
| `customer`       | Search, enquiries, reviews, favorites   |
| `business-owner` | Manage owned businesses and advertising |
| `sales-agent`    | Manage assigned business accounts       |
| `admin`          | Full platform management                |

Additional user capabilities:

- A user can own multiple businesses.
- A business can have multiple authorized managers.
- A sales agent can manage multiple assigned businesses.
- An administrator can approve or suspend any business.
- A user may have more than one capability, without duplicating user accounts.

I recommend storing roles in a `roles` collection and using a `user-roles` relationship collection if you need multiple roles per user.

Do not use frontend route protection as your security boundary. Every Payload collection must enforce ownership and role access independently.

# **3. Detailed Payload CMS collections**

I would organize the project into eight domains.

## **3.1 Identity and access domain**

| Collection          | Important fields                                        |
| ------------------- | ------------------------------------------------------- |
| `users`             | name, email, phone, password, status, avatar, lastLogin |
| `roles`             | name, slug, permissions, description                    |
| `user-roles`        | user, role, assignedBy, expiresAt                       |
| `business-members`  | user, business, memberRole, status, invitedBy           |
| `agent-assignments` | agent, business, assignedBy, assignedAt                 |

**Role examples:**

- Customer
- Business Owner
- Business Manager
- Sales Agent
- Content Moderator
- Finance Manager
- Administrator
- Super Administrator

For the first release, you can keep roles as a relationship to `roles`, with permission definitions managed centrally. Avoid building a completely dynamic permission engine until the basic permissions are stable.

## **3.2 Business directory domain**

| Collection               | Important fields                                                              |
| ------------------------ | ----------------------------------------------------------------------------- |
| `businesses`             | name, slug, owner, description, logo, coverImage, categories, address, status |
| `business-branches`      | business, branchName, phone, address, location, status                        |
| `categories`             | name, slug, parent, icon, description, status                                 |
| `locations`              | name, slug, type, parent, code                                                |
| `business-categories`    | business, category, isPrimary                                                 |
| `business-hours`         | business, branch, day, openingTime, closingTime, isClosed                     |
| `business-services`      | business, title, description, price, images                                   |
| `business-verifications` | business, submittedBy, document, verificationStatus, reviewedBy               |

### **Business collection structure**

The `businesses` collection is the heart of the application.

Suggested fields:

```
{
  name: 'ABC Electronics',
  slug: 'abc-electronics-sagar',
  owner: 'user-id',
  description: 'Electronics and home appliances store',

  categories: ['electronics', 'mobile-shops'],

  contact: {
    phone: '+91XXXXXXXXXX',
    alternatePhone: '',
    whatsapp: '+91XXXXXXXXXX',
    email: 'example@email.com',
    website: ''
  },

  address: {
    line1: 'Main Market',
    landmark: '',
    pincode: '470001',
    locality: 'Civil Lines',
    city: 'Sagar',
    district: 'Sagar',
    state: 'Madhya Pradesh',
    country: 'India'
  },

  location: {
    latitude: 23.8388,
    longitude: 78.7378
  },

  status: 'pending',
  verificationStatus: 'unverified',

  isFeatured: false,
  averageRating: 0,
  totalReviews: 0
}
```

This is a conceptual data shape, not a literal Payload schema.

**Important architectural decisions:**

1. Use normalized location relationships instead of storing city and state as unvalidated strings.
2. Use a many-to-many relationship for business categories.
3. Keep business ownership separate from business membership.
4. Keep verification status separate from publication status.
5. Never allow owners to directly change `isFeatured`, `averageRating`, `totalReviews` or verification fields.

### **Location hierarchy**

**India**

**State**

**District**

**City / Town**

**Locality / Area**

Use one `locations` collection with a `type` field and self-referencing `parent`.

Examples:

- Madhya Pradesh → Sagar → Sagar City → Civil Lines
- Madhya Pradesh → Bhopal → Bhopal City → MP Nagar

Keep PIN codes in a separate `postal-codes` collection if you need multiple localities per PIN code or accurate geographical mapping.

## **3.3 Customer engagement domain**

| Collection        | Important fields                                                 |
| ----------------- | ---------------------------------------------------------------- |
| `enquiries`       | customer, business, branch, name, phone, message, source, status |
| `reviews`         | customer, business, rating, title, comment, status               |
| `favorites`       | user, business                                                   |
| `business-media`  | business, media, caption, type, sortOrder                        |
| `lead-activities` | enquiry, activityType, performedBy, metadata                     |
| `business-events` | business, eventType, source, sessionId, createdAt                |
| `reports`         | business, reportedBy, reason, description, status                |

### **Enquiry lifecycle**

1. **New enquiry**

   Customer submits a contact form.
2. **Assigned**

   Business receives the enquiry.
3. **Contacted**

   Business owner follows up.
4. **Converted / Not converted**

   Business updates the outcome.

Track the following customer actions:

- Business profile views
- Phone number reveal clicks
- WhatsApp clicks
- Website clicks
- Enquiry submissions
- Directions clicks

Do not treat a phone button click as a completed phone call. Actual call tracking requires a separate telephony integration.

For reviews, require a logged-in customer, enforce one review per customer/business where appropriate, and implement moderation before public display.

## **3.4 Monetization domain**

This domain implements the freemium business model.

| Collection       | Important fields                                                                    |
| ---------------- | ----------------------------------------------------------------------------------- |
| `plans`          | name, slug, price, billingCycle, features, limits, status                           |
| `subscriptions`  | business, plan, startDate, endDate, status, autoRenew                               |
| `advertisements` | business, campaignName, placement, creative, startDate, endDate, status             |
| `ad-impressions` | advertisement, business, placement, viewedAt                                        |
| `ad-clicks`      | advertisement, business, visitorSession, clickedAt                                  |
| `payments`       | user, business, subscription, amount, currency, provider, providerPaymentId, status |
| `coupons`        | code, discountType, discountValue, validFrom, validUntil, usageLimit                |
| `invoices`       | business, payment, invoiceNumber, amount, taxDetails, status                        |

### **Proposed plan structure**

| Feature            | Free  | Starter | Growth   | Premium   |
| ------------------ | ----- | ------- | -------- | --------- |
| Business profile   | Yes   | Yes     | Yes      | Yes       |
| Photos             | 3     | 10      | 25       | 50        |
| Services           | 3     | 10      | 25       | Unlimited |
| Offers             | 1     | 3       | 10       | Unlimited |
| Analytics          | Basic | Basic   | Advanced | Advanced  |
| Featured placement | No    | No      | Limited  | Priority  |

These are proposed entitlements. The final limits should be configurable through the `plans` collection, not hardcoded into frontend components.

**Critical distinction:** A paid subscription and an advertising campaign are different things.

- Subscription grants business account features.
- Advertisement buys a particular placement for a defined duration.
- A premium subscription should not automatically guarantee a particular search position.

### **Advertising placements**

Initially support:

1. Homepage sponsored businesses.
2. Category page sponsored businesses.
3. Search results sponsored listings.
4. Location page sponsored listings.
5. Homepage banner advertisements.

Every sponsored listing must be visibly labelled as sponsored. Organic search results should remain independent of payment.

### **Payment flow**

1. Business selects a paid plan or advertisement.
2. Backend creates a pending payment record.
3. Backend creates a Razorpay order.
4. Customer completes payment.
5. Backend verifies the signed payment webhook.
6. Payment is marked successful and entitlement is activated.

Never activate a subscription based solely on the frontend payment success callback. Verify the provider signature, make webhook processing idempotent, and maintain a transaction reference for every payment.

## **3.5 Platform administration domain**

| Collection        | Important fields                                               |
| ----------------- | -------------------------------------------------------------- |
| `banners`         | title, image, placement, targetUrl, startDate, endDate, status |
| `notifications`   | recipient, title, message, type, readAt                        |
| `support-tickets` | user, business, subject, message, status, assignedTo           |
| `audit-logs`      | user, action, collection, documentId, changes, createdAt       |
| `system-settings` | settingKey, settingValue, description                          |
| `postal-codes`    | code, city, district, state, location                          |

Use Payload Globals for single-instance content such as:

- Website settings
- Homepage content
- Footer/navigation
- SEO defaults
- Advertising settings

Do not put large relational datasets into a single Global.

## **3.6 Media architecture**

Use a `media` upload collection for:

- Business logos
- Business cover images
- Gallery photographs
- Advertisement creatives
- Verification documents

Use S3-compatible object storage for production. Keep private verification documents separate from publicly accessible business images. Payload upload access controls can protect file access as well as document access.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://payloadcms.com\&sz=32)

Payload+1



# **4. Complete collection relationship diagram**

This is the conceptual database relationship model.

\#chatgpt-mermaid-\_r_1rv\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1rv\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rv\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1rv\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1rv\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1rv\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1rv\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1rv\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1rv\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1rv\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1rv\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1rv\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1rv\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1rv\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1rv\_ p{margin:0;}#chatgpt-mermaid-\_r_1rv\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1rv\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1rv\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_1rv\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_1rv\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1rv\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1rv\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1rv\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_1rv\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1rv\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_1rv\_ .node rect,#chatgpt-mermaid-\_r_1rv\_ .node circle,#chatgpt-mermaid-\_r_1rv\_ .node ellipse,#chatgpt-mermaid-\_r_1rv\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_1rv\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_1rv\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_1rv\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_1rv\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1rv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1rv\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1rv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1rv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rv\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1rv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1rv\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}USERSUSER_ROLESROLESBUSINESSESBUSINESS_MEMBERSAGENT_ASSIGNMENTSBUSINESS_BRANCHESBUSINESS_CATEGORIESCATEGORIESLOCATIONSBUSINESS_SERVICESBUSINESS_HOURSBUSINESS_VERIFICATIONSBUSINESS_MEDIAENQUIRIESLEAD_ACTIVITIESREVIEWSFAVORITESSUBSCRIPTIONSPLANSADVERTISEMENTSPAYMENTSINVOICESAD_IMPRESSIONSAD_CLICKShasassignedownsmanageshasagentassignedcontainsclassifiedcontainsparentparentoffersscheduleverifiesdisplayssubmitsreceivestrackswritesreceivessavessavedsubscribesdefinesadvertisespaysgeneratesreceivesreceives

Some relationships in this diagram are intentionally one-to-many or many-to-many through junction collections. The actual Payload fields should reflect those relationships rather than duplicating embedded records.

# **5. Payload CMS access control architecture**

This is one of the most important parts of the project. A business owner must never be able to read or update another owner's private data by changing a document ID in an API request.

Payload supports collection-level, field-level and document-level access control. Access functions can return query constraints to restrict which records are accessible.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://payloadcms.com\&sz=32)

Payload+1



## **5.1 Permission structure**

Use permission keys such as:

```
const permissions = [
  'businesses.create',
  'businesses.read',
  'businesses.update',
  'businesses.delete',
  'businesses.verify',

  'enquiries.read',
  'enquiries.update',

  'advertisements.create',
  'advertisements.read',
  'advertisements.update',

  'payments.read',
  'payments.manage',

  'users.manage',
  'reports.read',
  'settings.manage',
]
```

Add scope to permissions:

| Scope      | Meaning                                    |
| ---------- | ------------------------------------------ |
| `own`      | Records owned by the current user          |
| `assigned` | Records assigned to the user               |
| `team`     | Records belonging to their team            |
| `all`      | All records, subject to role authorization |

For example:

- Business owner: `businesses.update: own`
- Business manager: `businesses.update: assigned`
- Sales agent: `businesses.read: assigned`
- Admin: `businesses.update: all`

## **5.2 Central access utilities**

Suggested folder:

```
src/
  access/
    permissions.ts
    hasPermission.ts
    isAdmin.ts
    isBusinessOwner.ts
    businessAccess.ts
    enquiryAccess.ts
    advertisementAccess.ts
```

Example access helper:

```
import type { Access } from 'payload'

export const isAdmin = ({ req }: Parameters<Access>[0]) => {
  return req.user?.roles?.some(
    (role) => typeof role === 'object' && role.slug === 'admin'
  ) ?? false
}

export const isAuthenticated = ({ req }: Parameters<Access>[0]) => {
  return Boolean(req.user)
}
```

For the real implementation, resolve roles and permissions from trusted server-side data. Never trust a `role`, `owner`, `businessId` or `scope` sent by the browser.

Example business ownership access:

```
import type { Access } from 'payload'

export const businessOwnerAccess: Access = ({ req }) => {
  const user = req.user

  if (!user) return false

  if (isAdmin({ req } as Parameters<Access>[0])) {
    return true
  }

  return {
    owner: {
      equals: user.id,
    },
  }
}
```

For managers, expand the ownership condition to include authorized `business-members` records. A centralized helper can return the combined query constraints.

## **5.3 Collection permission matrix**

| Collection     | Customer        | Owner              | Agent          | Admin    |
| -------------- | --------------- | ------------------ | -------------- | -------- |
| Businesses     | Published read  | Own                | Assigned       | All      |
| Categories     | Published read  | Read               | Read           | Manage   |
| Locations      | Read            | Read               | Read           | Manage   |
| Enquiries      | Create/read own | Own business       | Assigned       | All      |
| Reviews        | Create/read own | Read               | Read           | Moderate |
| Subscriptions  | None            | Own                | Assigned read  | All      |
| Advertisements | Published read  | Own                | Assigned       | All      |
| Payments       | Own             | Own business       | Limited        | All      |
| Users          | Own profile     | Own profile        | Own profile    | Manage   |
| Audit logs     | None            | Own business scope | Assigned scope | All      |

## **5.4 Field-level protection**

Never allow public APIs or business owners to write these fields:

```
owner
status
verificationStatus
isFeatured
averageRating
totalReviews
subscriptionStatus
paymentStatus
advertisementApproval
createdBy
```

These should be managed through server-side hooks, trusted services and restricted admin operations.

## **5.5 Important security rules**

1. Business creation automatically assigns the authenticated user as owner.
2. A business owner cannot change the owner relationship.
3. A business cannot become published without approval.
4. A payment cannot be marked paid through a normal update request.
5. Reviews cannot be edited by the business being reviewed.
6. Agents can only manage assigned businesses.
7. Private documents must not be exposed through public media URLs.
8. Rate-limit public enquiries, OTP requests and review submissions.
9. Audit sensitive administrative actions.
10. Validate every incoming payment webhook.

**One implementation detail:** Use `overrideAccess: false` for user-facing Local API operations where access checks must run. Server-side privileged jobs may intentionally use elevated access, but only after explicit authorization.

# **6. Next.js application route architecture**

I recommend keeping the customer-facing application, business dashboard and admin dashboard in one Next.js application, while using Payload Admin for internal content and data administration.

## **6.1 Project folder structure**

```
src/
├── app/
│   ├── (frontend)/
│   │   ├── page.tsx
│   │   ├── search/
│   │   │   └── page.tsx
│   │   ├── businesses/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── category/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── location/
│   │   │   └── [state]/
│   │   │       └── [city]/
│   │   │           └── page.tsx
│   │   ├── advertise/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   ├── verify-otp/
│   │   └── forgot-password/
│   │
│   ├── (dashboard)/
│   │   ├── customer/
│   │   │   ├── dashboard/
│   │   │   ├── favorites/
│   │   │   └── enquiries/
│   │   ├── business/
│   │   │   ├── dashboard/
│   │   │   ├── listings/
│   │   │   ├── branches/
│   │   │   ├── services/
│   │   │   ├── enquiries/
│   │   │   ├── reviews/
│   │   │   ├── advertisements/
│   │   │   ├── plans/
│   │   │   ├── billing/
│   │   │   └── settings/
│   │   └── agent/
│   │       ├── dashboard/
│   │       ├── businesses/
│   │       ├── leads/
│   │       └── commissions/
│   │
│   └── (payload)/
│       └── admin/
│
├── collections/
├── access/
├── hooks/
├── lib/
├── services/
├── components/
├── providers/
├── payload.config.ts
└── payload-types.ts
```

This is a proposed organization; actual Payload-generated admin route files and API route handlers should follow the installation template.

## **6.2 Public website routes**

| Route                      | Function                           |
| -------------------------- | ---------------------------------- |
| `/`                        | Homepage                           |
| `/search?q=...`            | Search results                     |
| `/businesses/[slug]`       | Business profile                   |
| `/category/[slug]`         | Category listing                   |
| `/location/[state]/[city]` | Local business discovery           |
| `/advertise`               | Advertiser landing page            |
| `/pricing`                 | Advertising and subscription plans |
| `/offers`                  | Local offers                       |
| `/about`                   | About India Advertisement          |
| `/contact`                 | Contact                            |

SEO should be built into the route architecture from day one.

For business pages, generate:

- Unique title and description.
- Canonical URL.
- Open Graph metadata.
- LocalBusiness structured data where applicable.
- Sitemap entries.
- Breadcrumb structured data.

Do not generate indexable pages for every possible combination of category, location and filter. That can create a large number of thin or duplicate pages.

## **6.3 Business dashboard routes**

**Business Dashboard**

**Overview**

/business/dashboard

**My Listings**

/business/listings

**Branches**

/business/branches

**Services**

/business/services

**Enquiries**

/business/enquiries

**Reviews**

/business/reviews

**Advertisements**

/business/advertisements

**Plans & Billing**

/business/plans

**Settings**

/business/settings

Dashboard overview metrics:

- Total profile views.
- Phone clicks.
- WhatsApp clicks.
- Total enquiries.
- Conversion rate.
- Active advertisement campaigns.
- Subscription status.

## **6.4 Admin dashboard**

Use Payload Admin for:

- User management.
- Business approvals.
- Category management.
- Location management.
- Reviews moderation.
- Advertisement approval.
- Payment monitoring.
- Platform settings.

You can later build a custom administrative Workbench if operational workflows become complicated.

## **6.5 Backend API structure**

Payload automatically generates collection REST APIs. I would use those for ordinary CRUD operations and create custom endpoints for business workflows.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://payloadcms.com\&sz=32)

Payload+1



Suggested custom endpoints:

| Endpoint                             | Purpose                  |
| ------------------------------------ | ------------------------ |
| `POST /api/businesses/register`      | Register business        |
| `POST /api/businesses/[id]/submit`   | Submit for approval      |
| `POST /api/enquiries/create`         | Submit enquiry           |
| `POST /api/businesses/[id]/favorite` | Save business            |
| `POST /api/advertisements/checkout`  | Create ad checkout       |
| `POST /api/payments/create-order`    | Create payment           |
| `POST /api/payments/webhook`         | Payment provider webhook |
| `GET /api/search/suggestions`        | Search autocomplete      |
| `GET /api/businesses/nearby`         | Nearby business search   |
| `POST /api/reviews/submit`           | Submit review            |

Keep business logic in reusable services rather than writing the same logic inside route handlers and Payload hooks.

Suggested services:

```
src/services/
├── business.service.ts
├── search.service.ts
├── enquiry.service.ts
├── review.service.ts
├── advertisement.service.ts
├── subscription.service.ts
├── payment.service.ts
├── notification.service.ts
└── analytics.service.ts
```

# **7. Search engine and listing ranking**

This will be one of the most important features of India Advertisement.

A directory is only useful if customers can find relevant businesses quickly.

## **7.1 Search filters**

Support:

- Business name.
- Category and subcategory.
- State, district, city and locality.
- PIN code.
- Nearby radius.
- Open now.
- Rating.
- Verified businesses.
- Available services.

Example:

`/search?q=plumber&city=sagar&radius=10`

## **7.2 Organic ranking algorithm**

I recommend a relevance-based ranking system, not simply ranking businesses by subscription price.

Proposed initial scoring model:

| Factor               | Weight |
| -------------------- | ------ |
| Search relevance     | 35%    |
| Location proximity   | 25%    |
| Verification         | 15%    |
| Rating and reviews   | 15%    |
| Profile completeness | 10%    |

This is an initial hypothesis that should be tested against real search behaviour.

Sponsored placements should be a separate section, clearly marked as advertisements.

## **7.3 Search implementation**

**Phase 1: PostgreSQL**

- Full-text search.
- Trigram similarity for spelling mistakes.
- Indexed category and location relationships.
- PostGIS for geographical radius searches.

**Phase 2: Meilisearch**

When search traffic grows, introduce Meilisearch for:

- Typo tolerance.
- Fast autocomplete.
- Faceted search.
- Ranking customization.
- Search analytics.

Don't introduce Elasticsearch or a separate search infrastructure at launch without a demonstrated need.

# **8. PWA architecture**

Your platform will work as a responsive web application and an installable Progressive Web App.

[Business Directory Script with App | Build Yelp Like Platform in 2026](https://images.openai.com/static-rsc-4/f7Of3YYD16Zfu4Q9l5FQLft-gSXflJWDYHdOmy-WTvhI-1HgjhFReEmctZVVfiMVjjgF3RwObE_RloX_pxmjLi0QEGIQPWs-mWAgQnZ7F0VtunGPneiPoW-5_3XwkdK_9DJc9rbYPLIe_Xvy9S6DSHNBb-nAIb5-c0Ln5YFX_Zo?purpose=inline)

**Mobile experience**

Search, call, WhatsApp, enquiries and account management.

[Mobile  dashboard for small business owners by Olushesi Azeez on Dribbble](https://images.openai.com/static-rsc-4/6l4EDCyoWB3cQU9-2ELrzrFaEe3buibfbrTHhQ9g0hUDWTA7jtlP6TTeBprMdKMaXIdxewJmGZ7Oa9ruIYzkhx5sSklKciL_BUFa3iFNPlwEUq9WVB5dGUXbWqED0AwqrOeOI8KRskJg9WdQ9Ts3mQNxP1bGE5bmnjKoRBKCv24?purpose=inline)

**Business experience**

Manage listings, track leads and advertisements.

PWA capabilities:

- Install on Android and desktop.
- App icon and splash screen.
- Push notifications with permission.
- Cached static assets.
- Offline access to selected previously visited pages.
- Background synchronization where supported.

Do not promise offline business search results unless the required data has actually been cached.

# **9. Recommended database indexes**

Plan these early because business discovery can become database-heavy.

| Collection        | Index                              |
| ----------------- | ---------------------------------- |
| Users             | email unique, phone                |
| Businesses        | slug unique, owner, status         |
| Categories        | slug unique, parent                |
| Locations         | slug, parent, type                 |
| Business branches | business, location                 |
| Enquiries         | business + createdAt, customer     |
| Reviews           | business + status, customer        |
| Subscriptions     | business + status                  |
| Advertisements    | status + startDate + endDate       |
| Payments          | providerPaymentId unique, business |
| Favorites         | user + business unique             |
| Agent assignments | agent + business                   |

For PostgreSQL, use migrations for schema evolution and preserve production data through reviewed migrations. Payload's Postgres adapter uses Drizzle and provides migration controls.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://payloadcms.com\&sz=32)

Payload+1



One additional recommendation: maintain aggregated business statistics separately from raw analytics events. Don't calculate all historical views and clicks every time a business profile loads.

# **10. Development roadmap**

I recommend building this in 10 phases.

## **Implementation plan**

Suggested development estimates for one experienced full-stack developer. Actual timing depends on UI scope, integrations and testing.

1. **Foundation and authentication**

   Priority 1

   Week 1–2
   - Next.js + Payload setup
   - PostgreSQL configuration
   - Users and roles
   - Authentication
   - RBAC utilities
   - Project folder structure
2. **Business directory**

   Week 3–4
   - Businesses
   - Categories
   - Location hierarchy
   - Business branches
   - Business services
   - Business registration
3. **Public website**

   Week 5–6
   - Homepage
   - Category pages
   - Search results
   - Business profile
   - SEO
   - Responsive UI
4. **Business dashboard**

   Week 7–8
   - Listing management
   - Branch management
   - Business analytics
   - Business verification
5. **Customer engagement**

   Week 9
   - Enquiries
   - Reviews
   - Favorites
   - Notifications
6. **Admin operations**

   Week 10
   - Business approvals
   - Moderation
   - Agent management
   - Audit logs
7. **Freemium and payments**

   Week 11–12
   - Plans
   - Subscription entitlements
   - Razorpay
   - Advertisements
   - Payment webhooks
8. **Advertising engine**

   Week 13
   - Sponsored listings
   - Banner placements
   - Impression tracking
   - Click tracking
9. **PWA and performance**

   Week 14
   - Manifest
   - Service worker
   - Caching
   - Performance optimization
10. **Production launch**

    Week 15–16
    - Security testing
    - SEO testing
    - Payment testing
    - Backup and monitoring
    - Initial district launch

This is approximately a 16-week MVP-to-launch plan, not a commitment to have every advanced feature of Justdial.

# **11. Suggested repository structure**

I recommend a single repository:

```
india-advertisement/
│
├── src/
│   ├── app/
│   ├── collections/
│   │   ├── Users.ts
│   │   ├── Roles.ts
│   │   ├── Businesses.ts
│   │   ├── Categories.ts
│   │   ├── Locations.ts
│   │   ├── Enquiries.ts
│   │   ├── Reviews.ts
│   │   ├── Plans.ts
│   │   ├── Subscriptions.ts
│   │   ├── Advertisements.ts
│   │   └── Payments.ts
│   │
│   ├── globals/
│   ├── access/
│   ├── hooks/
│   ├── endpoints/
│   ├── services/
│   ├── components/
│   │   ├── ui/
│   │   ├── public/
│   │   ├── business/
│   │   └── admin/
│   ├── providers/
│   ├── lib/
│   └── payload.config.ts
│
├── public/
├── migrations/
├── package.json
└── next.config.ts
```

Generate Payload types after collection changes and commit the generated types with the corresponding code.

# **12. Production infrastructure**

For your initial deployment, this would be sufficient:

**Production deployment**

**Cloudflare**

DNS / CDN / WAF

**Hostinger VPS**

Next.js + Payload

**PostgreSQL**

Private database

**S3 storage**

Media and documents

**Monitoring and backups**

Logs / alerts / recovery

Use separate development, staging and production databases. Keep PostgreSQL private, use HTTPS, back up uploaded files as well as database data, and test database restoration before launch.

# **13. Critical decisions before implementation**

There are four areas I would not leave ambiguous:

1. **Business verification:** A phone OTP proves control of a phone number, not that a business is legitimate. Have a separate verification workflow.
2. **Business ownership:** A business may have multiple authorized managers. Don't make the owner field your entire permission model.
3. **Advertising:** Paid visibility must be clearly labelled, and advertisers should not be able to manipulate organic rankings.
4. **Data quality:** Start with verified, useful listings in a small geographical area. Expanding to every Indian city before building listing quality is a mistake.

## **14. Recommended implementation order**

Start here

I would start coding in this exact order:

| Step | Implementation                           |
| ---- | ---------------------------------------- |
| 1    | Next.js + Payload CMS + PostgreSQL setup |
| 2    | Users, authentication and RBAC           |
| 3    | Locations and categories                 |
| 4    | Businesses and business memberships      |
| 5    | Business registration and approval       |
| 6    | Public search and business profiles      |
| 7    | Enquiries and customer accounts          |
| 8    | Business dashboard                       |
| 9    | Admin management                         |
| 10   | Freemium, payments and advertising       |

**Do not start with Razorpay or advertisements.** First establish the business directory, ownership, permissions and discovery workflow. Everything else depends on those foundations.

### **Official technical references**

- [Payload CMS – Overview](https://payloadcms.com/docs/getting-started/what-is-payload?trk=products_details_guest_secondary_call_to_action\&utm_source=chatgpt.com)
- [Payload Collections](https://payloadcms.com/docs/configuration/collections?utm_source=chatgpt.com)
- [Payload Access Control](https://payloadcms.com/docs/access-control/collections?utm_source=chatgpt.com)
- [Payload Relationships](https://payloadcms.com/docs/fields/relationship?utm_source=chatgpt.com)
- [Payload PostgreSQL Adapter](https://payloadcms.com/docs/database/postgres?utm_source=chatgpt.com)
- [Payload Database Migrations](https://payloadcms.com/docs/database/migrations?utm_source=chatgpt.com)

**Next step:** Build Phase 1 as a working codebase, including the Payload configuration, PostgreSQL adapter, authentication, role/permission collections and reusable access-control utilities. Then add the directory collections incrementally without introducing unnecessary complexity.
