import { useReveal } from '../hooks/useReveal';

export function Reveal({ children, className = '' }) {
  const { ref, isVisible } = useReveal();

  return (
    <div
      ref={ref}
      data-reveal={isVisible ? 'visible' : 'hidden'}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
}
