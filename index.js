'use strict';

import express from 'express';
const app = express();

// define endpoint for exercise 1 here
app.get('/math/circle/:r', (req, res) => {
//TODO1  
  const radius = Number(req.params.r);

  if (!Number.isFinite(radius) || radius < 0) {
    return res.status(400).json({
      error: 'Promień musi być liczbą dodatnią'
    });
  }

  const area = Math.PI * radius ** 2;
  const circumference = 2 * Math.PI * radius;

  return res.json({
    area: area.toFixed(2),
    circumference: circumference.toFixed(2)
  });
});

//TODO2

app.get('/math/rectangle/:width/:height', (req, res) => {

  const width = Number(req.params.width);
  const height = Number(req.params.height);

  if (!Number.isFinite(width) || !Number.isFinite(height) ||
      width <= 0 || height <= 0) {
    return res.status(400).json({
      error: 'Szerokość i wysokość muszą być liczbami dodatnimi'
    });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  return res.json({
    area: area,
    perimeter: perimeter
  });
});

//TODO3
app.get('/math/power/:base/:exponent', (req, res) => {

  const base = Number(req.params.base);
  const exponent = Number(req.params.exponent);

  if (!Number.isFinite(base) || !Number.isFinite(exponent)) {
    return res.status(400).json({
      error: 'Złe dane wejściowe'
    });
  }

  const result = Math.pow(base, exponent);

  if (!Number.isFinite(result)) {
    return res.status(400).json({
      error: 'Złe dane wejściowe'
    });
  }

  if (req.query.root === 'true') {

    if (base < 0) {
      return res.status(400).json({
        error: 'Invalid input'
      });
    }

    return res.json({
      result: result,
      root: Math.sqrt(base)
    });
  }

  return res.json({
    result: result
  });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});