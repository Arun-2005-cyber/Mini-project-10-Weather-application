import React from 'react'
import { Container, Button, Row, Col, Form, Card, Image } from 'react-bootstrap'


function CityComponent(props) {
    const{updateCity,fetchWeather}=props;
    return (
        <>
            <Row>
                <Col md={4}></Col>
                <Col md={4}>
                    <Container>
                        <Card className='mt-3'>
                            <Image className="mx-auto d-block" src="/Icons/animated/weather.svg" roundedCircle style={{ width: "100px", height: "100px" }} />

                            <h3 className='text-center'>Find Weather for your City</h3>
                            <Form className='m-3' onSubmit={fetchWeather}>
                                <Form.Control
                                type='text'
                                placeholder='Enter your City'
                                onChange={(e)=>updateCity(e.target.value)}
                                ></Form.Control>
                                <Button variant='primary' className='mt-3 w-100'type='submit'>Search</Button>
                            </Form>
                        </Card>
                    </Container>
                </Col>
                <Col md={4}></Col>
            </Row>
        </>
    )
}

export default CityComponent