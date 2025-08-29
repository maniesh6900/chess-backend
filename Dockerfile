# Stage 1: Build the TypeScript code
FROM node:18-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application files
COPY . .


# Stage 2: Run the built code
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy only the compiled JavaScript files from the builder stage
COPY --from=builder /app/dist ./dist

# Copy package.json and re-install production dependencies
COPY package*.json ./
RUN npm install --only=production

# Expose the port your WebSocket server runs on


# Command to run the server
CMD ["node", "dist/index.js"]