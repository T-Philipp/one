import React from 'react'
import { styled } from '@mui/material/styles'
import Header from './header'
import './layout.css'

const Layout = ({ children }) => {
  return (
    <>
      <Header siteTitle={`One`} />
      <Wrapper>
        <main>{children}</main>
      </Wrapper>
    </>
  )
}

const Wrapper = styled.div`
  margin: 0 auto;
  max-width: 960px;
  padding: 0 1.0875rem 1.45rem;
`

export default Layout
