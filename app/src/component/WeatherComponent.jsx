import React from 'react';
import { Card, Row, Col, Image } from 'react-bootstrap';

function WeatherComponent({ weather, city }) {
    const weatherType = weather?.weather[0]?.main;
    const description = weather?.weather[0]?.description;

    // Map API weather type to your own animated SVGs
    const weatherIcons = {
        Clouds: "/Icons/animated/cloudy-day-1.svg",
        Clear: "/Icons/animated/day.svg",
        Haze: "/Icons/animated/cloudy.svg",
        Rain: "/Icons/animated/rainy-6.svg",
        Snow: "/Icons/animated/snowy-6.svg",
        Thunderstorm: "/Icons/animated/thunder.svg",
        Mist: "/Icons/animated/cloudy.svg",
        Drizzle: "/Icons/animated/rainy-2.svg"
    };

    const animatedIconSrc = weatherIcons[weatherType] || "/Icons/animated/weather.svg";
   return(<Card className="text-center p-4 mt-4 shadow">
            <h2>{city}</h2>

            {/* Animated Icon (your SVG) */}
            <Image
                src={animatedIconSrc}
                alt="animated weather"
                className="mx-auto d-block"
                style={{
                    width: "120px",
                    height: "120px",
                    animation: "float 3s ease-in-out infinite"
                }}
            />

            {/* Description */}
            <h4 className="mt-3 text-capitalize">{description}</h4>



            <Row className="mt-4">

                <Col>
                    <Card>
                        <h5><img src="/Icons/animated/thermometer.svg" alt="" /> Temp: {(weather.main.temp - 273.15).toFixed(1)}°C</h5>
                    </Card>

                </Col>


                <Col>
                    <Card>
                        <h5><img src="/Icons/animated/humidity.svg" alt="" /> Humidity: {weather.main.humidity}%</h5>
                    </Card>

                </Col>
                <Col>
                    <Card>
                        <h5> <img src="/Icons/animated/wind.svg" alt="" />Wind: {weather.wind.speed} m/s</h5>
                    </Card>

                </Col>
            </Row>
        </Card>
    );
        
}

export default WeatherComponent;
