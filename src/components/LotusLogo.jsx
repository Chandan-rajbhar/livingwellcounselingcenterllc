import React from 'react';

export default function LotusLogo({ className = 'w-8 h-8', variant = 'solid' }) {
  if (variant === 'outline') {
    return (
      <svg
        viewBox="0 0 84 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Center tall petal */}
        <path
          d="M42 5C34 16 33 30 42 43C51 30 50 16 42 5Z"
          stroke="#0b5856"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner overlapping sage petals */}
        <path
          d="M42 43C29 36 25 24 27 12C35 16 40 27 42 43Z"
          stroke="#5d9e91"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M42 43C55 36 59 24 57 12C49 16 44 27 42 43Z"
          stroke="#5d9e91"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Outer left & right petals */}
        <path
          d="M42 43C24 44 12 36 8 24C19 24 31 30 42 43Z"
          stroke="#0b5856"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M42 43C60 44 72 36 76 24C65 24 53 30 42 43Z"
          stroke="#0b5856"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C26 14 25 24 32 34C39 24 38 14 32 6Z"
        fill="#a9cbb7"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C21 29 17 20 19 11C25 14 30 22 32 34Z"
        fill="#d5e8dc"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C43 29 47 20 45 11C39 14 34 22 32 34Z"
        fill="#d5e8dc"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M31 35C18 35 10 28 8 19C16 20 24 25 31 35Z"
        fill="#eaf4ee"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M33 35C46 35 54 28 56 19C48 20 40 25 33 35Z"
        fill="#eaf4ee"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22 37C26 39 38 39 42 37"
        stroke="#134e4a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
