FROM node:20-alpine

WORKDIR /app

COPY backend ./backend
COPY frontend ./frontend

RUN npm install --prefix backend
RUN npm install --prefix frontend

EXPOSE 4000 5173

CMD ["sh", "-c", "npm run dev --prefix backend & npm run dev --prefix frontend -- --host 0.0.0.0"]
