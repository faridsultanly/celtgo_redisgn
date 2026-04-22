import * as React from "react"
const ArrowsSvg = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={56}
    height={49}
    fill="none"
    {...props}
  >
    <path
      stroke="#193695"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M49.334 16.668h-20M44 9.931l5.97 6.034c.329.332.493.498.493.703 0 .206-.164.372-.492.704L44 23.405"
    />
    <path
      stroke="#95A3CE"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M6.666 32.331h20M12 25.595l-5.97 6.033c-.33.332-.494.498-.494.703 0 .206.165.372.493.704L12 39.068"
    />
    <path
      stroke="#95A3CE"
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m13 12.432 26 20.405"
    />
  </svg>
)
export default ArrowsSvg