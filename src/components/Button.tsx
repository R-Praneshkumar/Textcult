import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import clsx from 'clsx';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  textClassName?: string;
}

const Button = ({
  onPress,
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  textClassName,
}: ButtonProps) => {
  const baseStyles = 'flex items-center justify-center rounded-lg';

  const variantStyles = {
    primary: 'bg-primary shadow-md',
    secondary: 'bg-gray-200 dark:bg-gray-700',
    outline: 'border border-primary bg-transparent',
    ghost: 'bg-transparent shadow-none',
  };

  const sizeStyles = {
    sm: 'h-10 px-3',
    md: 'h-14 px-5',
    lg: 'h-16 px-8',
  };

  const textBaseStyles = 'font-bold font-display';

  const textVariantStyles = {
    primary: 'text-white',
    secondary: 'text-gray-900 dark:text-white',
    outline: 'text-primary',
    ghost: 'text-primary',
  };

  const textSizeStyles = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      className={clsx(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        (disabled || loading) && 'opacity-50',
        className
      )}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : '#137fec'} />
      ) : (
        <Text
          className={clsx(
            textBaseStyles,
            textVariantStyles[variant],
            textSizeStyles[size],
            textClassName
          )}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
