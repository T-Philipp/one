import React from 'react'
import svgLogo from '../images/one.svg'
import { styled } from '@mui/material/styles'

const Logo = () => {
  return (
    <Wrapper>
      <img src={svgLogo} alt="One" />
    </Wrapper>
  )
}

const Wrapper = styled.div`
  max-width: 50px;
  width: 50px;
  height: 50px;
  display: inline-block;
  margin-right: 30px;
  border: 1px solid #fff;
  border-radius: 50%;
`

export default Logo
