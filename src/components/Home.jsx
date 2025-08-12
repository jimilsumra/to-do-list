import React from 'react'
import {Container, Row, Col} from 'react-bootstrap'

const Home = () => {
  return (
    <>
        <Container className='mt-5 p-2'>
            <Row>
                <Col className='col-md-12'>
                    <h1>This is home page</h1>        
                </Col>
            </Row>
        </Container>
        
    </>
  )
}

export default Home