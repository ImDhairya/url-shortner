FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Expose the port your app runs on
EXPOSE 8080

# Set environment variables (optional, override in docker-compose or docker run)
ENV NODE_ENV=production

# Run migrations, then start the app
CMD ["sh", "-c", "npx drizzle-kit push && npm start"]
