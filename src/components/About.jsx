import React from 'react'

class About extends React.Component{

  constructor(props){
    super(props);

    this.state= {
      count : 0, 
      count2 : 2,
    }
  }
  render(){

    const {name, location} = this.props
    const {count, count2} = this.state
    return(
      <div>
      <h1>Count 1 : {count}</h1>
      <h1>Count 2 : {count2}</h1>
      <button onClick={()=>{
        this.setState({
          count : count+1,
          count2 : count2*2
        })
      }}>Count Inc</button>
      {/* <h1>Count 2 : {count2}</h1> */}
      <h1>{name}</h1>
      <h2>{location}</h2>
    </div>
    )
  }
}

// const About = () => {
//   return (
//     <div>
//       About us page
//     </div>
//   )
// }

export default About
