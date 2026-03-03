FROM node:18-alpine

WORKDIR /app

# Copy all files first
COPY . .

# Install root dependencies
RUN npm install

# Install server dependencies
RUN cd server && npm install && cd ..

# Build frontend
RUN npm run build

# Expose port
EXPOSE 5001

# Start server
CMD ["node", "server/index.js"]
