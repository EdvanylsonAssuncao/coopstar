import React from 'react';

export const Motorcycle: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Motorcycle wheel left */}
    <circle cx="5" cy="18" r="3" />
    {/* Motorcycle wheel right */}
    <circle cx="19" cy="18" r="3" />
    {/* Motorcycle chassis and frame */}
    <path d="M12 18V9h4l2 3H12" />
    <path d="M19 15h-3.5L12 9" />
    <path d="M12 9H8.5l-3 4H10" />
    <path d="M8 9.5V6a2 2 0 0 1 2-2h1" />
  </svg>
);
