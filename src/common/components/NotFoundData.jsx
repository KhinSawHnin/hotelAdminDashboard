import React from "react";
import Container from "./Container";
import { BiSolidError } from "react-icons/bi";

const NotFoundData = () => {
  return (
    <section>
      <Container>
        <div className="flex flex-col items-center justify-center min-h-[200px]">
          <BiSolidError className="size-10 mb-3 text-[#C51114BD]" />
          <span className="text-base font-medium">Oop! No found Data</span>
        </div>
      </Container>
    </section>
  );
};

export default NotFoundData;
