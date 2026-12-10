import { useEffect, useState } from 'react';
import profileAvatar from '../assets/profile-avatar.png';

export default function ProfilePage({ username, onSaveUsername }) {
  const [inputValue, setInputValue] = useState(username);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setInputValue(username);
  }, [username]);

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) return;
    onSaveUsername(cleaned);
    setSavedNotice(true);
  }

  function handleClear() {
    setInputValue('');
    onSaveUsername('');
    setSavedNotice(false);
  }

  return (
    <section className="profile-page">
      <div className="comments-intro">
        <p className="eyebrow">PROFILE</p>
        <h1>{username || 'Your Profile'}</h1>
        <p className="intro">
          Manage your username and profile picture for your DevFlow workspace.
        </p>
      </div>

      <div className="profile-card">
        <div className="profile-picture-section">
          <div className="profile-picture-frame">
            <img src={profileAvatar} alt="Profile picture" className="profile-picture-img" />
          </div>
          <div className="profile-picture-info">
            <h2>{username || 'Guest User'}</h2>
            <p>{username ? 'Active workspace username' : 'No username set yet'}</p>
          </div>
        </div>

        <form className="profile-username-form" onSubmit={handleSubmit}>
          <label htmlFor="profile-username-input" className="profile-field-label">
            Enter username
          </label>
          <div className="profile-username-row">
            <input
              id="profile-username-input"
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setSavedNotice(false);
              }}
              placeholder="Enter your username..."
              maxLength={40}
            />
            <button type="submit" className="btn-save" disabled={!inputValue.trim()}>
              Save Username
            </button>
            {username && (
              <button type="button" className="btn-cancel" onClick={handleClear}>
                Clear
              </button>
            )}
          </div>
          {savedNotice && <p className="profile-saved-notice">Username saved.</p>}
        </form>
      </div>
    </section>
  );
}
