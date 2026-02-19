// components/Greeting.tsx
import React from 'react';

type GreetingProps = {
  name: string; // name must be a string
};

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div className="greeting">Hello, {name}!</div>;
};

export default Greeting;
