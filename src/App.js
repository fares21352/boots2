import React from 'react';
import { Card, Container } from 'react-bootstrap';
import Name from './name';
import Price from './price';
import Description from './Description';
import Image from './image';

// Change your name here
const firstName = "Yazid"; // Leave "" to test the "Hello, there!" case
const profileImage = "https://via.placeholder.com/100?text=Hi"; // Image when name is set

function App() {
  return (
    <Container className="mt-5">
      <Card style={{ width: '22rem', margin: 'auto', boxShadow: '0px 4px 10px rgba(0,0,0,0.2)' }}>
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="text-center mt-4">
        {firstName ? <h3>Hello, {firstName}!</h3> : <h3>Hello, there!</h3>}
        {firstName && <img src={profileImage} alt="Greeting" style={{ borderRadius: '50%', marginTop: '10px' }} />}
      </div>
    </Container>
  );
}

export default App;
