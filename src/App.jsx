import React from "react";
import { Card, Container } from "react-bootstrap";
import NavbarAlternative from "./NavbarAlternative";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

import products from "./Products";

// 👉 Your name here
const firstName = "Mamido";

function App() {
  return (
    <>
    <NavbarAlternative />
    <div className="app-wrapper">
      <Container>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          {products.map((p) => (
            <Card key={p.id} className="product-card">
              <Image image={p.image} name={p.name} />

              <Card.Body>
                <Name name={p.name} />
                <Price price={p.price} />
                <hr className="card-divider" />
                <Description description={p.description} />
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* Greeting Section */}
        <h1 className="greeting-title">
          Hello, {firstName ? firstName : "there!"}
        </h1>

        {firstName && (
          <img
            src="https://media.tenor.com/OxWf1i4OJ2sAAAAM/wave-hello.gif"
            className="hello-img"
            alt="hello"
          />
        )}
      </Container>
    </div>
    </>
  );
}

export default App;
