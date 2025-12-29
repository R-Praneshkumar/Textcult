import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import clsx from 'clsx';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

const Input = ({ label, error, containerClassName, className, ...props }: InputProps) => {
  return (
    <View className={clsx('w-full', containerClassName)}>
      {label && (
        <Text className="text-text-light-secondary dark:text-text-dark-secondary text-sm font-semibold mb-2 px-1">
          {label}
        </Text>
      )}
      <TextInput
        className={clsx(
          'w-full h-14 px-4 rounded-lg bg-background-light dark:bg-card-dark border border-slate-200 dark:border-slate-700 text-text-light-primary dark:text-text-dark-primary text-base font-normal shadow-sm focus:border-primary',
          error && 'border-red-500',
          className
        )}
        placeholderTextColor="#94a3b8"
        {...props}
      />
      {error && <Text className="text-red-500 text-xs mt-1 px-1">{error}</Text>}
    </View>
  );
};

export default Input;
