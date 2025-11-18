import React from 'react'
import Container from '../../common/components/Container'
import ReservationRecordList from '../components/ReservationRecordList'
import ReservationRecordTable from '../components/ReservationRecordTable'

const ReservationRecordsPage = () => {
  return (
    <section>
      <Container>
        <ReservationRecordList/>
          <ReservationRecordTable/>

      </Container>
       
    </section>
  )
}

export default ReservationRecordsPage