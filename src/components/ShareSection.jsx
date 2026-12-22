import { useState } from 'react';
import { Link as LinkIcon, Download, CheckCircle, Copy } from 'lucide-react';
import { useToast } from './Toast';
import { generateShareImage } from './CanvasShareImage';

const btnBase = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.5rem',
  border: '1.5px solid var(--line)',
  background: 'transparent',
  borderRadius: '0.5rem',
  padding: '0.6rem 1.25rem',
  fontFamily: 'var(--f-display)',
  fontSize: '0.9375rem',
  color: 'var(--text)',
  cursor: 'pointer',
  transition: 'all 0.2s',
};

function ShareButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={btnBase}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--teal)';
        e.currentTarget.style.color = 'var(--teal)';
        e.currentTarget.style.background = 'var(--tint-teal)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--line)';
        e.currentTarget.style.color = 'var(--text)';
        e.currentTarget.style.background = 'transparent';
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = 'var(--teal)';
        e.currentTarget.style.outline = '2px solid var(--teal)';
        e.currentTarget.style.outlineOffset = '2px';
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = 'var(--line)';
        e.currentTarget.style.outline = 'none';
      }}
    >
      {children}
    </button>
  );
}

export default function ShareSection({
  quizName,
  quizSlug,
  archetypeName,
  archetypeSlug,
  archetypeEmoji,
  archetypeSubtitle,
  shareCaption,
}) {
  const { showToast } = useToast();
  const [linkCopied, setLinkCopied] = useState(false);
  const shareURL = `${window.location.origin}${window.location.pathname}?result=${archetypeSlug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareURL);
    setLinkCopied(true);
    showToast('Link copied!');
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleShareImage = () => {
    generateShareImage({
      quizName,
      archetypeName,
      archetypeEmoji,
      archetypeSubtitle,
      quizSlug,
      archetypeSlug,
    });
    showToast('Image saved!');
  };

  const handleFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareURL)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareURL)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(shareCaption);
    showToast('Caption copied!');
  };

  return (
    <div style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
      <h3
        style={{
          fontFamily: 'var(--f-display)',
          fontSize: '1.25rem',
          color: 'var(--heading)',
          marginBottom: '0.5rem',
        }}
      >
        Share your result
      </h3>
      <p
        style={{
          fontFamily: 'var(--f-body)',
          fontSize: '0.9375rem',
          color: 'var(--text-soft)',
          marginBottom: '1.5rem',
        }}
      >
        Let others know what type you are.
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2rem',
        }}
      >
        <ShareButton onClick={handleCopyLink}>
          {linkCopied ? <CheckCircle size={16} /> : <LinkIcon size={16} />}
          {linkCopied ? 'Copied' : 'Copy link'}
        </ShareButton>
        <ShareButton onClick={handleShareImage}>
          <Download size={16} /> Save image
        </ShareButton>
        <ShareButton onClick={handleFacebook}>Facebook</ShareButton>
        <ShareButton onClick={handleLinkedIn}>LinkedIn</ShareButton>
      </div>

      {/* Pre-written caption */}
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <p
          style={{
            fontFamily: 'var(--f-display)',
            fontSize: '0.9375rem',
            color: 'var(--text-soft)',
            marginBottom: '0.5rem',
          }}
        >
          PRE-WRITTEN CAPTION
        </p>
        <div
          style={{
            border: '1px solid var(--line)',
            borderRadius: '0.5rem',
            padding: '1rem',
            fontFamily: 'var(--f-body)',
            fontSize: '0.9375rem',
            color: 'var(--text)',
            lineHeight: 1.6,
            textAlign: 'left',
            marginBottom: '0.75rem',
            background: 'var(--surface-2)',
          }}
        >
          {shareCaption}
        </div>
        <ShareButton onClick={handleCopyCaption}>
          <Copy size={14} /> COPY CAPTION
        </ShareButton>
      </div>
    </div>
  );
}
