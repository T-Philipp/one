import React from 'react'
import { Link } from 'gatsby'

import Layout from '../components/layout'
import SEO from '../components/seo'

export default () => (
  <Layout>
    <SEO title="Konfiguration" />
    <h1>Konfiguration</h1>
    <p>Hier können Wörter hinzugefügt, bearbeitet und gelöscht werden!</p>
    <Link to="/">Beenden</Link>
  </Layout>
)
