import Container from '../../common/components/Container'
import ReservationList from '../components/ReservationList'
import ReservationListTable from '../components/ReservationListTable'

const ReservationListPage = () => {
  return (
   <section>
      <Container>
          <ReservationList/>
          <ReservationListTable/>
      </Container>
       
    </section>
  )
}

export default ReservationListPage