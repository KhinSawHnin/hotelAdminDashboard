import React from "react";
import NewCreateCustomer from "../components/NewCreateCustomer";
import Container from "../../common/components/Container";
import GuestsList from "../components/GuestsList";

const NewCreateCustomerPage = () => {
  return (
    <section>
      <Container>
        <GuestsList/>
        <NewCreateCustomer />
      </Container>
    </section>
  );
};

export default NewCreateCustomerPage;
