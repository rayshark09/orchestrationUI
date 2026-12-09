import { LoaderCircle } from 'lucide-react';
import styles from './Spinner.module.scss';

export interface SpinnerProps {
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

const SIZE_MAP: Record<NonNullable<SpinnerProps['size']>, number> = {
  sm: 16,
  md: 24,
};

export function Spinner({
  size = 'md',
  label = 'Chargement',
  className,
}: SpinnerProps) {
  const rootClassName = className
    ? `${styles.spinner} ${className}`
    : styles.spinner;

  return (
    <span role="status" className={rootClassName}>
      <LoaderCircle
        size={SIZE_MAP[size]}
        className={`${styles.icon} ${styles[size]}`}
        aria-hidden="true"
      />
      <span className={styles.srOnly}>{label}</span>
    </span>
  );
}