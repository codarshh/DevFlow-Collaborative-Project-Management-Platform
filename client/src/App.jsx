import { useState } from 'react';
import { Link, Route, Routes, useSearchParams } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import CommentsPage from './pages/CommentsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { loadComments } from './utils/commentsStorage.js';
import { loadUsername, saveUsername } from './utils/profileStorage.js';

function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">COLLABORATE · PLAN · DELIVER</p>
        <h1>
          Make teamwork
          <br />
          <span>flow naturally.</span>
        </h1>
        <p className="intro">
          A shared workspace for projects, tasks and teams. Built collaboratively by our student
          engineering team.
        </p>
        <div className="actions">
          <a
            className="primary"
            href="https://github.com/rajan9test/DevFlow-Collaborative-Project-Management-Platform/issues"
          >
            Explore student issues
          </a>
          <a className="secondary" href="/api-docs">
            API documentation
          </a>
        </div>
      </section>
      <section className="cards">
        <article>
          <b>01 / PLAN</b>
          <h2>Organize projects</h2>
          <p>Bring work, people and priorities into one place.</p>
        </article>
        <article>
          <b>02 / TRACK</b>
          <h2>Move work forward</h2>
          <p>Break projects into actionable tasks and milestones.</p>
        </article>
        <article>
          <b>03 / LEARN</b>
          <h2>Build together</h2>
          <p>Practice real GitHub collaboration through student-owned issues.</p>
        </article>
      </section>
    </>
  );
}

function SectionPage({ eyebrow, title, description }) {
  return (
    <section className="hero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro">{description}</p>
    </section>
  );
}

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
  const matchingComments = query
    ? loadComments().filter(
      (c) =>
        c.text.toLowerCase().includes(query.toLowerCase()) ||
        c.author.toLowerCase().includes(query.toLowerCase())
    )
    : [];

  return (
    <section className="comments-page">
      <div className="comments-intro">
        <p className="eyebrow">SEARCH</p>
        <h1>{query ? `Results for "${query}"` : 'Search DevFlow'}</h1>
        <p className="intro">
          {query
            ? `Found ${matchingComments.length} matching ${matchingComments.length === 1 ? 'comment' : 'comments'
            }.`
            : 'Search across projects, tasks, comments, and team members.'}
        </p>
      </div>

      {query && matchingComments.length > 0 && (
        <div className="comments-list">
          {matchingComments.map((comment) => (
            <article key={comment.id} className="comment-card">
              <div className="comment-content">
                <div className="comment-header">
                  <span className="comment-author">{comment.author}</span>
                  <Link className="btn-edit" to="/comment">
                    Open in Comment
                  </Link>
                </div>
                <p className="comment-body">{comment.text}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [username, setUsername] = useState(() => loadUsername());

  function handleSaveUsername(nextUsername) {
    setUsername(saveUsername(nextUsername));
  }

  return (
    <main className="shell">
      <Navbar username={username} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/work"
          element={
            <SectionPage
              eyebrow="WORK"
              title="Projects & Tasks"
              description="Track active sprints, student-owned issues, and team deliverables."
            />
          }
        />
        <Route
          path="/about"
          element={
            <SectionPage
              eyebrow="ABOUT"
              title="About DevFlow"
              description="A collaborative project management platform built by our student engineering team."
            />
          }
        />
        <Route
          path="/comment"
          element={<CommentsPage username={username} onSaveUsername={handleSaveUsername} />}
        />
        <Route path="/search" element={<SearchPage />} />
        <Route
          path="/profile"
          element={<ProfilePage username={username} onSaveUsername={handleSaveUsername} />}
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  );
}
