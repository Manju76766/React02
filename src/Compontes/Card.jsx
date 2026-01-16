import React from "react";


const Card = (props) => {
  return (
    <div className="job-card">
      <div className="top-row">
        <div className="logo airbnb">
          <span>{props.names}</span>
        </div>
        <button className="save-btn">Save 📌</button>
      </div>

      <p className="company">
        {props.company} <span className="time">{props.time}</span>
      </p>
      <h2 className="title">{props.title}</h2>

      <div className="tags">
        <span className="tag">{props.tag1}</span>
        <span className="tag">{props.tag2}</span>
      </div>

      <div className="line"></div>

      <div className="bottom-row">
        <div>
          <p className="price">{props.amount}</p>
          <p className="location">{props.location}</p>
        </div>

        <button className="apply-btn">Apply now</button>
      </div>
    </div>
  );
};

export default Card;
