import Link, { LinkProps } from 'next/link';
import { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonLinkProps extends LinkProps {
  variant?: 'outline' | 'solid';
  className?: string;
  children: ReactNode;
}

export default function ButtonLink({ variant = 'outline', className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={`${styles.button} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
