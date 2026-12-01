FROM node:26-slim

WORKDIR /my-app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 5173

CMD ["npm" , "run" , "dev"]