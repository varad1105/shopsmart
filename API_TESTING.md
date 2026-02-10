# ShopSmart API Testing Guide

## 🧪 Testing API Endpoints

Use any of these tools to test the API:
- **Postman** - https://www.postman.com/
- **Insomnia** - https://insomnia.rest/
- **cURL** - Command line
- **Thunder Client** - VS Code extension

## 📝 Base URL
```
http://localhost:5000
```

---

## 🔐 Authentication Endpoints

### 1. Sign Up
**Endpoint:** `POST /auth/signup`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "message": "User already exists"
}
```

---

### 2. Login
**Endpoint:** `POST /auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <your_token_here>
```

**Success Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "savedProducts": [],
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

**Error Response (401):**
```json
{
  "message": "Token is not valid"
}
```

---

## 🔍 Search Endpoint

### Search Products
**Endpoint:** `GET /search?query=phone`

**Query Parameters:**
- `query` (required) - Product name to search

**Success Response (200):**
```json
{
  "query": "phone",
  "results": [
    {
      "id": "product_123",
      "name": "iPhone 15 Pro Max",
      "price": "1199",
      "image": "https://...",
      "link": "https://amazon.com/...",
      "store": "Amazon",
      "rating": 4.5
    },
    {
      "id": "product_124",
      "name": "Samsung Galaxy S24",
      "price": "999",
      "image": "https://...",
      "link": "https://bestbuy.com/...",
      "store": "Best Buy",
      "rating": 4.3
    }
  ],
  "totalResults": 2
}
```

**Error Response (404):**
```json
{
  "message": "No products found"
}
```

---

## 💾 Product Endpoints

### 1. Save Product
**Endpoint:** `POST /products/save`

**Headers:**
```
Authorization: Bearer <your_token_here>
Content-Type: application/json
```

**Request:**
```json
{
  "productId": "product_123",
  "productName": "iPhone 15 Pro Max",
  "price": "1199",
  "image": "https://...",
  "link": "https://amazon.com/...",
  "store": "Amazon"
}
```

**Success Response (200):**
```json
{
  "message": "Product saved successfully",
  "savedProducts": [
    {
      "productId": "product_123",
      "productName": "iPhone 15 Pro Max",
      "price": "1199",
      "image": "https://...",
      "link": "https://amazon.com/...",
      "store": "Amazon",
      "savedAt": "2024-01-15T10:35:00.000Z"
    }
  ]
}
```

**Error Response (400):**
```json
{
  "message": "Product already saved"
}
```

---

### 2. Get Saved Products
**Endpoint:** `GET /products/saved`

**Headers:**
```
Authorization: Bearer <your_token_here>
```

**Success Response (200):**
```json
[
  {
    "productId": "product_123",
    "productName": "iPhone 15 Pro Max",
    "price": "1199",
    "image": "https://...",
    "link": "https://amazon.com/...",
    "store": "Amazon",
    "savedAt": "2024-01-15T10:35:00.000Z"
  },
  {
    "productId": "product_124",
    "productName": "Samsung Galaxy S24",
    "price": "999",
    "image": "https://...",
    "link": "https://bestbuy.com/...",
    "store": "Best Buy",
    "savedAt": "2024-01-15T10:40:00.000Z"
  }
]
```

---

### 3. Remove Saved Product
**Endpoint:** `DELETE /products/saved/:productId`

**Headers:**
```
Authorization: Bearer <your_token_here>
```

**URL Example:**
```
DELETE /products/saved/product_123
```

**Success Response (200):**
```json
{
  "message": "Product removed",
  "savedProducts": []
}
```

---

## 🧪 cURL Examples

### Sign Up
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Search Products
```bash
curl -X GET "http://localhost:5000/search?query=phone"
```

### Get Current User
```bash
curl -X GET http://localhost:5000/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Save Product
```bash
curl -X POST http://localhost:5000/products/save \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productId": "product_123",
    "productName": "iPhone 15 Pro Max",
    "price": "1199",
    "image": "https://...",
    "link": "https://amazon.com/...",
    "store": "Amazon"
  }'
```

### Get Saved Products
```bash
curl -X GET http://localhost:5000/products/saved \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Remove Saved Product
```bash
curl -X DELETE http://localhost:5000/products/saved/product_123 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔄 Complete User Flow Test

### Step 1: Sign Up
```bash
# Get token from signup response
TOKEN=$(curl -s -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "confirmPassword": "test123"
  }' | jq -r '.token')

echo "Token: $TOKEN"
```

### Step 2: Search Products
```bash
curl -X GET "http://localhost:5000/search?query=laptop"
```

### Step 3: Save a Product
```bash
curl -X POST http://localhost:5000/products/save \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "productId": "product_1",
    "productName": "MacBook Pro",
    "price": "1999",
    "image": "https://...",
    "link": "https://apple.com/...",
    "store": "Apple"
  }'
```

### Step 4: Get Saved Products
```bash
curl -X GET http://localhost:5000/products/saved \
  -H "Authorization: Bearer $TOKEN"
```

### Step 5: Remove Saved Product
```bash
curl -X DELETE http://localhost:5000/products/saved/product_1 \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📊 Response Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful GET/POST/DELETE |
| 201 | Created | User registered successfully |
| 400 | Bad Request | Invalid input or duplicate user |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Product not found |
| 500 | Server Error | Database connection error |

---

## 🔑 Authentication Token

After login/signup, you'll receive a JWT token. Use it in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token expires in 7 days.

---

## 🐛 Common Issues

### Issue: "Token is not valid"
- **Solution**: Token may have expired. Login again to get a new token.

### Issue: "User already exists"
- **Solution**: Use a different email address or login instead.

### Issue: "No products found"
- **Solution**: Try a different search query or check SERP API key.

### Issue: "Product already saved"
- **Solution**: Product is already in favorites. Remove it first if needed.

---

## 📝 Testing Checklist

- [ ] Sign up with new user
- [ ] Login with correct credentials
- [ ] Login with wrong password (should fail)
- [ ] Search for products
- [ ] Save a product
- [ ] Get saved products
- [ ] Remove saved product
- [ ] Get current user info
- [ ] Test with invalid token (should fail)
- [ ] Test without token (should fail)

---

## 🎯 Performance Testing

### Measure Response Times
```bash
# Time a search request
time curl -X GET "http://localhost:5000/search?query=phone"

# Time a save request
time curl -X POST http://localhost:5000/products/save \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{...}'
```

**Expected Times:**
- Search: 5-10 seconds (SERP API)
- Save: < 500ms
- Login: < 500ms
- Get Saved: < 500ms

---

Happy Testing! 🎉
