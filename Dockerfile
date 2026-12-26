# step 1: Node.js base image
FROM node:22                 //Select the environment node.js

# step2: Working directory
WORKDIR /app                 //create the working folder in container

# step3: Copy package files
COPY package*.json ./         //copies the file

# step4: Install dependencies
RUN npm Install                   

# step5: Copy remaining files
COPY . .

# step6: Backend port
EXPOSE 8000        

# step7: Start backend
CMD ["npm", "Start"]