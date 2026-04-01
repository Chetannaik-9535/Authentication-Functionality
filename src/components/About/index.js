// Write your JS code here
import Header from '../Header'
import LogoutButton from '../LogoutButton'

import './index.css'

const About = () => {
  return (
    <>
      <Header />
      <div className="About-container">
        <h1 className="heading">About Route</h1>
        <LogoutButton />
      </div>
    </>
  )
}

export default About
