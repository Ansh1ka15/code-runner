FROM oven/bun:1

RUN apt-get update && \
    apt-get install -y \
    build-essential \
    gcc \
    g++ \
    python3 \
    nodejs \
    npm \
    default-jdk && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json bun.lock ./

RUN bun install

COPY . .

RUN bun run build

CMD ["bun", "run", "src/index.ts"]