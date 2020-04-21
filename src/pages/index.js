import React, { useState } from 'react'
import styled from 'styled-components'
import Layout from '../components/layout'
import SEO from '../components/seo'
import useWords from '../hooks/useWords'
import useRandom from '../hooks/useRandom'
import Button from '@material-ui/core/Button'
import LibraryBooksIcon from '@material-ui/icons/LibraryBooks'

export default () => {
  const [random, setRandom] = useState()
  const words = useWords(random)
  const randomInt = useRandom()
  const generate = () => {
    setRandom(randomInt)
  }
  const wordOutput = words.length === 0 ? '...' : words[0].word

  console.log('WORDS', words)

  return (
    <Layout>
      <SEO title="Wort generieren" />
      <h1>Wort generieren</h1>
      <Card>{wordOutput}</Card>
      <ButtonWrapper>
        <Button
          variant="contained"
          color="primary"
          className="btn"
          endIcon={<LibraryBooksIcon />}
          onClick={generate}
        >
          LOS
        </Button>
      </ButtonWrapper>
    </Layout>
  )
}

const Card = styled.div`
  border: 1px solid #ccc;
  background-color: #f6f4fa;
  border-radius: 4px;
  margin-top: 2rem;
  padding: 1rem 1.1rem;
  font-size: 2rem;
`

const ButtonWrapper = styled.div`
  .btn {
    width: 100%;
    font-size: 1.5rem;
  }
`
