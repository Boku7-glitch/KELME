import React from 'react';

const Svg = ({ size, box, children }: { size: number; box: string; children: React.ReactNode }) => (
  <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox={box} fill="none">
    {children}
  </svg>
);

export const ArrowIcon = ({ dir, size = 16 }: { dir: 'prev' | 'next'; size?: number }) => (
  <Svg size={size} box="0 0 16 18">
    <path d={dir === 'prev' ? 'M11 1 3 9l8 8' : 'm5 17 8-8-8-8'} stroke="currentColor" strokeLinecap="square" />
  </Svg>
);
export const MenuIcon = () => (
  <Svg size={24} box="0 0 33 32">
    <path d="M0 1h33M0 15.57h33M0 31h33" stroke="currentColor" strokeWidth="2" />
  </Svg>
);
export const AccountIcon = () => (
  <Svg size={23} box="0 0 38 40">
    <path
      d="M24.089 20.747C27.6 18.909 30 15.238 30 11C30 4.925 25.075 0 19 0C12.925 0 8 4.925 8 11C8 15.238 10.4 18.909 13.911 20.747C5.89 23.09 0 30.809 0 40H38C38 30.809 32.11 23.09 24.089 20.747ZM10 11C10 6.037 14.037 2 19 2C23.963 2 28 6.037 28 11C28 15.963 23.963 20 19 20C14.037 20 10 15.963 10 11ZM19 22C27.735 22 34.953 29.013 35.896 38H2.104C3.047 29.013 10.265 22 19 22Z"
      fill="currentColor"
    />
  </Svg>
);
export const SearchIcon = () => (
  <Svg size={22} box="0 0 38 38">
    <path
      d="M14 28C17.506 28 20.703 26.702 23.159 24.573L36 37.414L37.414 36L24.573 23.159C26.702 20.703 28 17.506 28 14C28 6.268 21.732 0 14 0C6.268 0 0 6.268 0 14C0 21.732 6.268 28 14 28ZM14 2C20.617 2 26 7.383 26 14C26 20.617 20.617 26 14 26C7.383 26 2 20.617 2 14C2 7.383 7.383 2 14 2Z"
      fill="currentColor"
    />
  </Svg>
);
export const CartIcon = ({ size = 26 }: { size?: number }) => (
  <Svg size={size} box="0 0 48 48">
    <path
      d="M40 12H30V8C30 5.8 28.2 4 26 4H22C19.8 4 18 5.8 18 8V12H8V44H40V12ZM38 42H10V14H38V42ZM20 8C20 6.897 20.897 6 22 6H26C27.103 6 28 6.897 28 8V12H20V8Z"
      fill="currentColor"
    />
  </Svg>
);
