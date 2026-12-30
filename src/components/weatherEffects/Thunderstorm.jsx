import React from "react";
import Raining from "./Raining";
export default function Thunderstorm({ isDay = 0 }) {
  return (
    <>
      <Raining intensity="heavy" isDay={isDay} />
      <div className="wx-lightning-flash" aria-hidden="true" />
    </>
  );
}
