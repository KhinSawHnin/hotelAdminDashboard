import React from 'react'
import ReservationList from '../components/ReservationList'
import NewCreateReservation from '../components/NewCreateReservation'
import Container from '../../common/components/Container'

const NewCreateReservationPage = () => {
  return (
    <section>
      <Container>
        <ReservationList/>
        <NewCreateReservation/>
      </Container>
    </section>
  )
}

export default NewCreateReservationPage