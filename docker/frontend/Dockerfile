FROM node:24.19-bookworm-slim

RUN apt-get update && \
    apt-get install -y git vim sudo

RUN echo "node ALL=(ALL) NOPASSWORD:ALL" >> /etc/sudoers

RUN mkdir -p /app/frontend/node_modules && sudo chown -R node:node /app

USER node
WORKDIR /app/frontend
COPY --chown=node:node frontend/package*.json ./
RUN npm install

RUN echo "alias ls='ls --color=auto'" >> ~/.bashrc

CMD ["/bin/bash"]
