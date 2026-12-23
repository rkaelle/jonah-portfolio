import { useEffect } from 'react';
import { useCharacterAnimation } from '../hooks/useCharacterAnimation';
import './CharacterIntro.css';

const CharacterIntro = ({ onComplete, startDelay = 0, skipped }) => {
  const { title, isTyping, isComplete } = useCharacterAnimation(startDelay, skipped);

  useEffect(() => {
    if (!isComplete || skipped || !onComplete) return;
    const timer = setTimeout(onComplete, 1000);
    return () => clearTimeout(timer);
  }, [isComplete, skipped, onComplete]);

  // Show "Creative" when animation is complete, otherwise show current title
  const displayTitle = isComplete ? 'Creative' : title;

  return (
    <div className="character-intro">
      <div className="screenplay-content">
        <p className="character-description">
          <span className="character-name">JONAH EINISMAN</span> (20), a curly-haired{' '}
          <span className="character-title">
            {displayTitle}
            {!isComplete && <span className={`cursor ${isTyping ? 'typing' : ''}`}></span>}
          </span>
          {isComplete && ', shows you his portfolio.'}
        </p>
      </div>
    </div>
  );
};

export default CharacterIntro;
