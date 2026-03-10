interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`glass-card glass-card-hover ${className}`}>{children}</div>
  );
}
