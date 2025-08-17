import type { SVGProps } from "react";

export function CreativeFlowLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3a9 9 0 0 1 9 9c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 9-9Z" />
      <path d="M12 8c-2.5 0-2.5 4 0 4" />
      <path d="M12 12c2.5 0 2.5 4 0 4" />
    </svg>
  );
}
