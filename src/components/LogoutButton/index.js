// Write your JS code here
import './index.css'
import {withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

const LogoutButton = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <>
      <button className="bg-primary Button" onClick={onClickLogout}>
        LogoutButton
      </button>
    </>
  )
}

export default withRouter(LogoutButton)
