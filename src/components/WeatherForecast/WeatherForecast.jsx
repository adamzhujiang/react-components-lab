import React from 'react';
import './WeatherForecast.css';

function WeatherForecast({ day, img, imgAlt, conditions, time }) {
  return (
    <div className="weather">
      <WeatherData day={day} conditions={conditions} time={time} />
      <WeatherIcon src={img} alt={imgAlt} />
    </div>
  );
}


export default WeatherForecast;