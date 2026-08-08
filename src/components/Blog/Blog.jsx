import React, { useState } from "react";
import { Container } from "react-bootstrap";
import "./Blog.css";

const articles = [
  {
    icon: "🔒",
    title: "Simple Auth Patterns Every Junior Dev Should Know",
    date: "Jan 2026",
    readTime: "6 min read",
    summary:
      "Breaking down JWT, session-based auth, and OAuth flows in plain language — with code examples you can actually use.",
    tags: ["Security", "Backend", "Node.js"],
    url: null,
    status: "published",
    content: [
      {
        type: "p",
        text: "Authentication is the part of backend development where juniors are most likely to make mistakes that matter. Not bugs that crash your app — bugs that quietly let the wrong people in. This is what I wish someone had explained to me clearly before I built my first login system.",
      },
      {
        type: "h3",
        text: "Session-based auth: the original approach",
      },
      {
        type: "p",
        text: "When a user logs in, the server creates a session record in a database and sends back a session ID in a cookie. On every subsequent request, the browser sends that cookie, the server looks up the session ID, and knows who you are. It's simple, stateful, and easy to invalidate — log out means delete the session record.",
      },
      {
        type: "p",
        text: "The downside: your server has to check the database on every single request. For small apps this is fine. For apps running on multiple servers behind a load balancer, you need a shared session store (usually Redis) or every server needs to be able to reach the same database.",
      },
      {
        type: "h3",
        text: "JWT: stateless tokens",
      },
      {
        type: "p",
        text: "A JSON Web Token is a self-contained package: it holds the user's ID, role, and an expiry time, all signed with a secret key. The server doesn't need to store anything — it just verifies the signature on every request. This makes JWTs great for distributed systems and APIs consumed by mobile apps.",
      },
      {
        type: "p",
        text: "The trade-off: you can't easily invalidate a JWT before it expires. If a user's token is compromised, or if you need to log them out immediately (say, after a password change), you have to build a token blacklist — which brings back the database lookup you were trying to avoid. For most apps, short expiry times (15 minutes) plus a refresh token flow is the right balance.",
      },
      {
        type: "h3",
        text: "OAuth: letting someone else handle it",
      },
      {
        type: "p",
        text: "OAuth 2.0 is how 'Sign in with Google' works. Instead of handling passwords yourself, you redirect the user to Google, Google authenticates them and sends you a code, you exchange that code for an access token, and you use that token to fetch the user's profile. You never touch a password.",
      },
      {
        type: "p",
        text: "For most apps aimed at general users, OAuth is the right call. You're offloading the hardest security problems — password storage, breach response, multi-factor auth — to companies whose entire job is getting that right. The implementation complexity is worth it.",
      },
      {
        type: "h3",
        text: "The three things that actually matter",
      },
      {
        type: "p",
        text: "First: never store plain-text passwords. Always hash with bcrypt or Argon2 — not MD5, not SHA-256. Second: always use HTTPS. Tokens and session IDs sent over plain HTTP can be intercepted by anyone on the same network. Third: validate on the server. Never trust anything the client sends you — not user IDs, not roles, not permissions. Check them against your database on every request that needs them.",
      },
      {
        type: "p",
        text: "Auth is not a solved problem you can copy-paste and forget. It requires understanding what you're protecting, what attack vectors exist, and what the trade-offs of each approach are. Start simple, understand what you've built, and add complexity only when you genuinely need it.",
      },
    ],
  },
  {
    icon: "🧠",
    title: "How I Built a Portfolio That Actually Gets Replies",
    date: "Oct 2025",
    readTime: "5 min read",
    summary:
      "A look at the design decisions, tech stack, and iteration process behind this portfolio — from first commit to polished product.",
    tags: ["React", "Design", "Portfolio"],
    url: null,
    status: "published",
    content: [
      {
        type: "p",
        text: "Most junior portfolios look the same. A hero section with your name, three Bootstrap cards for projects, a contact form that doesn't work, and a skills section with progress bars that show HTML at 90% and Docker at 30% — even though nobody actually measures those things. I built three of those before I decided to think harder about what a portfolio is actually for.",
      },
      {
        type: "h3",
        text: "What a portfolio is actually for",
      },
      {
        type: "p",
        text: "A portfolio has one job: get a technical person to spend 90 seconds on it and then reach out. Not impress designers. Not win awards. Get a reply. That reframe changed every decision I made.",
      },
      {
        type: "h3",
        text: "The tech stack — and why I kept it boring",
      },
      {
        type: "p",
        text: "React + Vite. Not Next.js, not Remix, not Astro. I considered them all and kept coming back to the same question: what do I actually know well enough to explain in an interview? React and Vite is the honest answer. Using a framework you half-understand just to put it on your resume is a trap — a senior engineer will find the seam in five minutes.",
      },
      {
        type: "p",
        text: "I added React Router for client-side navigation, lazy loading for each route so the initial bundle stays small, and an ErrorBoundary so a broken section doesn't take down the whole page. These aren't flashy choices. They're the choices that show you understand how production React apps are structured.",
      },
      {
        type: "h3",
        text: "The terminal theme — a calculated risk",
      },
      {
        type: "p",
        text: "The green-on-black terminal aesthetic and the custom HUD crosshair cursor are deliberately unusual. I knew they would split opinion — some people would love it, some would think it's gimmicky. I made the bet anyway because the alternative (another blue-and-white card layout) guarantees you're forgettable.",
      },
      {
        type: "p",
        text: "The boot screen in particular was a decision I thought about carefully. I built it as a terminal animation that plays once — stored in localStorage, so returning visitors skip it. The first impression it gives is: this person can animate state machines, write CSS keyframes, and thinks about UX edge cases. That's worth more than a hero image.",
      },
      {
        type: "h3",
        text: "What I'd do differently",
      },
      {
        type: "p",
        text: "Ship one original project earlier. I spent too long polishing the portfolio itself — the cursor, the theme, the transitions — when the thing recruiters actually click on is the GitHub links. A portfolio that points to interesting repos will always outperform a beautiful portfolio that points to tutorial clones.",
      },
      {
        type: "p",
        text: "I'd also write sooner. This article is the first thing I've shipped in public that isn't code. Writing forces you to articulate why you made the decisions you made — and that skill is exactly what interviews test.",
      },
      {
        type: "h3",
        text: "The one thing that matters most",
      },
      {
        type: "p",
        text: "Honesty. Don't claim five years of experience if you have one. Don't list ten clients if you haven't had any. Don't put progress bars on your skills — they communicate nothing and invite scrutiny you don't want. The developers who review your portfolio have been doing this long enough to smell a CV padded with confidence. Be specific about what you've built, clear about what you want to learn, and direct about where you are in your journey. That's what gets a reply.",
      },
    ],
  },
  {
    icon: "⚡",
    title: "From Vanilla JS to React: Lessons From the Rewrite",
    date: "May 2025",
    readTime: "4 min read",
    summary:
      "What I learned migrating a multi-page static site to a modern React SPA with Vite, React Router, and component-driven architecture.",
    tags: ["React", "JavaScript", "Migration"],
    url: null,
    status: "published",
    content: [
      {
        type: "p",
        text: "I had a portfolio. It was five HTML files, a single stylesheet, and a jQuery script for the mobile menu. It worked. It loaded fast. And every time I wanted to change the navigation, I had to update it in five places.",
      },
      {
        type: "h3",
        text: "The moment I knew it had to change",
      },
      {
        type: "p",
        text: "I added a new project to my portfolio and spent 40 minutes updating HTML, fixing broken links, and making sure the active nav state was right on every page. Then I changed my email address and did it all again. That's when I understood what React was actually solving — not just 'interactive UIs', but the problem of state that needs to be consistent across your entire application.",
      },
      {
        type: "h3",
        text: "Setting up the new stack",
      },
      {
        type: "p",
        text: "I chose Vite over Create React App because the dev server starts in under a second and hot module replacement is near-instant. The difference in developer experience is real — when iteration speed doubles, you experiment twice as much. I added React Router for client-side navigation so page transitions feel instant, and set up lazy loading so each route only loads its own code.",
      },
      {
        type: "h3",
        text: "The hardest part: thinking in components",
      },
      {
        type: "p",
        text: "The biggest mental shift wasn't JSX syntax or hooks — it was learning to see a page as a tree of reusable pieces. My old HTML had the navigation duplicated five times because copy-paste is easy. In React, I wrote it once as a component and imported it everywhere. When I changed one nav link, it updated everywhere instantly.",
      },
      {
        type: "p",
        text: "The rule I settled on: if you're writing the same markup twice, it should be a component. If a component has more than 150 lines, it's probably doing too much. These aren't absolute laws, but they kept me from writing components that are impossible to reason about.",
      },
      {
        type: "h3",
        text: "What vanilla JS is still good for",
      },
      {
        type: "p",
        text: "Spending time with vanilla JS before React was not wasted time — it was essential. I understand what React is doing because I've done it manually. I know what the virtual DOM is replacing because I've called querySelector and manually updated the DOM. Junior developers who go straight to React often struggle to debug it because they're debugging an abstraction they don't fully understand.",
      },
      {
        type: "h3",
        text: "The lesson I'd give to anyone starting out",
      },
      {
        type: "p",
        text: "Build something real in vanilla JS first. Not a tutorial — something you care about. Then rewrite it in React. The rewrite will be faster, cleaner, and easier to maintain. More importantly, you'll understand exactly why — and that understanding is what separates developers who use frameworks from developers who understand them.",
      },
    ],
  },
  
];

function ArticleReader({ article, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 9000,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '2rem 1rem', overflowY: 'auto', backdropFilter: 'blur(4px)',
    }}>
      <article style={{
        background: '#0d1a0f', border: '1px solid rgba(0,230,0,0.2)',
        borderRadius: '1rem', maxWidth: '680px', width: '100%',
        padding: '2.5rem 2rem', position: 'relative',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
      }}>
        <button
          onClick={onClose}
          aria-label="Close article"
          style={{
            position: 'absolute', top: '1.2rem', right: '1.2rem',
            background: 'none', border: '1px solid rgba(0,230,0,0.25)',
            color: '#00ff88', borderRadius: '50%', width: 32, height: 32,
            fontSize: '1.1rem', cursor: 'pointer', lineHeight: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >×</button>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
          {article.tags.map(t => (
            <span key={t} className="blog-tag">{t}</span>
          ))}
        </div>

        <h2 style={{ color: '#d4ffd4', fontWeight: 800, fontSize: '1.5rem', marginBottom: '0.4rem', lineHeight: 1.3 }}>
          {article.title}
        </h2>
        <p style={{ color: 'rgba(164,212,164,0.5)', fontSize: '0.82rem', marginBottom: '2rem' }}>
          {article.date} · {article.readTime}
        </p>

        <div style={{ color: '#a0d4a0', lineHeight: 1.8, fontSize: '0.97rem' }}>
          {article.content.map((block, i) => {
            if (block.type === 'h3') return (
              <h3 key={i} style={{ color: '#00ff88', fontWeight: 700, margin: '1.8rem 0 0.6rem', fontSize: '1.05rem' }}>
                {block.text}
              </h3>
            );
            return <p key={i} style={{ marginBottom: '1rem' }}>{block.text}</p>;
          })}
        </div>
      </article>
    </div>
  );
}

function Blog() {
  const [openArticle, setOpenArticle] = useState(null);

  return (
    <Container>
      <section className="blog-section" id="blog">
        <h2 style={{ color: "#00ff88", fontWeight: 800, textAlign: "center" }}>
          Blog &amp; Articles
        </h2>
        <p style={{ textAlign: "center", color: "#a0d4a0", marginBottom: "1.5rem" }}>
          Thoughts on code, design, and building things that matter.
        </p>
        <div className="blog-grid">
          {articles.map((a, i) => {
            const isPublished = a.status === 'published' && a.content;
            const Tag = a.url ? "a" : "div";
            const linkProps = a.url
              ? { href: a.url, target: "_blank", rel: "noopener noreferrer" }
              : {};
            return (
              <Tag
                key={i}
                className={`blog-card${!isPublished && !a.url ? ' blog-card-draft' : ''}`}
                {...linkProps}
                {...(isPublished ? { onClick: () => setOpenArticle(a), role: 'button', tabIndex: 0, style: { cursor: 'pointer' } } : {})}
              >
                <div className="blog-card-icon">{a.icon}</div>
                <div className="blog-card-content">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                    <h3 style={{ margin: 0 }}>{a.title}</h3>
                    {a.status === 'draft' && (
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '20px', background: 'rgba(0,230,0,0.1)', color: '#00ff88', border: '1px solid rgba(0,230,0,0.25)', whiteSpace: 'nowrap' }}>✍️ Writing soon</span>
                    )}
                    {isPublished && (
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '20px', background: 'rgba(0,230,0,0.15)', color: '#00ff88', border: '1px solid rgba(0,230,0,0.4)', whiteSpace: 'nowrap' }}>📖 Read</span>
                    )}
                  </div>
                  <div className="blog-card-meta">
                    <span>{a.date}</span>
                    <span>·</span>
                    <span>{a.readTime}</span>
                  </div>
                  <p>{a.summary}</p>
                  <div className="blog-tags">
                    {a.tags.map((t) => (
                      <span key={t} className="blog-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </Tag>
            );
          })}
        </div>
        <div className="blog-coming-soon">
          More articles coming soon — stay tuned ✍️
        </div>
      </section>

      {openArticle && (
        <ArticleReader article={openArticle} onClose={() => setOpenArticle(null)} />
      )}
    </Container>
  );
}

export default Blog;
