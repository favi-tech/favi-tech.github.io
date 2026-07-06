import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
};

function Button({ children, variant = 'primary', type = 'button', onClick }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} className={`button ${variant === 'secondary' ? 'button-secondary' : 'button-primary'}`}>
      {children}
    </button>
  );
}

export default Button;
