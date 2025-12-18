import React from 'react';
import './Container.css';

function Container({ children }) {
  return (
    <section className="main-container">
      {children}
    </section>
  );
}

export default Container;