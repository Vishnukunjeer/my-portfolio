# Step 1: Base image
FROM node:18-alpine AS build

# Step 2: Work directory
WORKDIR /app

# Step 3: Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy all project files
COPY . .

# Step 5: Build the app
RUN npm run build

# Step 6: Use NGINX to serve static files
FROM nginx:alpine

# Copy build output from previous stage to nginx folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 for web traffic
EXPOSE 80

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]
