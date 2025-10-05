import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Mytest() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/RegisterAdmin/helloworld/')
      .then(response => {
        setMessage(response.data.message);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h1>Hello, World!</h1>
      <p>{message}</p>
    </div>
  );
}

export default Mytest;