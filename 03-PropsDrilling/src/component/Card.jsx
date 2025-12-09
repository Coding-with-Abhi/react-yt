import React from 'react'

const Card = (props) => {
    
    
  return (
    <div className="card">
           <img src={props.img} alt="profile" />
           <h1>{props.user}</h1>
           <h3>Age: {props.age}</h3>
           <p>{props.about}</p>
           <button>View Profile</button>
         </div>
  )
}

export default Card
