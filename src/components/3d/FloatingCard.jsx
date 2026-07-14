// FloatingCard — motion disabled (was causing distracting perpetual animation)
export default function FloatingCard({ children, className = "" }) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
