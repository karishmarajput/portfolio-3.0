import data from '../../data.json';

export default function MagicTerm({ children, muggle }) {
  const tip = muggle || (data.glossary && data.glossary[children]);
  if (!tip) return <>{children}</>;
  return (
    <span className="magic-term" tabIndex={0}>
      {children}
      <span className="magic-term__tip">{tip}</span>
    </span>
  );
}
