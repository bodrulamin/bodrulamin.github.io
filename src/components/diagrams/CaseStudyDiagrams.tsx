import { Box, Down, Fig, Note, Row, Steps } from "./primitives";

/**
 * Architecture diagrams for each case study, drawn in HTML so they reflow
 * on a phone instead of scrolling sideways. Every box describes something
 * that is in the product's code; nothing here is aspirational.
 */

/** The voice-call pipeline EduCSP and Shongothon share in shape. */
function VoiceBroadcast({ audience, check }: { audience: string; check: string }) {
  return (
    <Fig title="AI voice-call broadcast" caption={`A message typed as text becomes a phone call to ${audience}.`}>
      <Row>
        <Box title="Written as text">ElevenLabs speaks it (text-to-speech). The price per 1,000 characters is shown before it is made.</Box>
        <Box title="Or recorded">With the microphone in the app.</Box>
      </Row>
      <Down label="same text in the same voice again: the existing clip is reused, nothing charged" />
      <Box title="Clip stored and registered once with the voice-call gateway">
        Length measured on the server from the audio, because it decides the price bracket.
      </Box>
      <Down />
      <Box title="Send" tone="accent">
        {check} Every number is charged up front, then the gateway runs it as one campaign.
      </Box>
      <Down />
      <Row>
        <Box title="Answered">Kept as charged.</Box>
        <Box title="Not answered after the last retry">Refunded through the ledger. A retried refund uses the same reference, so it is never paid twice.</Box>
      </Row>
    </Fig>
  );
}

function EduCSP() {
  return (
    <div className="space-y-6">
      <Fig title="Request path" caption="Every request is resolved to exactly one institution before it reaches a database.">
        <Box title="Browser" tone="muted">
          <code className="font-mono text-[0.85rem]">&lt;institution&gt;.educsp.com</code>
        </Box>
        <Down />
        <Box title="Next.js admin dashboard">TypeScript, built on the shared @revolop/core front-end library</Box>
        <Down label="JWT" />
        <Box title="Quarkus API" tone="accent">
          <p>Tenant resolver, first match wins:</p>
          <ol className="mt-1.5 list-decimal space-y-0.5 pl-5">
            <li>Platform admin override, used while provisioning</li>
            <li>Issuer of the verified JWT</li>
            <li>Tenant subdomain</li>
            <li>
              <code className="font-mono text-[0.82rem]">?tenant=</code> before login only
            </li>
            <li>Platform tenant</li>
          </ol>
        </Box>
        <Down label="datasource for that tenant, built on first use" />
        <Row cols={3}>
          <Box title="institute_school_a" tone="db">
            Own database
          </Box>
          <Box title="institute_madrasa_b" tone="db">
            Own database
          </Box>
          <Box title="institute_coaching_c" tone="db">
            Own database
          </Box>
        </Row>
        <Note>On a tenant subdomain, a token whose issuer names a different tenant is rejected with 401. Example database names are illustrative.</Note>
      </Fig>

      <Fig
        title="Provisioning a new institution"
        caption="Run from the platform admin screen while the API keeps serving every other tenant. No restart, no deployment."
      >
        <Steps
          steps={[
            { title: "Check the slug", body: "Reserved names and existing tenants are refused before anything is created." },
            { title: "CREATE DATABASE institute_<slug>", body: "On a raw autocommit connection, because PostgreSQL cannot create a database inside a transaction." },
            { title: "Export the schema", body: "A throwaway Hibernate factory builds the tables in the new database." },
            { title: "Seed as the tenant", body: "Roles and permissions, feature flags, the institution record and its first administrator. There is no default account." },
            { title: "Mark ACTIVE in the registry", body: "Only now will the resolver route requests to it.", tone: "accent" },
          ]}
        />
        <Note>
          If a step fails, no registry row exists, so nothing routes to the half-built database. It is left for manual cleanup on
          purpose rather than dropped automatically.
        </Note>
      </Fig>

      <VoiceBroadcast audience="every guardian on a list" check="On the SaaS plan the school pays per call; single-institution deployments are not billed." />
    </div>
  );
}

function Shongothon() {
  return (
    <div className="space-y-6">
      <Fig title="Platform" caption="One Flutter codebase for Android and the web, and a thin branded shell per client organisation.">
        <Row>
          <Box title="Flutter app">Android and web, one codebase</Box>
          <Box title="Branded WebView apps">One per organisation, built from a small config file</Box>
        </Row>
        <Down />
        <Box title="app.shongothon.com, Cloudflare Worker">Serves Flutter web and proxies /api</Box>
        <Down label="JWT (identity) + organisation header (context)" />
        <Box title="Quarkus API" tone="accent">
          controller, service, repository. Permissions are calculated per request.
        </Box>
        <Down />
        <Box title="PostgreSQL" tone="db">
          Shared schema, rows scoped by organisation. Branch tree via parent_branch_id.
        </Box>
      </Fig>

      <Fig
        title="Resolving a permission in the branch tree"
        caption="Authority flows down the tree, never up. Example: a user assigned at a district branch asks to edit a member in a ward branch two levels below."
      >
        <div className="grid gap-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-8">
          <ol aria-label="Example branch tree" className="space-y-2 text-[0.92rem]">
            <li>
              <Box title="Central" tone="muted">Not checked: above the user</Box>
            </li>
            <li className="pl-4">
              <Box title="District" tone="accent">User&rsquo;s assignment, depth 2</Box>
            </li>
            <li className="pl-8">
              <Box title="Upazila">depth 1</Box>
            </li>
            <li className="pl-12">
              <Box title="Ward (target)">depth 0</Box>
            </li>
          </ol>
          <Steps
            steps={[
              { title: "Load the target branch and all its ancestors", body: "Then fetch the user's assignments for those branches only, in one query." },
              {
                title: "Walk up from the target, one level at a time",
                body: "At each branch, the depth is how many levels the target sits below it.",
              },
              {
                title: "Does an assignment here reach this far down?",
                body: "If its power level is at least the depth, the primary role applies. If not, an optional fallback role can cover a set number of levels further down.",
              },
              { title: "Union the rights from every assignment that applies", body: "Each source is kept with its branch and depth, most specific first." },
              { title: "Allow the action only if the right is in the set", tone: "accent" },
            ]}
          />
        </div>
      </Fig>

      <Fig title="Weak connections" caption="Implemented in the app's network layer as an offline-first read interceptor.">
        <Row>
          <Box title="Saved and fresh">Answered from the device, no request.</Box>
          <Box title="Saved but stale">Shown at once where the screen allows it, then refreshed when the network answers.</Box>
          <Box title="Not saved, or after a write">Network first. The saved copy answers only if the network is down or returns 5xx.</Box>
          <Box title="Keyed per user">By user, organisation, language and URL, so switching never shows the wrong data.</Box>
        </Row>
      </Fig>

      <VoiceBroadcast
        audience="every member at a branch and below"
        check="Checks the VOICE_CALL_SEND right and re-checks each recipient against the branch tree; paid from the sender's balance."
      />
    </div>
  );
}

function RevolopCommerce() {
  return (
    <div className="space-y-6">
      <Fig title="System" caption="One API behind both front ends. Payment and courier providers plug in behind common interfaces.">
        <Row>
          <Box title="Storefront (Next.js)">Customers browse, pay and track orders</Box>
          <Box title="Merchant console (Next.js)">Catalogue, orders, stock, coupons, reports, users</Box>
        </Row>
        <Down label="JWT" />
        <Box title="Quarkus REST API, Java 25" tone="accent">
          catalogue, cart, orders, inventory, reports. Shared core: auth, roles, storage, settings, forms.
        </Box>
        <Down />
        <Row cols={3}>
          <Box title="PostgreSQL" tone="db">
            One database per client deployment
          </Box>
          <Box title="Payments">SSLCommerz, cash on delivery</Box>
          <Box title="Delivery">Steadfast courier</Box>
        </Row>
      </Fig>

      <Fig
        title="How stock follows an order"
        caption="Inventory listens to order events and updates stock in its own transaction, after the order is saved."
      >
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { event: "Order confirmed", onHand: "unchanged", reserved: "+ qty", note: "Units are held for this order." },
            { event: "Order cancelled", onHand: "unchanged", reserved: "− qty", note: "The hold is released." },
            { event: "Order shipped", onHand: "− qty", reserved: "− qty", note: "Units leave the warehouse." },
          ].map((r) => (
            <div key={r.event} className="rounded-[4px] border border-line-strong bg-raised px-4 py-3">
              <p className="font-sans text-[0.95rem] font-semibold text-ink">{r.event}</p>
              <dl className="mt-2 grid grid-cols-2 gap-1 text-[0.9rem]">
                <dt className="text-muted">On hand</dt>
                <dd className="font-mono text-[0.85rem] text-ink">{r.onHand}</dd>
                <dt className="text-muted">Reserved</dt>
                <dd className="font-mono text-[0.85rem] text-ink">{r.reserved}</dd>
              </dl>
              <p className="mt-2 text-[0.88rem]">{r.note}</p>
            </div>
          ))}
        </div>
        <Note>
          Available to sell = on hand − reserved − damaged, per variant and per warehouse. Every change is written as a stock
          movement with before and after values.
        </Note>
        <div className="mt-6">
          <Steps
            steps={[
              { actor: "Order service", title: "Save the order and publish an event", body: "confirmed, cancelled or shipped" },
              { actor: "Inventory listener", title: "After the order commits, update the variant's stock", body: "In a separate transaction." },
              { actor: "Inventory", title: "Write a stock movement", body: "Before and after values, linked to the order." },
              {
                actor: "Trade-off",
                title: "A failed reservation does not undo the order",
                body: "The order is already confirmed, so a failure has to be noticed and handled separately.",
                tone: "warn",
              },
            ]}
          />
        </div>
      </Fig>

      <Fig title="Payment and delivery" caption="Providers sit behind interfaces, so the order flow does not change with the provider.">
        <Steps
          steps={[
            { title: "Customer checks out", body: "Pays through the SSLCommerz checkout, or chooses cash on delivery." },
            { title: "Order confirmed", body: "Stock is reserved." },
            {
              title: "Send to Courier",
              body: "Creates the shipment through the courier plugin for the enabled provider (Steadfast). Safe to click twice: an existing shipment is returned, not duplicated.",
            },
            { title: "Courier rejects?", body: "The shipment is saved as FAILED with the reason, so it can be inspected and retried.", tone: "warn" },
            { title: "Status synced from the courier", body: "On demand, through the same plugin." },
          ]}
        />
      </Fig>
    </div>
  );
}

function HomeoChamber() {
  return (
    <div className="space-y-6">
      <div className="rounded-[4px] border border-todo-line bg-todo px-4 py-3 text-[0.95rem] text-ink">
        <p className="font-semibold">Early stage</p>
        <p className="mt-0.5">
          Live since December 2026 with no doctors using it yet. What follows is implemented and covered by automated tests, not
          proven at production scale.
        </p>
      </div>

      <Fig title="Tenant isolation in three independent layers" caption="Each layer would stop a cross-tenant read on its own.">
        <Box title="Next.js web app" tone="muted">
          Bangla and English, behind Traefik at homeo.revolop.com
        </Box>
        <Down label="JWT" />
        <Box title="Quarkus API">Tenant taken from the verified token only, never from anything the browser sends</Box>
        <Down />
        <div className="space-y-2">
          <Box title="Layer 1 · Hibernate @TenantId" tone="accent">
            Adds the tenant filter to every query on clinical tables.
          </Box>
          <Box title="Layer 2 · PostgreSQL FORCE row-level security" tone="accent">
            The tenant is set on each connection. With no tenant set, the database returns no rows.
          </Box>
          <Box title="Layer 3 · Composite foreign keys on (tenant_id, id)" tone="accent">
            A row cannot point at another tenant&rsquo;s row, even through a bug in the code.
          </Box>
        </div>
        <Note>Tests check isolation through the API and with raw SQL.</Note>
      </Fig>

      <Fig title="Prescription lifecycle" caption="Once issued, a prescription stays exactly as the patient received it.">
        <Steps
          steps={[
            { title: "Draft", body: "Autosaves, with conflict detection." },
            { title: "Issue", body: "Writes a version with a SHA-256 hash of its content.", tone: "accent" },
            { title: "Amend or void", body: "Needs a reason, and creates a new version." },
          ]}
        />
        <Note>Database triggers block updates and deletes on issued versions, even from raw SQL.</Note>
      </Fig>

      <Fig title="Reminder top-up, credited exactly once" caption="Three ways to learn a payment succeeded; one place that credits it.">
        <Box title="Order written as PENDING" tone="muted">
          Then the doctor pays on Revolop Billing&rsquo;s SSLCommerz page.
        </Box>
        <Down />
        <Row cols={3}>
          <Box title="Signed webhook">From Billing</Box>
          <Box title="Browser returns">Status read from Billing, not from the URL</Box>
          <Box title="Background check">For orders still pending</Box>
        </Row>
        <Down label="whichever arrives first" />
        <Box title="apply(order)" tone="accent">
          Locks the order row (SELECT … FOR UPDATE). Credits only if it is still PENDING and Billing reports this order&rsquo;s checkout
          for exactly the ordered amount. Then marks it PAID.
        </Box>
        <Note>The two later arrivals find the order already PAID and change nothing.</Note>
      </Fig>
    </div>
  );
}

const diagrams: Record<string, () => React.ReactElement> = {
  educsp: EduCSP,
  shongothon: Shongothon,
  "revolop-commerce": RevolopCommerce,
  homeochamber: HomeoChamber,
};

export function hasDiagram(slug: string) {
  return slug in diagrams;
}

export function CaseStudyDiagram({ slug }: { slug: string }) {
  const D = diagrams[slug];
  return D ? <D /> : null;
}
