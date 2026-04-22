import React, { Component } from 'react'

export class PaySvg extends Component {
  render() {
    return (
        <svg
        xmlns="http://www.w3.org/2000/svg"
        width={17}
        height={17}
        fill="none"
      >
        <path fill="#000" d="M5.667 10.389H2.833v1.889h2.834v-1.89Z" />
        <path
          fill="#000"
          fillRule="evenodd"
          d="M17 3.778a1.889 1.889 0 0 0-1.889-1.89H1.89A1.889 1.889 0 0 0 0 3.779v9.444c0 1.043.846 1.89 1.889 1.89H15.11A1.889 1.889 0 0 0 17 13.221V3.778ZM1.889 13.222V8.5H15.11v4.722H1.89Zm0-7.555H15.11v-1.89H1.89v1.89Z"
          clipRule="evenodd"
        />
      </svg>
    )
  }
}

export default PaySvg
