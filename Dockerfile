FROM node:lts-alpine
WORKDIR /proyecto-kanban-AntenehRocha
COPY package*.json ./
RUN npm install
COPY ./src ./src
CMD ["node", "./src/js-back/servidor.js"]
