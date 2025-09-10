import React from 'react';
import './WeatherForecast.css';
import WeatherData from './WeatherData';
import WeatherIcon from './WeatherIcon';

function WeatherForecast({ day, img, imgAlt, conditions, time }) {
  return (
    <div className="weather">
      <WeatherData day={day} conditions={conditions} time={time} />
      <WeatherIcon src={img} alt={imgAlt} />
    </div>
  );
}


export default WeatherForecast;