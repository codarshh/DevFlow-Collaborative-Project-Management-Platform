import { useEffect, useState } from 'react';
import profileAvatar from '../assets/profile-avatar.png';
import { loadComments, saveComments } from '../utils/commentsStorage.js';

function formatTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function CommentsPage({ username = '', onSaveUsername }) {
  const [comments, setComments] = useState(() => loadComments());
  const [authorInput, setAuthorInput] = useState('');
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    saveComments(comments);
  }, [comments]);

  function handleAddComment(e) {
    e.preventDefault();
    const trimmed = newComment.trim();
    if (!trimmed) return;

    const enteredAuthor = authorInput.trim();
    if (enteredAuthor && onSaveUsername) {
      onSaveUsername(enteredAuthor);
    }

    const item = {
      id: `comment-${Date.now()}`,
      author: enteredAuthor || username || 'You',
      text: trimmed,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    setComments((prev) => [item, ...prev]);
    setAuthorInput('');
    setNewComment('');
  }

  function startEdit(comment) {
    setConfirmDeleteId(null);
    setEditingId(comment.id);
    setEditText(comment.text);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditText('');
  }

  function saveEdit(id) {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setComments((prev) =>
      prev.map((comment) =>
        comment.id === id
          ? { ...comment, text: trimmed, updatedAt: new Date().toISOString() }
          : comment
      )
    );
    setEditingId(null);
    setEditText('');
  }

  function deleteCommentPermanently(id) {
    setComments((prev) => prev.filter((comment) => comment.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText('');
    }
    setConfirmDeleteId(null);
  }

  return (
    <section className="comments-page">
      <div className="comments-intro">
        <p className="eyebrow">COMMENT</p>
        <h1>Your Comments</h1>
        <p className="intro">
          View your workspace comments, update them inline, or permanently remove them.
        </p>
      </div>

      <form className="comment-composer" onSubmit={handleAddComment}>
        <div className="comment-username-row">
          <label htmlFor="comment-username-input" className="comment-username-label">
            Username
          </label>
          <input
            id="comment-username-input"
            type="text"
            value={authorInput}
            onChange={(e) => setAuthorInput(e.target.value)}
            placeholder="Enter username..."
            maxLength={40}
          />
        </div>

        <label htmlFor="new-comment-input" className="sr-only">
          Add a comment
        </label>
        <textarea
          id="new-comment-input"
          rows={3}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a new comment..."
        />
        <div className="comment-composer-footer">
          <span className="comment-count">
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </span>
          <button type="submit" className="btn-save" disabled={!newComment.trim()}>
            Post Comment
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <div className="comments-empty">
          <p>No comments yet. Write a comment above to post one.</p>
        </div>
      ) : (
        <div className="comments-list">
          {comments.map((comment) => {
            const isEditing = editingId === comment.id;
            const isConfirmingDelete = confirmDeleteId === comment.id;

            return (
              <article key={comment.id} className="comment-card">
                <div className="comment-avatar" aria-hidden="true">
                  <img src={profileAvatar} alt="" className="comment-avatar-img" />
                </div>

                <div className="comment-content">
                  <div className="comment-header">
                    <div className="comment-meta">
                      <span className="comment-author">{comment.author}</span>
                      <span className="comment-time">{formatTimestamp(comment.createdAt)}</span>
                      {comment.updatedAt && <span className="comment-edited">Edited</span>}
                    </div>

                    {!isEditing && (
                      <div className="comment-actions">
                        {isConfirmingDelete ? (
                          <>
                            <span className="delete-confirm-label">Delete permanently?</span>
                            <button
                              type="button"
                              className="btn-delete-confirm"
                              onClick={() => deleteCommentPermanently(comment.id)}
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              className="btn-cancel"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn-edit"
                              onClick={() => startEdit(comment)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-delete"
                              onClick={() => setConfirmDeleteId(comment.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="comment-edit-box">
                      <textarea
                        rows={3}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        aria-label="Edit comment"
                        autoFocus
                      />
                      <div className="comment-edit-actions">
                        <button
                          type="button"
                          className="btn-save"
                          disabled={!editText.trim()}
                          onClick={() => saveEdit(comment.id)}
                        >
                          Save
                        </button>
                        <button type="button" className="btn-cancel" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="comment-body">{comment.text}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
