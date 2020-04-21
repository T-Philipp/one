module.exports = {
  siteMetadata: {
    title: `One`,
    description: `Zufallspicker theokratischer Begiffe`,
    author: `philipp@tavra.de`
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`
      }
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `One`,
        short_name: `One`,
        start_url: `/`,
        background_color: `#5b3c88`,
        theme_color: `#5b3c88`,
        display: `minimal-ui`,
        icon: `src/images/one.png`
      }
    },
    {
      resolve: `gatsby-plugin-material-ui`,
      options: {
        stylesProvider: {
          injectFirst: true
        }
      }
    },
    `gatsby-plugin-styled-components`
    // this (optional) plugin enables Progressive Web App + Offline functionality
    // To learn more, visit: https://gatsby.dev/offline
    // `gatsby-plugin-offline`,
  ]
}
