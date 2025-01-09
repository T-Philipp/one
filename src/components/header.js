import { Link } from 'gatsby'
import PropTypes from 'prop-types'
import { styled } from '@mui/material/styles'
import React from 'react'
import Logo from '../components/Logo'
import SettingsIcon from '@mui/icons-material/Settings'

const Title = styled.div`
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  max-width: 960px;
  min-height: 4.5rem;
  padding: 0 1.0875rem;

  & > h1 {
    flex-grow: 4;
    margin: 0;

    &a {
      display: flex;
      align-items: center;
      color: white;
      text-decoration: none;
    }
  }

  & > div.config {
    &a {
      color: white;
      display: flex;
      text-decoration: none;

      & > svg {
        font-size: 2.5em;
      }
    }
  }
`

const Wrapper = styled.header`
  background-color: #5b3c88;
  margin-bottom: 1.45rem;
`

const Header = ({ siteTitle }) => (
  <Wrapper>
    <Title>
      <h1>
        <Link to="/">
          <Logo />
          {siteTitle}
        </Link>
      </h1>
      <div className="config">
        <Link to="/config/">
          <SettingsIcon />
        </Link>
      </div>
    </Title>
  </Wrapper>
)

Header.propTypes = {
  siteTitle: PropTypes.string
}

Header.defaultProps = {
  siteTitle: ``
}

export default Header
