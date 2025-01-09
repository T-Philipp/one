import React from 'react'
import PropTypes from 'prop-types'
import { Helmet } from 'react-helmet'

function SEO({ _, lang, meta, title }) {
  return (
    <Helmet
      htmlAttributes={{
        lang
      }}
      title={title}
      titleTemplate={`%s | One`}
      meta={[
        {
          name: `description`,
          content: 'Zufallspicker theokratischer Begiffe'
        },
        {
          property: `og:title`,
          content: 'One'
        },
        {
          property: `og:description`,
          content: 'Zufallspicker theokratischer Begiffe'
        },
        {
          property: `og:type`,
          content: `website`
        }
      ].concat(meta)}
    />
  )
}

SEO.defaultProps = {
  lang: `de`,
  meta: [],
  description: ``
}

SEO.propTypes = {
  description: PropTypes.string,
  lang: PropTypes.string,
  meta: PropTypes.arrayOf(PropTypes.object),
  title: PropTypes.string.isRequired
}

export default SEO
