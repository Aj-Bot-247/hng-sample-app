# Use a lightweight base image for Node.js
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy the rest of the application code
COPY . .

# Expose the internal port. This confirms the port is 3000!
EXPOSE 3000

# Command to run the application
CMD ["npm", "start"]
