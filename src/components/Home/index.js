// Write your JS code here
import Header from '../Header'
import LogoutButton from '../LogoutButton'
import './index.css'

const Home = () => {
  return (
    <>
      <Header />
      <div className="Home-container">
        <h1 className="heading">Home Route</h1>
        <LogoutButton />
      </div>
    </>
  )
}

export default Home
