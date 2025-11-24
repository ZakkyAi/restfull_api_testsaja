# RESTful API

A simple RESTful API built with Express.js.

## Project Structure

```
RESTFULL_API/
├── server.js                 # Main entry point
├── package.json              # Project dependencies
├── .env                      # Environment variables
├── routes/
│   ├── index.js             # Main routes file
│   ├── userRoutes.js        # User routes
│   └── productRoutes.js     # Product routes
├── controllers/
│   ├── userController.js    # User controller logic
│   └── productController.js # Product controller logic
└── README.md                # Project documentation
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) For development with auto-reload:
```bash
npm install --save-dev nodemon
```

## Running the API

### Development mode with nodemon:
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

### Health Check
- `GET /health` - Check API status

## Example Usage

### Get all users
```bash
curl http://localhost:3000/api/users
```

### Create a user
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Get all products
```bash
curl http://localhost:3000/api/products
```

### Create a product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 999.99, "category": "Electronics"}'
```

## Environment Variables

Configure in `.env` file:
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (development/production)
