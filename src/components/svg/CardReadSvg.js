import React, { Component } from 'react'

export class CardReadSvg extends Component {
  render() {
    return (
        <svg
        xmlns="http://www.w3.org/2000/svg"
        width={17}
        height={17}
        fill="none"
      >
        <g fill="currentColor" clipPath="url(#a)">
          <path d="M8.409.091A8.408 8.408 0 1 0 16.817 8.5 8.434 8.434 0 0 0 8.409.09Zm0 14.715A6.307 6.307 0 1 1 14.715 8.5a6.325 6.325 0 0 1-6.306 6.306Z" />
          <path d="M12.086 7.45H9.46V4.823a1.051 1.051 0 0 0-2.103 0V8.5a1.051 1.051 0 0 0 1.052 1.051h3.678a1.05 1.05 0 1 0 0-2.102Z" />
        </g>
        <defs>
          <clipPath id="a">
            <path fill="#fff" d="M0 .091h16.817v16.817H0z" />
          </clipPath>
        </defs>
      </svg>
    )
  }
}

export default CardReadSvg
