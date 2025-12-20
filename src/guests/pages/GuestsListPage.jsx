import React from "react";
import Container from "../../common/components/Container";
import GuestsList from "../components/GuestsList";
import GuestListTable from "../components/GuestListTable";

const GuestsListPage = () => {
  return (
    <section>
      <Container>
        <GuestsList />
        <GuestListTable/>
      </Container>
    </section>
  );
};

export default GuestsListPage;
