type FeatureCardProps = {
  title: string;
  description: string;
  active?: boolean;
  onClick?: () => void;
  variant?: 'highlight' | 'default';
};

function FeatureCard({ title, description, active = false, onClick, variant = 'default' }: FeatureCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`card feature-card ${variant === 'highlight' ? 'feature-highlight' : ''} ${active ? 'card-selected' : ''}`}
    >
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </button>
  );
}

export default FeatureCard;
