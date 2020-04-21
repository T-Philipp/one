import React, { useState } from 'react'
import { Link } from 'gatsby'
import styled from 'styled-components'
import Layout from '../components/layout'
import SEO from '../components/seo'
import useGetWords from '../hooks/useGetWords'
import useCrudWords from '../hooks/useCrudWords'
import Button from '@material-ui/core/Button'
import AddCircleIcon from '@material-ui/icons/AddCircle'
import TextField from '@material-ui/core/TextField'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'
import Paper from '@material-ui/core/Paper'

export default () => {
  const [searchStr, setSearchStr] = useState(),
    words = useGetWords(0, 'search', searchStr)

  console.log('HITS', words)
  return (
    <Layout>
      <SEO title="Konfiguration" />
      <Wrapper>
        <h1>Konfiguration</h1>
        <form noValidate autoComplete="off">
          <TextField
            className="suche"
            label="Suche"
            variant="outlined"
            onChange={(e) => setSearchStr(e.target.value)}
          />
        </form>
        {words.length > 0 && (
          <TableContainer component={Paper}>
            <Table className="table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell align="right">Aktionen</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {words.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.word}</TableCell>
                    <TableCell align="right">Bla</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        <Button
          variant="contained"
          color="primary"
          className="btn"
          endIcon={<AddCircleIcon />}
        >
          Anlegen
        </Button>

        <Link className="close" to="/">
          Zurück
        </Link>
      </Wrapper>
    </Layout>
  )
}

const Wrapper = styled.div`
  .suche {
    width: 100%;
  }

  .btn {
    width: 100%;
    font-size: 1rem;
    margin-top: 2rem;
  }

  .close {
    position: fixed;
    bottom: 1rem;
    right: 1rem;
  }

  .table {
    background-color: #f6f4fa;
    margin-bottom: 0;

    th {
      background-color: #5b3c88;
      color: #f6f4fa;
    }

    th,
    td {
      padding: 0.5rem 1.5rem;
    }
  }
`
