import React from 'react'
import Container from '../../common/components/Container'
import ReservationDetail from '../components/ReservationDetail'
import ReservationVoucherListTable from '../components/ReservationVoucherListTable'
import { useReservationDetail } from '../hooks/useReservationDetail'

const ReservationDetailPage = () => {
   const {
      currentReservation,
     
    } = useReservationDetail();
    const status = currentReservation?.status;

    

  return (
    <section>
      <Container>
      <ReservationDetail/>
       {status !== "BOOKING" && <ReservationVoucherListTable />}
      </Container>
    </section>
  )
}

export default ReservationDetailPage