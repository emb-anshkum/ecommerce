import { InputHTMLAttributes } from 'react';
import styles from './FormField.module.css';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
}

export default function FormField({ label, name, error, className = '', ...rest }: FormFieldProps) {
  const errorId = error ? `${name}-error` : undefined;

  return (
    <label className={`${styles.field} ${className}`}>
      <span className={styles.label}>{label}</span>
      <input
        name={name}
        className={`${styles.input} ${error ? styles.invalid : ''}`}
        aria-invalid={!!error}
        aria-describedby={errorId}
        {...rest}
      />
      {error && <span className={styles.error} id={errorId}>{error}</span>}
    </label>
  );
}
