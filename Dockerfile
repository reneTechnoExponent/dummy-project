# Sandbox image for OpenHands (Option B)
FROM node:20-slim
RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*
WORKDIR /workspace
COPY package.json ./
COPY . .
CMD ["npm","test"]
