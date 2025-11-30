// Write your code here
import {Component} from 'react'
import {v4} from 'uuid'
import {format} from 'date-fns'

import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {
    titleInput: '',
    dateInput: '',
    appointmentList: [],
    filteredItem: false,
  }

  onChangeValue = event => {
    this.setState({titleInput: event.target.value})
  }

  onChangeDateValue = event => {
    this.setState({dateInput: event.target.value})
  }

  submitForm = event => {
    event.preventDefault()
    const {titleInput, dateInput} = this.state

    const formattedDate = dateInput
      ? format(new Date(dateInput), 'dd MMMM yyyy, EEEE')
      : ''

    const newAppointment = {
      id: v4(),
      title: titleInput,
      date: formattedDate,
      isStarred: false,
    }
    this.setState(e => ({
      appointmentList: [...e.appointmentList, newAppointment],
      titleInput: '',
      dateInput: '',
    }))
  }

  isToggle = id => {
    this.setState(e => ({
      appointmentList: e.appointmentList.map(ee => {
        if (id === ee.id) {
          return {...ee, isStarred: !ee.isStarred}
        }
        return ee
      }),
    }))
  }

  filterList = () => {
    const {filteredItem} = this.state

    this.setState({filteredItem: !filteredItem})
  }

  getFilterList = () => {
    const {filteredItem, appointmentList} = this.state

    if (filteredItem) {
      return appointmentList.filter(e => e.isStarred === true)
    }
    return appointmentList
  }

  render() {
    const {dateInput, titleInput, filteredItem} = this.state
    const filteredList = this.getFilterList()

    const filterItem = filteredItem ? 'filter-fill' : 'filter-none'

    return (
      <div className="con">
        <div className="con1">
          <div className="con11">
            <div className="con111">
              <form className="form" onSubmit={this.submitForm}>
                <h1 className="heading">Add Appointment</h1>
                <label htmlFor="title" className="label">
                  TITLE
                </label>
                <input
                  id="title"
                  className="input"
                  type="text"
                  onChange={this.onChangeValue}
                  value={titleInput}
                  placeholder="Title"
                />
                <label htmlFor="datee" className="label">
                  DATE
                </label>
                <input
                  className="input"
                  type="date"
                  id="datee"
                  value={dateInput}
                  onChange={this.onChangeDateValue}
                />
                <button className="but" type="submit">
                  Add
                </button>
              </form>
              <img
                src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
                alt="appointments"
                className="image"
              />
            </div>
            <hr className="hr" />
            <div className="con2">
              <h1 className="head">Appointments</h1>
              <button
                type="button"
                onClick={this.filterList}
                className={`${filterItem} filter`}
              >
                Starred
              </button>
            </div>
            <ul className="ulCon">
              {filteredList.map(e => (
                <AppointmentItem
                  appointmentDetails={e}
                  isToggle={this.isToggle}
                  key={e.id}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default Appointments
