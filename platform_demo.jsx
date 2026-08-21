import { useState } from "react";
import { Search, MapPin, Calendar, Building2, GraduationCap, Users, ShieldCheck, CheckCircle2, XCircle, ArrowRight, ArrowLeft, ChevronRight, Send, Megaphone, RefreshCw, Lock, Facebook, Globe, Mail } from "lucide-react";

const ROLES = {
  students: { label: "Students", color: "#C0862B", icon: Users },
  organizations: { label: "Organizations", color: "#1E8F5B", icon: Building2 },
  universities: { label: "Universities", color: "#C0453A", icon: GraduationCap },
};

const BASE_OPPORTUNITIES = [
  { id: "o1", title: "National Coding Challenge 2026", org: "TechCambodia", category: "Competitions", date: "Sep 14, 2026", location: "Phnom Penh" },
  { id: "o2", title: "UX Research Workshop", org: "Design Collective KH", category: "Workshops", date: "Sep 20, 2026", location: "Online" },
  { id: "o3", title: "Cybersecurity CTF: Angkor Cup", org: "CNCC Cambodia", category: "Competitions", date: "Oct 3, 2026", location: "Siem Reap" },
  { id: "o4", title: "Startup Pitch Seminar", org: "Mekong Ventures", category: "Seminars", date: "Sep 28, 2026", location: "Phnom Penh" },
  { id: "o5", title: "Cloud Infrastructure Career Fair", org: "CamTech Alliance", category: "Career", date: "Oct 11, 2026", location: "Phnom Penh" },
  { id: "o6", title: "ASEAN Youth Tech Conference", org: "ASEAN Digital Forum", category: "Conferences", date: "Nov 2, 2026", location: "Phnom Penh" },
];

const SCHOLARSHIPS = [
  { id: 1, title: "STEM Excellence Scholarship", org: "Royal University of Phnom Penh" },
  { id: 2, title: "Women in Tech Grant", org: "Institute of Technology of Cambodia" },
  { id: 3, title: "Rural Access Scholarship", org: "University of Battambang" },
  { id: 4, title: "Digital Innovation Fund", org: "Paragon International University" },
];

const UNIVERSITIES = [
  { id: 1, name: "Royal University of Phnom Penh", city: "Phnom Penh" },
  { id: 2, name: "Institute of Technology of Cambodia", city: "Phnom Penh" },
  { id: 3, name: "University of Battambang", city: "Battambang" },
  { id: 4, name: "Paragon International University", city: "Phnom Penh" },
  { id: 5, name: "University of Siem Reap", city: "Siem Reap" },
];

const CATEGORIES = ["Competitions", "Technology", "Business", "Workshops", "Seminars", "Conferences", "Career", "Other"];
const FILTER_CATEGORIES = ["All", ...CATEGORIES];

const REJECT_REASONS = [
  "We couldn't verify this organization against any public business or NGO registry.",
  "The email domain provided doesn't match a known organizational domain — looks like a personal address.",
  "No verifiable website or social presence was found for this organization.",
  "The details provided are inconsistent with how legitimate organizations typically register.",
  "This submission pattern matches accounts we usually see created by individual users, not organizations.",
];

const AD_SLOTS = [
  { headline: "CamTech Bootcamp — Fall Cohort Open", body: "12-week intensive in full-stack development. Scholarships available for RUPP and ITC students.", cta: "Learn more" },
  { headline: "Study Abroad Fair — Phnom Penh", body: "Meet 20+ partner universities from Asia and Europe. Free entry, Oct 5 at Koh Pich.", cta: "Reserve a seat" },
  { headline: "Mekong Ventures: Founder Fellowship", body: "$5,000 pre-seed grant plus mentorship for student-led startups.", cta: "Apply now" },
];

const AVATAR_COLORS = ["#1E8F5B", "#C0862B", "#C0453A", "#3B6FD4", "#8C5AC0"];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randPick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function slugify(name) { return name.toLowerCase().replace(/[^a-z0-9]+/g, ""); }

function initialsOf(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}
function colorFor(name) {
  let sum = 0;
  for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

function Avatar({ name, logoUrl, size = 44 }) {
  const [broken, setBroken] = useState(false);
  if (logoUrl && !broken) {
    return <img src={logoUrl} onError={() => setBroken(true)} alt={name} style={{ width: size, height: size, borderRadius: 12, objectFit: "cover", border: "3px solid #fff", boxShadow: "0 1px 3px rgba(16,20,27,0.15)", flexShrink: 0 }} />;
  }
  return (
    <div style={{ width: size, height: size, borderRadius: 12, background: colorFor(name), color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: size * 0.36, flexShrink: 0, border: "3px solid #fff", boxShadow: "0 1px 3px rgba(16,20,27,0.15)" }}>
      {initialsOf(name) || "?"}
    </div>
  );
}

function MediaBanner({ name, logoUrl, height = 170 }) {
  const [broken, setBroken] = useState(false);
  if (logoUrl && !broken) {
    return <img src={logoUrl} onError={() => setBroken(true)} alt={name} className="post-media" style={{ height }} />;
  }
  return (
    <div className="post-media post-media-placeholder" style={{ height, background: colorFor(name) }}>
      <span>{initialsOf(name) || "?"}</span>
    </div>
  );
}

function FacebookLink({ handle }) {
  if (!handle) return null;
  return (
    <a className="fb-link" href="#" onClick={(e) => e.preventDefault()} title="Link is a placeholder in this demo">
      <Facebook size={14} /> {handle}
    </a>
  );
}

function randomOpportunityDetail() {
  return {
    spotsLeft: randInt(3, 60),
    applicants: randInt(10, 400),
    fee: randPick(["Free", "Free for students", "$5 registration", "$10 registration"]),
  };
}
function randomScholarshipDetail() {
  return {
    amount: `$${randInt(3, 20) * 100} / year`,
    deadline: `${randPick(["Sep", "Oct", "Nov", "Dec"])} ${randInt(1, 28)}, 2026`,
    slots: randInt(2, 25),
    eligibility: randPick(["Undergraduate, GPA 3.0+", "Undergraduate or graduate, any major", "Final-year students only", "Open to all enrolled students"]),
  };
}
function randomUniversityDetail() {
  return { established: randInt(1950, 2010), students: `${randInt(2, 25)},${randInt(0, 9)}00+`, programs: randInt(15, 90), ranking: `#${randInt(1, 15)} in Cambodia` };
}
function randomOrgProfile(orgName) {
  const domains = ["org", "kh", "io", "net"];
  const slug = slugify(orgName);
  return {
    description: randPick([
      `${orgName} runs student-focused programs across Cambodia, connecting participants with mentors, industry partners, and hands-on experience.`,
      `${orgName} is a Phnom Penh based organization supporting youth development through events, competitions, and career programs.`,
      `${orgName} partners with universities and companies to give students real project exposure before graduation.`,
    ]),
    contactEmail: `hello@${slug}.${randPick(domains)}`,
    website: `https://${slug}.${randPick(domains)}`,
    facebook: `facebook.com/${slug}`,
    verified: true,
  };
}

function AdBox({ compact }) {
  const [idx, setIdx] = useState(() => randInt(0, AD_SLOTS.length - 1));
  const ad = AD_SLOTS[idx];
  return (
    <div className={`ad-box ${compact ? "compact" : ""}`}>
      <div className="ad-label"><Megaphone size={12} /> Advertisement</div>
      <div className="ad-headline">{ad.headline}</div>
      <div className="ad-body">{ad.body}</div>
      <div className="ad-footer">
        <button className="ad-cta">{ad.cta}</button>
        <button className="ad-refresh" onClick={() => setIdx((i) => (i + 1) % AD_SLOTS.length)}><RefreshCw size={12} /> Next ad</button>
      </div>
    </div>
  );
}

function GateStepper({ steps }) {
  return (
    <div className="stepper">
      {steps.map((s, i) => (
        <div className="stepper-row" key={i}>
          <div className={`stepper-node ${s.state}`}>
            {s.state === "pass" && <CheckCircle2 size={14} />}
            {s.state === "fail" && <XCircle size={14} />}
            {s.state === "active" && <span className="pulse-dot" />}
            {s.state === "idle" && <span className="idle-dot" />}
          </div>
          <div className="stepper-body">
            <div className="stepper-label">{s.label}</div>
            {s.note && <div className="stepper-note">{s.note}</div>}
          </div>
          {i < steps.length - 1 && <div className={`stepper-line ${s.state === "pass" ? "on" : ""}`} />}
        </div>
      ))}
    </div>
  );
}

function FullScreen({ onBack, backLabel, backDisabled, children }) {
  return (
    <div className="fullscreen">
      {onBack && (
        <button className="back-link" onClick={onBack} disabled={backDisabled}><ArrowLeft size={13} /> {backLabel}</button>
      )}
      {children}
    </div>
  );
}

function ProfileStat({ label, value }) {
  return (
    <div className="profile-stat">
      <div className="profile-stat-value">{value}</div>
      <div className="profile-stat-label">{label}</div>
    </div>
  );
}

// A profile is its own full dashboard page — cover, avatar, stats, tabs — reached with a back button, not an overlay.
function OrgProfileDashboard({ orgName, orgAccount, allOpportunities, accentColor, onBack }) {
  const [tab, setTab] = useState("overview");
  const isOwnOrg = orgAccount && orgAccount.name === orgName && orgAccount.status === "approved";
  const [profile] = useState(() => (isOwnOrg ? { description: orgAccount.description, contactEmail: orgAccount.email, website: orgAccount.website, facebook: orgAccount.facebook, verified: true } : randomOrgProfile(orgName)));
  const orgEvents = allOpportunities.filter((o) => o.org === orgName);
  const logoUrl = isOwnOrg ? orgAccount.logoUrl : undefined;

  return (
    <FullScreen onBack={onBack} backLabel="Back">
      <div className="dashboard-wrap">
        <div className="dashboard-card">
          <div className="dashboard-cover" style={{ background: `${accentColor}1A` }} />
          <div className="dashboard-head">
            <Avatar name={orgName} logoUrl={logoUrl} size={72} />
            <div className="dashboard-head-info">
              <h2>{orgName}</h2>
              {profile.verified && <div className="approved-pill"><ShieldCheck size={13} /> Verified organization</div>}
            </div>
          </div>
          <div className="dashboard-links">
            <span className="dashboard-link"><Mail size={13} /> {profile.contactEmail}</span>
            {profile.website && <span className="dashboard-link"><Globe size={13} /> {profile.website}</span>}
            {profile.facebook && <FacebookLink handle={profile.facebook} />}
          </div>
          <div className="profile-stats-row">
            <ProfileStat label="Opportunities posted" value={orgEvents.length} />
            <ProfileStat label="Status" value="Verified" />
          </div>
          <div className="subtab-row" style={{ margin: "0 24px" }}>
            {["overview", "events"].map((t) => (
              <button key={t} className={`subtab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ "--accent": accentColor }}>{t[0].toUpperCase() + t.slice(1)}</button>
            ))}
          </div>
          <div className="dashboard-body">
            {tab === "overview" && <p className="detail-desc" style={{ margin: 0 }}>{profile.description}</p>}
            {tab === "events" && (
              <div className="scholarship-list">
                {orgEvents.length === 0 && <div className="empty-state">No opportunities posted yet.</div>}
                {orgEvents.map((e) => (
                  <div className="scholarship-card" key={e.id}>
                    <div className="opp-title" style={{ marginBottom: 0 }}>{e.title}</div>
                    <span className="tag" style={{ borderColor: accentColor, color: accentColor }}>{e.category}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </FullScreen>
  );
}

function UniversityProfileDashboard({ university, accentColor, onBack }) {
  const [tab, setTab] = useState("about");
  const [detail] = useState(() => randomUniversityDetail());

  return (
    <FullScreen onBack={onBack} backLabel="Back">
      <div className="dashboard-wrap">
        <div className="dashboard-card">
          <div className="dashboard-cover" style={{ background: `${accentColor}1A` }} />
          <div className="dashboard-head">
            <Avatar name={university.name} size={72} />
            <div className="dashboard-head-info">
              <h2>{university.name}</h2>
              <div className="approved-pill"><ShieldCheck size={13} /> Verified & approved</div>
            </div>
          </div>
          <div className="dashboard-links">
            <span className="dashboard-link"><MapPin size={13} /> {university.city}</span>
            <FacebookLink handle={`facebook.com/${slugify(university.name)}`} />
          </div>
          <div className="profile-stats-row">
            <ProfileStat label="Established" value={detail.established} />
            <ProfileStat label="Students" value={detail.students} />
            <ProfileStat label="Programs" value={detail.programs} />
            <ProfileStat label="Ranking" value={detail.ranking} />
          </div>
          <div className="subtab-row" style={{ margin: "0 24px" }}>
            {["about", "events", "scholarships"].map((t) => (
              <button key={t} className={`subtab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ "--accent": accentColor }}>{t[0].toUpperCase() + t.slice(1)}</button>
            ))}
          </div>
          <div className="dashboard-body">
            {tab === "about" && (
              <p className="detail-desc" style={{ margin: 0 }}>Founded in {detail.established}, {university.name} offers programs across sciences, engineering, and the humanities to students across Cambodia.</p>
            )}
            {tab === "events" && (
              <div className="scholarship-list">
                {BASE_OPPORTUNITIES.slice(0, 3).map((o) => (
                  <div className="scholarship-card" key={o.id}>
                    <div><div className="opp-title">{o.title}</div><div className="opp-meta"><Calendar size={13} /> {o.date}</div></div>
                    <span className="tag" style={{ borderColor: accentColor, color: accentColor }}>{o.category}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === "scholarships" && (
              <div className="scholarship-list">
                {SCHOLARSHIPS.map((s) => <div className="scholarship-card" key={s.id}><div className="opp-title">{s.title}</div></div>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </FullScreen>
  );
}

function StudentsView({ orgAccount, publishedOrgOpportunities }) {
  const [oppTab, setOppTab] = useState("feed"); // feed | detail | org-profile
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [oppExtra, setOppExtra] = useState(null);

  const [mainTab, setMainTab] = useState("opportunities");

  const [schScreen, setSchScreen] = useState("feed");
  const [selectedSch, setSelectedSch] = useState(null);
  const [schExtra, setSchExtra] = useState(null);

  const [uniQuery, setUniQuery] = useState("");
  const [uniScreen, setUniScreen] = useState("feed");
  const [selectedUni, setSelectedUni] = useState(null);

  const allOpportunities = [...BASE_OPPORTUNITIES, ...publishedOrgOpportunities];
  const filtered = allOpportunities.filter(
    (o) => (category === "All" || o.category === category) && (o.title.toLowerCase().includes(query.toLowerCase()) || o.org.toLowerCase().includes(query.toLowerCase()))
  );
  const filteredUnis = UNIVERSITIES.filter((u) => u.name.toLowerCase().includes(uniQuery.toLowerCase()));

  const pickOpp = (o) => { setSelectedOpp(o); setOppExtra(randomOpportunityDetail()); setOppTab("detail"); };
  const pickSch = (s) => { setSelectedSch(s); setSchExtra(randomScholarshipDetail()); setSchScreen("detail"); };

  return (
    <div className="role-panel">
      <div className="subtab-row centered-row">
        {["opportunities", "scholarships", "universities"].map((t) => (
          <button key={t} className={`subtab ${mainTab === t ? "active" : ""}`} onClick={() => setMainTab(t)} style={{ "--accent": ROLES.students.color }}>{t[0].toUpperCase() + t.slice(1)}</button>
        ))}
      </div>

      {mainTab === "opportunities" && oppTab === "feed" && (
        <div className="centered-col">
          <div className="search-bar"><Search size={16} color="#9AA1AC" /><input placeholder="Search opportunities or organizers..." value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          <div className="chip-row">
            {FILTER_CATEGORIES.map((c) => (
              <button key={c} className={`chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)} style={{ "--accent": ROLES.students.color }}>{c}</button>
            ))}
          </div>
          <div className="post-feed">
            {filtered.length === 0 && <div className="empty-state">No opportunities match that search. Try a different keyword or filter.</div>}
            {filtered.map((o) => (
              <button key={o.id} className="feed-post" onClick={() => pickOpp(o)}>
                <div className="feed-post-header">
                  <Avatar name={o.org} logoUrl={o.logoUrl} size={30} />
                  <div className="feed-post-header-text">
                    <div className="feed-post-org">{o.org}</div>
                    <div className="feed-post-sub">{o.category} · {o.date}</div>
                  </div>
                </div>
                <MediaBanner name={o.title} logoUrl={o.logoUrl} />
                <div className="feed-post-caption">
                  <span className="feed-post-title">{o.title}</span>
                  <span className="feed-post-loc"><MapPin size={12} /> {o.location}</span>
                </div>
              </button>
            ))}
          </div>
          <AdBox />
        </div>
      )}

      {mainTab === "opportunities" && oppTab === "detail" && selectedOpp && oppExtra && (
        <FullScreen onBack={() => setOppTab("feed")} backLabel="Back to feed">
          <div className="fullscreen-card centered-block">
            <div className="org-profile-head">
              <Avatar name={selectedOpp.org} logoUrl={selectedOpp.logoUrl} size={48} />
              <div>
                <span className="tag" style={{ borderColor: ROLES.students.color, color: ROLES.students.color }}>{selectedOpp.category}</span>
              </div>
            </div>
            <h3>{selectedOpp.title}</h3>
            <p className="detail-desc">{selectedOpp.description || "Full details for this opportunity, including schedule and requirements, will be shared with registered students."}</p>
            <div className="detail-fields">
              <div className="detail-field"><span>Organizer</span>{selectedOpp.org}</div>
              <div className="detail-field"><span>Date / Deadline</span>{selectedOpp.date}</div>
              <div className="detail-field"><span>Location</span>{selectedOpp.location}</div>
              <div className="detail-field"><span>Contact</span>{selectedOpp.contact || `contact${randInt(10, 99)}@${slugify(selectedOpp.org)}.org`}</div>
              <div className="detail-field"><span>Facebook</span><FacebookLink handle={selectedOpp.facebook || `facebook.com/${slugify(selectedOpp.org)}`} /></div>
              <div className="detail-field"><span>Spots left</span>{oppExtra.spotsLeft}</div>
              <div className="detail-field"><span>Applicants so far</span>{oppExtra.applicants}</div>
              <div className="detail-field"><span>Registration fee</span>{oppExtra.fee}</div>
            </div>
            <button className="secondary-btn" style={{ marginBottom: 10 }} onClick={() => setOppTab("org-profile")}>View organizer profile</button>
            <button className="primary-btn" style={{ background: ROLES.students.color }}>Register / Apply <ArrowRight size={15} /></button>
          </div>
        </FullScreen>
      )}

      {mainTab === "opportunities" && oppTab === "org-profile" && selectedOpp && (
        <OrgProfileDashboard orgName={selectedOpp.org} orgAccount={orgAccount} allOpportunities={allOpportunities} accentColor={ROLES.students.color} onBack={() => setOppTab("detail")} />
      )}

      {mainTab === "scholarships" && schScreen === "feed" && (
        <div className="centered-col">
          <div className="feed-list">
            {SCHOLARSHIPS.map((s) => (
              <button key={s.id} className="opp-card" onClick={() => pickSch(s)}>
                <div className="opp-card-top-row">
                  <Avatar name={s.org} size={36} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="opp-title">{s.title}</div>
                    <div className="opp-meta"><Building2 size={13} /> {s.org}</div>
                  </div>
                  <ChevronRight size={16} color="#9AA1AC" />
                </div>
              </button>
            ))}
          </div>
          <AdBox />
        </div>
      )}
      {mainTab === "scholarships" && schScreen === "detail" && selectedSch && schExtra && (
        <FullScreen onBack={() => setSchScreen("feed")} backLabel="Back to scholarships">
          <div className="fullscreen-card centered-block">
            <div className="org-profile-head">
              <Avatar name={selectedSch.org} size={48} />
              <span className="tag" style={{ borderColor: ROLES.students.color, color: ROLES.students.color }}>Scholarship</span>
            </div>
            <h3>{selectedSch.title}</h3>
            <div className="detail-fields">
              <div className="detail-field"><span>Offered by</span>{selectedSch.org}</div>
              <div className="detail-field"><span>Amount</span>{schExtra.amount}</div>
              <div className="detail-field"><span>Deadline</span>{schExtra.deadline}</div>
              <div className="detail-field"><span>Slots available</span>{schExtra.slots}</div>
              <div className="detail-field"><span>Eligibility</span>{schExtra.eligibility}</div>
              <div className="detail-field"><span>Facebook</span><FacebookLink handle={`facebook.com/${slugify(selectedSch.org)}`} /></div>
            </div>
            <button className="primary-btn" style={{ background: ROLES.students.color }}>Apply for scholarship <ArrowRight size={15} /></button>
          </div>
        </FullScreen>
      )}

      {mainTab === "universities" && uniScreen === "feed" && (
        <div className="centered-col">
          <div className="search-bar"><Search size={16} color="#9AA1AC" /><input placeholder="Search universities..." value={uniQuery} onChange={(e) => setUniQuery(e.target.value)} /></div>
          <div className="feed-list">
            {filteredUnis.length === 0 && <div className="empty-state">No universities match that search.</div>}
            {filteredUnis.map((u) => (
              <button key={u.id} className="opp-card" onClick={() => { setSelectedUni(u); setUniScreen("profile"); }}>
                <div className="opp-card-top-row">
                  <Avatar name={u.name} size={36} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="opp-title">{u.name}</div>
                    <div className="opp-meta"><MapPin size={13} /> {u.city}</div>
                  </div>
                  <ChevronRight size={16} color="#9AA1AC" />
                </div>
              </button>
            ))}
          </div>
          <AdBox />
        </div>
      )}
      {mainTab === "universities" && uniScreen === "profile" && selectedUni && (
        <UniversityProfileDashboard university={selectedUni} accentColor={ROLES.students.color} onBack={() => setUniScreen("feed")} />
      )}
    </div>
  );
}

function OrgRegisterFlow({ orgAccount, setOrgAccount, onApprovedContinue }) {
  const [screen, setScreen] = useState(orgAccount?.status === "approved" ? "approved" : "form");
  const [form, setForm] = useState({ name: orgAccount?.name || "", email: orgAccount?.email || "", password: "", website: orgAccount?.website || "", facebook: orgAccount?.facebook || "", description: orgAccount?.description || "", logoUrl: orgAccount?.logoUrl || "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) return;
    setScreen("checking");
    setTimeout(() => {
      const reason = randPick(REJECT_REASONS);
      setOrgAccount({ ...form, status: "rejected", rejectReason: reason });
      setScreen("rejected");
    }, 1800);
  };

  const appeal = () => {
    setScreen("appealing");
    setTimeout(() => {
      setOrgAccount((prev) => ({ ...prev, status: "approved" }));
      setScreen("approved");
    }, 1600);
  };

  const editAgain = () => setScreen("form");

  return (
    <div className="grid-cols org-grid">
      <div>
        {screen === "form" && (
          <div className="form-card">
            <h3>Step 1 — Register your organization</h3>
            <p className="form-hint">Every new organization account is checked by our AI verification model before it can post opportunities.</p>
            <label className="field-label">Organization name</label>
            <input className="text-input" placeholder="e.g. TechCambodia" value={form.name} onChange={set("name")} />
            <label className="field-label">Contact email</label>
            <input className="text-input" placeholder="contact@organization.org" value={form.email} onChange={set("email")} />
            <label className="field-label">Password</label>
            <input className="text-input" type="password" placeholder="••••••••" value={form.password} onChange={set("password")} />
            <label className="field-label">Website (optional)</label>
            <input className="text-input" placeholder="https://organization.org" value={form.website} onChange={set("website")} />
            <label className="field-label">Facebook page (optional, not linked yet)</label>
            <input className="text-input" placeholder="facebook.com/organization" value={form.facebook} onChange={set("facebook")} />
            <label className="field-label">Organization logo (image URL, optional)</label>
            <div className="logo-row">
              <Avatar name={form.name || "Org"} logoUrl={form.logoUrl} size={44} />
              <input className="text-input" style={{ marginBottom: 0 }} placeholder="https://.../logo.png" value={form.logoUrl} onChange={set("logoUrl")} />
            </div>
            <label className="field-label" style={{ marginTop: 14 }}>What does your organization do?</label>
            <textarea className="text-input" rows={3} placeholder="Brief description students will see on your profile..." value={form.description} onChange={set("description")} />
            <button className="primary-btn" style={{ background: ROLES.organizations.color }} onClick={submit} disabled={!form.name.trim() || !form.email.trim() || !form.password.trim()}>
              <Send size={15} /> Create account
            </button>
          </div>
        )}

        {screen === "checking" && (
          <FullScreen onBack={null}>
            <div className="fullscreen-card" style={{ maxWidth: 480 }}>
              <h3>Step 2 — AI verification</h3>
              <div className="verifying-box"><span className="pulse-dot" style={{ background: ROLES.students.color }} /> AI model is analyzing this account for organizational legitimacy...</div>
            </div>
          </FullScreen>
        )}

        {screen === "rejected" && (
          <FullScreen onBack={editAgain} backLabel="Back to registration form">
            <div className="fullscreen-card" style={{ maxWidth: 480 }}>
              <h3>Step 3 — Verification result</h3>
              <div className="reject-box">
                <div className="reject-title"><XCircle size={16} /> Account rejected</div>
                <p className="reject-reason">{orgAccount?.rejectReason}</p>
                <p className="reject-note">This is a test build — the verification model always rejects on first pass, with a randomized reason each attempt.</p>
                <button className="secondary-btn" onClick={appeal}>Appeal for manual review</button>
              </div>
            </div>
          </FullScreen>
        )}

        {screen === "appealing" && (
          <FullScreen onBack={null}>
            <div className="fullscreen-card" style={{ maxWidth: 480 }}>
              <h3>Step 4 — Manual appeal</h3>
              <div className="verifying-box"><span className="pulse-dot" style={{ background: ROLES.students.color }} /> A human reviewer is checking your appeal...</div>
            </div>
          </FullScreen>
        )}

        {screen === "approved" && (
          <FullScreen onBack={editAgain} backLabel="Back to registration form">
            <div className="fullscreen-card" style={{ maxWidth: 480 }}>
              <h3>Account approved</h3>
              <div className="approved-box">
                <div className="reject-title" style={{ color: "#1E8F5B" }}><CheckCircle2 size={16} /> Your organization is verified</div>
                <p className="reject-note" style={{ marginBottom: 14 }}>You can now post opportunities, complete with contact info, description, and a logo.</p>
                <button className="primary-btn" style={{ background: ROLES.organizations.color }} onClick={onApprovedContinue}>Go to Submit Opportunity <ArrowRight size={15} /></button>
              </div>
            </div>
          </FullScreen>
        )}
      </div>
      <div><AdBox /></div>
    </div>
  );
}

function SubmitOpportunityFlow({ orgAccount, publishedOrgOpportunities, setPublishedOrgOpportunities }) {
  const [screen, setScreen] = useState("form");
  const [form, setForm] = useState({ title: "", category: CATEGORIES[0], date: "", location: "", contact: orgAccount?.email || "", facebook: orgAccount?.facebook || "", description: "", logoUrl: orgAccount?.logoUrl || "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const [current, setCurrent] = useState(null);
  const [phase, setPhase] = useState("processing");

  const idleSteps = [
    { label: "Submit opportunity", state: "idle" },
    { label: "AI content check", state: "idle" },
    { label: "Human review", state: "idle" },
    { label: "Published", state: "idle" },
  ];

  const stepsFor = (status) => {
    const map = {
      processing: ["pass", "active", "idle", "idle"],
      "checking-pass": ["pass", "pass", "active", "idle"],
      flagged: ["pass", "fail", "active", "idle"],
      review: ["pass", "pass", "pass", "active"],
      published: ["pass", "pass", "pass", "pass"],
    };
    const states = map[status] || ["idle", "idle", "idle", "idle"];
    return idleSteps.map((s, i) => ({ ...s, state: states[i], note: i === 1 && status === "flagged" ? "Flagged for manual review" : i === 3 && status === "published" ? "Live on student feed" : undefined }));
  };

  const submit = () => {
    if (!form.title.trim() || !form.date.trim() || !form.location.trim()) return;
    const willFlag = Math.random() < 0.5;
    setScreen("pipeline");
    setCurrent({ ...form });
    setPhase("processing");
    setTimeout(() => setPhase(willFlag ? "flagged" : "checking-pass"), 900);
    setTimeout(() => setPhase("review"), 1700);
    setTimeout(() => {
      setPhase("published");
      setPublishedOrgOpportunities((list) => [
        ...list,
        { id: `pub-${Date.now()}`, title: form.title, org: orgAccount.name, category: form.category, date: form.date, location: form.location, contact: form.contact, facebook: form.facebook, description: form.description, logoUrl: form.logoUrl },
      ]);
    }, 2600);
  };

  const submitAnother = () => {
    setForm({ title: "", category: CATEGORIES[0], date: "", location: "", contact: orgAccount?.email || "", facebook: orgAccount?.facebook || "", description: "", logoUrl: orgAccount?.logoUrl || "" });
    setScreen("form");
  };

  return (
    <div className="grid-cols org-grid">
      <div>
        {screen === "form" && (
          <div className="form-card">
            <h3>Step 1 — Submit an opportunity</h3>
            <p className="form-hint">Every submission runs through an AI content check before it reaches students.</p>
            <label className="field-label">Title</label>
            <input className="text-input" placeholder="e.g. National Coding Challenge 2026" value={form.title} onChange={set("title")} />
            <label className="field-label">Category</label>
            <select className="text-input" value={form.category} onChange={set("category")}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <label className="field-label">Date / Deadline</label>
            <input className="text-input" placeholder="e.g. Sep 30, 2026" value={form.date} onChange={set("date")} />
            <label className="field-label">Location</label>
            <input className="text-input" placeholder="e.g. Phnom Penh or Online" value={form.location} onChange={set("location")} />
            <label className="field-label">Contact email</label>
            <input className="text-input" placeholder="contact@organization.org" value={form.contact} onChange={set("contact")} />
            <label className="field-label">Facebook page (optional, not linked yet)</label>
            <input className="text-input" placeholder="facebook.com/eventpage" value={form.facebook} onChange={set("facebook")} />
            <label className="field-label">Description</label>
            <textarea className="text-input" rows={3} placeholder="What is this opportunity about?" value={form.description} onChange={set("description")} />
            <label className="field-label">Event image / logo (image URL, optional)</label>
            <div className="logo-row">
              <Avatar name={form.title || orgAccount.name} logoUrl={form.logoUrl} size={44} />
              <input className="text-input" style={{ marginBottom: 0 }} placeholder="https://.../poster.png" value={form.logoUrl} onChange={set("logoUrl")} />
            </div>
            <button className="primary-btn" style={{ background: ROLES.organizations.color }} onClick={submit} disabled={!form.title.trim() || !form.date.trim() || !form.location.trim()}>
              <Send size={15} /> Submit opportunity
            </button>
          </div>
        )}

        {screen === "pipeline" && current && (
          <FullScreen onBack={submitAnother} backLabel="Submit another opportunity" backDisabled={phase !== "published"}>
            <div className="fullscreen-card" style={{ maxWidth: 480 }}>
              <h3>Step 2 — Review pipeline</h3>
              <p className="form-hint">Live status of "{current.title}" moving through the platform.</p>
              <GateStepper steps={stepsFor(phase)} />
            </div>
          </FullScreen>
        )}
      </div>
      <div>
        <div className="pipeline-card">
          <h3 style={{ marginTop: 0 }}>Published opportunities</h3>
          <p className="form-hint">Everything your organization has posted so far.</p>
          {publishedOrgOpportunities.length === 0 && <div className="empty-state">Nothing published yet.</div>}
          <div className="scholarship-list">
            {publishedOrgOpportunities.map((o) => (
              <div className="scholarship-card" key={o.id}>
                <div className="opp-title" style={{ marginBottom: 0 }}>{o.title}</div>
                <span className="tag" style={{ borderColor: ROLES.organizations.color, color: ROLES.organizations.color }}>{o.category}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 16 }}><AdBox /></div>
      </div>
    </div>
  );
}

function OrganizationsView({ orgAccount, setOrgAccount, publishedOrgOpportunities, setPublishedOrgOpportunities }) {
  const [tab, setTab] = useState("register");
  const isApproved = orgAccount?.status === "approved";

  return (
    <div className="role-panel">
      <div className="subtab-row">
        <button className={`subtab ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")} style={{ "--accent": ROLES.organizations.color }}>Register Account</button>
        <button className={`subtab ${tab === "submit" ? "active" : ""}`} onClick={() => setTab("submit")} style={{ "--accent": ROLES.organizations.color }}>
          Submit Opportunity {!isApproved && <Lock size={11} style={{ marginLeft: 4, verticalAlign: -1 }} />}
        </button>
      </div>

      {tab === "register" && (
        <OrgRegisterFlow orgAccount={orgAccount} setOrgAccount={setOrgAccount} onApprovedContinue={() => setTab("submit")} />
      )}

      {tab === "submit" && !isApproved && (
        <div className="locked-panel">
          <Lock size={22} color="#9AA1AC" />
          <h3 style={{ margin: "12px 0 6px" }}>Register and get approved first</h3>
          <p className="form-hint" style={{ margin: 0 }}>Your organization needs an approved account before it can post opportunities to students.</p>
          <button className="secondary-btn" style={{ marginTop: 16, width: "auto", padding: "10px 20px" }} onClick={() => setTab("register")}>Go to Register Account</button>
        </div>
      )}

      {tab === "submit" && isApproved && (
        <SubmitOpportunityFlow orgAccount={orgAccount} publishedOrgOpportunities={publishedOrgOpportunities} setPublishedOrgOpportunities={setPublishedOrgOpportunities} />
      )}
    </div>
  );
}

function UniversitiesView() {
  const [screen, setScreen] = useState("home");
  return (
    <div className="role-panel">
      {screen === "home" && (
        <>
          <div className="uni-header">
            <Avatar name="Royal University of Phnom Penh" size={44} />
            <div>
              <h3 style={{ margin: 0 }}>Royal University of Phnom Penh</h3>
              <div className="approved-pill"><ShieldCheck size={13} /> Verified & approved</div>
            </div>
          </div>
          <p className="form-hint">This is your university's account. Open your public profile to see exactly what students see when they view it.</p>
          <button className="secondary-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => setScreen("profile")}>Open public profile</button>
        </>
      )}
      {screen === "profile" && (
        <UniversityProfileDashboard university={{ name: "Royal University of Phnom Penh", city: "Phnom Penh" }} accentColor={ROLES.universities.color} onBack={() => setScreen("home")} />
      )}
    </div>
  );
}

export default function PlatformDemo() {
  const [role, setRole] = useState("students");
  const [orgAccount, setOrgAccount] = useState(null);
  const [publishedOrgOpportunities, setPublishedOrgOpportunities] = useState([]);
  const active = ROLES[role];
  const Icon = active.icon;

  return (
    <div className="app-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .app-root { --bg:#FFFFFF; --surface:#F7F8FA; --surface-2:#FFFFFF; --border:#E4E7EC; --text:#10141B; --text-dim:#6B7280; background:var(--bg); color:var(--text); font-family:'Inter',sans-serif; min-height:100%; }
        .app-root * { box-sizing: border-box; }
        .topbar { position:sticky; top:0; z-index:10; display:flex; align-items:center; justify-content:space-between; padding:18px 28px; border-bottom:1px solid var(--border); background:rgba(255,255,255,0.9); backdrop-filter:blur(6px); flex-wrap:wrap; gap:12px; }
        .brand { display:flex; align-items:center; gap:10px; font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:18px; letter-spacing:0.02em; }
        .brand-mark { width:30px; height:30px; border-radius:8px; background:var(--surface); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; }
        .role-switch { display:flex; gap:6px; background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:4px; }
        .role-btn { display:flex; align-items:center; gap:6px; padding:8px 14px; border-radius:7px; border:none; background:transparent; color:var(--text-dim); font-size:13px; font-weight:500; cursor:pointer; }
        .role-btn.active { background:#fff; color:var(--text); box-shadow:0 1px 2px rgba(16,20,27,0.08), inset 0 0 0 1px var(--border); }
        .role-btn.active svg { color:var(--accent-color); }
        .hero { padding:40px 28px 24px; border-bottom:1px solid var(--border); text-align:center; }
        .hero-eyebrow { font-family:'JetBrains Mono',monospace; font-size:11px; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:10px; }
        .hero h1 { font-family:'Space Grotesk',sans-serif; font-size:30px; font-weight:700; margin:0 0 10px; letter-spacing:-0.01em; }
        .hero p { color:var(--text-dim); font-size:14px; max-width:560px; line-height:1.6; margin:0 auto; }
        .role-panel { padding:24px 28px 40px; }
        .subtab-row { display:flex; gap:4px; margin-bottom:20px; border-bottom:1px solid var(--border); flex-wrap:wrap; }
        .subtab-row.centered-row { justify-content:center; }
        .subtab { display:flex; align-items:center; background:none; border:none; color:var(--text-dim); font-size:13px; font-weight:500; padding:10px 16px; cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; }
        .subtab.active { color:var(--text); border-bottom-color:var(--accent); }
        .centered-col { display:flex; flex-direction:column; align-items:center; }
        .search-bar { display:flex; align-items:center; gap:8px; background:var(--surface); border:1px solid var(--border); border-radius:9px; padding:10px 14px; margin-bottom:14px; width:100%; max-width:520px; }
        .search-bar input { background:none; border:none; outline:none; color:var(--text); font-size:13px; width:100%; }
        .search-bar input::placeholder { color:#9AA1AC; }
        .chip-row { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:22px; justify-content:center; max-width:520px; }
        .chip { font-family:'JetBrains Mono',monospace; font-size:11px; padding:6px 12px; border-radius:100px; border:1px solid var(--border); background:var(--surface); color:var(--text-dim); cursor:pointer; }
        .chip.active { border-color:var(--accent); color:var(--accent); background:#fff; box-shadow:0 0 0 1px var(--accent) inset; }
        .grid-cols { display:grid; grid-template-columns:1.1fr 1fr; gap:20px; }
        .org-grid { grid-template-columns:1fr 1fr; }
        @media (max-width:820px) { .grid-cols { grid-template-columns:1fr; } }

        /* Facebook-style post feed, centered on the page */
        .post-feed { display:flex; flex-direction:column; gap:20px; width:100%; max-width:520px; margin-bottom:24px; }
        .feed-post { text-align:left; background:#fff; border:1px solid var(--border); border-radius:14px; overflow:hidden; cursor:pointer; padding:0; box-shadow:0 1px 3px rgba(16,20,27,0.05); width:100%; }
        .feed-post:hover { border-color:#C7CCD4; }
        .feed-post-header { display:flex; align-items:center; gap:10px; padding:12px 14px; }
        .feed-post-header-text { display:flex; flex-direction:column; }
        .feed-post-org { font-weight:600; font-size:13.5px; }
        .feed-post-sub { font-size:11.5px; color:var(--text-dim); }
        .post-media { width:100%; display:block; object-fit:cover; }
        .post-media-placeholder { display:flex; align-items:center; justify-content:center; color:#fff; font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:44px; letter-spacing:0.02em; }
        .feed-post-caption { padding:12px 14px 16px; display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .feed-post-title { font-weight:600; font-size:14.5px; line-height:1.4; }
        .feed-post-loc { display:flex; align-items:center; gap:4px; font-size:11.5px; color:var(--text-dim); white-space:nowrap; }

        .feed-list { display:flex; flex-direction:column; gap:10px; margin-bottom:20px; width:100%; max-width:520px; }
        .opp-card { text-align:left; background:#fff; border:1px solid var(--border); border-radius:10px; padding:14px; cursor:pointer; width:100%; box-shadow:0 1px 2px rgba(16,20,27,0.03); }
        .opp-card:hover { border-color:#C7CCD4; }
        .opp-card-top-row { display:flex; align-items:flex-start; gap:10px; }
        .opp-title { font-weight:600; font-size:14px; margin-bottom:4px; }
        .opp-meta { display:flex; align-items:center; gap:5px; color:var(--text-dim); font-size:12px; }
        .opp-meta-row { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
        .tag { font-family:'JetBrains Mono',monospace; font-size:10px; border:1px solid; padding:3px 8px; border-radius:100px; }
        .fullscreen { min-height:520px; display:flex; flex-direction:column; align-items:center; }
        .fullscreen > .back-link { align-self:flex-start; max-width:640px; width:100%; }
        .fullscreen-card { background:#fff; border:1px solid var(--border); border-radius:12px; padding:28px; max-width:640px; box-shadow:0 1px 3px rgba(16,20,27,0.04); }
        .centered-block { width:100%; }
        .detail-content h3, .fullscreen-card h3 { font-family:'Space Grotesk'; font-size:22px; margin:10px 0 12px; }
        .detail-desc { color:var(--text-dim); font-size:13px; line-height:1.7; margin:0 0 18px; }
        .detail-fields { display:flex; flex-direction:column; gap:10px; margin-bottom:20px; }
        .detail-field { font-size:13px; display:flex; flex-direction:column; gap:2px; word-break:break-word; }
        .detail-field span { font-family:'JetBrains Mono',monospace; font-size:10px; text-transform:uppercase; letter-spacing:0.05em; color:#9AA1AC; }
        .fb-link { display:inline-flex; align-items:center; gap:6px; color:#3B6FD4; text-decoration:none; font-size:13px; }
        .primary-btn { display:flex; align-items:center; justify-content:center; gap:8px; border:none; color:#fff; font-weight:600; font-size:13px; padding:11px 16px; border-radius:8px; cursor:pointer; width:100%; }
        .primary-btn:disabled { opacity:0.45; cursor:not-allowed; }
        .secondary-btn { background:var(--surface); border:1px solid var(--border); color:var(--text); font-weight:500; font-size:13px; padding:10px 16px; border-radius:8px; cursor:pointer; width:100%; }
        .back-link { display:flex; align-items:center; gap:6px; background:none; border:none; color:var(--text-dim); font-size:12px; cursor:pointer; padding:0; margin-bottom:18px; }
        .back-link:disabled { opacity:0.4; cursor:not-allowed; }
        .empty-state { color:#9AA1AC; font-size:13px; padding:20px; text-align:center; border:1px dashed var(--border); border-radius:10px; width:100%; }
        .scholarship-list { display:flex; flex-direction:column; gap:10px; }
        .scholarship-card { display:flex; justify-content:space-between; align-items:center; background:#fff; border:1px solid var(--border); border-radius:10px; padding:16px; }
        .form-card, .pipeline-card { background:#fff; border:1px solid var(--border); border-radius:10px; padding:20px; box-shadow:0 1px 3px rgba(16,20,27,0.04); }
        .form-card h3, .pipeline-card h3 { font-family:'Space Grotesk'; margin:0 0 6px; font-size:16px; }
        .form-hint { color:var(--text-dim); font-size:12px; margin:0 0 16px; }
        .field-label { font-family:'JetBrains Mono',monospace; font-size:10px; text-transform:uppercase; color:#9AA1AC; margin-bottom:6px; display:block; }
        .text-input { width:100%; background:var(--surface); border:1px solid var(--border); color:var(--text); font-size:13px; padding:10px 12px; border-radius:8px; margin-bottom:14px; resize:vertical; font-family:'Inter'; }
        .text-input:focus { outline:none; border-color:var(--accent-color); background:#fff; }
        .logo-row { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
        .submission-list { display:flex; flex-direction:column; gap:16px; max-height:480px; overflow-y:auto; }
        .submission-item { border:1px solid var(--border); border-radius:10px; padding:14px; background:var(--surface); }
        .submission-title { font-weight:600; font-size:13px; margin-bottom:12px; }
        .stepper { display:flex; flex-direction:column; }
        .stepper-row { display:flex; align-items:flex-start; gap:10px; position:relative; padding-bottom:16px; }
        .stepper-row:last-child { padding-bottom:0; }
        .stepper-node { width:20px; height:20px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; z-index:1; }
        .stepper-node.idle { background:#fff; border:1px solid var(--border); }
        .stepper-node.idle .idle-dot { width:6px; height:6px; border-radius:50%; background:#C7CCD4; }
        .stepper-node.active { background:rgba(192,134,43,0.12); border:1px solid #C0862B; }
        .stepper-node.pass { background:rgba(30,143,91,0.12); border:1px solid #1E8F5B; color:#1E8F5B; }
        .stepper-node.fail { background:rgba(192,69,58,0.12); border:1px solid #C0453A; color:#C0453A; }
        .pulse-dot { display:inline-block; width:6px; height:6px; border-radius:50%; background:#C0862B; animation:pulse 1s infinite; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
        .stepper-line { position:absolute; left:9px; top:20px; width:1px; height:16px; background:var(--border); }
        .stepper-line.on { background:#1E8F5B; }
        .stepper-label { font-size:12.5px; font-weight:500; }
        .stepper-note { font-size:11px; color:var(--text-dim); margin-top:2px; }
        .uni-header { display:flex; align-items:center; gap:14px; margin-bottom:16px; }
        .org-profile-head { display:flex; align-items:center; gap:12px; margin-bottom:14px; margin-top:6px; }
        .approved-pill { display:flex; align-items:center; gap:5px; font-family:'JetBrains Mono',monospace; font-size:11px; color:#1E8F5B; margin-top:4px; }
        .verifying-box { display:flex; align-items:center; gap:10px; background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:14px; font-size:13px; color:var(--text-dim); }
        .reject-box { background:rgba(192,69,58,0.06); border:1px solid #C0453A; border-radius:10px; padding:16px; }
        .approved-box { background:rgba(30,143,91,0.06); border:1px solid #1E8F5B; border-radius:10px; padding:16px; }
        .reject-title { display:flex; align-items:center; gap:8px; color:#C0453A; font-weight:600; font-size:14px; margin-bottom:10px; }
        .reject-reason { font-size:13px; line-height:1.6; color:var(--text); margin:0 0 10px; }
        .reject-note { font-size:11px; color:var(--text-dim); margin:0 0 14px; }
        .locked-panel { max-width:420px; background:#fff; border:1px dashed var(--border); border-radius:10px; padding:32px; text-align:center; }
        .ad-box { background:var(--surface); border:1px dashed #C7CCD4; border-radius:10px; padding:16px; width:100%; max-width:420px; }
        .ad-label { display:flex; align-items:center; gap:6px; font-family:'JetBrains Mono',monospace; font-size:10px; letter-spacing:0.05em; text-transform:uppercase; color:#9AA1AC; margin-bottom:10px; }
        .ad-headline { font-family:'Space Grotesk'; font-weight:600; font-size:14px; margin-bottom:6px; }
        .ad-body { font-size:12px; color:var(--text-dim); line-height:1.6; margin-bottom:14px; }
        .ad-footer { display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .ad-cta { background:#fff; border:1px solid var(--border); color:var(--text); font-size:12px; font-weight:500; padding:8px 14px; border-radius:7px; cursor:pointer; }
        .ad-refresh { display:flex; align-items:center; gap:5px; background:none; border:none; color:#9AA1AC; font-size:11px; cursor:pointer; }

        /* Profile dashboard page */
        .dashboard-wrap { width:100%; max-width:760px; }
        .dashboard-card { background:#fff; border:1px solid var(--border); border-radius:16px; overflow:hidden; box-shadow:0 1px 3px rgba(16,20,27,0.05); }
        .dashboard-cover { height:100px; }
        .dashboard-head { display:flex; align-items:flex-end; gap:16px; padding:0 24px; margin-top:-36px; }
        .dashboard-head-info { padding-bottom:4px; }
        .dashboard-head-info h2 { font-family:'Space Grotesk'; font-size:22px; margin:0 0 4px; }
        .dashboard-links { display:flex; flex-wrap:wrap; gap:16px; padding:16px 24px 0; font-size:12.5px; color:var(--text-dim); }
        .dashboard-link { display:flex; align-items:center; gap:6px; }
        .profile-stats-row { display:flex; gap:12px; flex-wrap:wrap; padding:18px 24px; }
        .profile-stat { background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:10px 16px; min-width:110px; }
        .profile-stat-value { font-family:'Space Grotesk'; font-weight:700; font-size:16px; }
        .profile-stat-label { font-family:'JetBrains Mono'; font-size:10px; text-transform:uppercase; color:#9AA1AC; margin-top:2px; }
        .dashboard-body { padding:20px 24px 28px; }
      `}</style>

      <div className="topbar" style={{ "--accent-color": active.color }}>
        <div className="brand"><div className="brand-mark"><Icon size={16} color={active.color} /></div>PLATFORM</div>
        <div className="role-switch">
          {Object.entries(ROLES).map(([key, r]) => {
            const RIcon = r.icon;
            return (
              <button key={key} className={`role-btn ${role === key ? "active" : ""}`} style={{ "--accent-color": r.color }} onClick={() => setRole(key)}>
                <RIcon size={14} /> {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="hero" style={{ "--accent-color": active.color }}>
        <div className="hero-eyebrow" style={{ color: active.color }}>{active.label.toUpperCase()} VIEW</div>
        {role === "students" && (<><h1>Find what's next.</h1><p>Browse verified opportunities, scholarships, and universities across Cambodia. Click a post to open it, or view a full profile.</p></>)}
        {role === "organizations" && (<><h1>Reach students, verified.</h1><p>Register an account and get approved, step by step, before you can post opportunities.</p></>)}
        {role === "universities" && (<><h1>One profile, fully synced.</h1><p>Once verified, your university's events and scholarships stay in sync across the student dashboard.</p></>)}
      </div>

      {role === "students" && <StudentsView orgAccount={orgAccount} publishedOrgOpportunities={publishedOrgOpportunities} />}
      {role === "organizations" && <OrganizationsView orgAccount={orgAccount} setOrgAccount={setOrgAccount} publishedOrgOpportunities={publishedOrgOpportunities} setPublishedOrgOpportunities={setPublishedOrgOpportunities} />}
      {role === "universities" && <UniversitiesView />}
    </div>
  );
}
