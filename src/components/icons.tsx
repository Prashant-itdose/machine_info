import type { SVGProps } from "react";

export const Cnc = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M12 20h7" />
    <path d="M10 20v-8" />
    <path d="m20 12-8-8-8 8" />
    <path d="M4 12v8" />
    <path d="M12 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
    <path d="M8 4a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z" />
    <path d="M4 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z" />
    <path d="M12 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1Z" />
  </svg>
);
