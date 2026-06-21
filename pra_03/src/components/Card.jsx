import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
        <img src={props.img}></img>
        <h1>{props.name}, {props.age}</h1>
        <p>My goal is to become no 1 Software solution provider in India.</p>
        <br>
    </br><button>View Profile</button>
    </div>
  )
}

export default Card