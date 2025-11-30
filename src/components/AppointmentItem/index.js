// Write your code here
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, isToggle} = props
  const {date, title, id, isStarred} = appointmentDetails

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const clickValue = () => {
    isToggle(id)
  }

  return (
    <li className="liCon">
      <div className="kon">
        <p className="para">{title}</p>
        <button
          type="button"
          onClick={clickValue}
          className="but11"
          data-testid="star"
        >
          <img src={starImgUrl} className="star" alt="star" />
        </button>
      </div>
      <p className="pa">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
