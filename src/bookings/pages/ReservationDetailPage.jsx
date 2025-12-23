import React from 'react'
import Container from '../../common/components/Container'
import ReservationDetail from '../components/ReservationDetail'
import ReservationVoucherListTable from '../components/ReservationVoucherListTable'

const ReservationDetailPage = () => {
  return (
    <section>
      <Container>
      <ReservationDetail/>
      <ReservationVoucherListTable/>
      </Container>
    </section>
  )
}

export default ReservationDetailPage