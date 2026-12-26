FROM node:24-bookworm

# TinyTeX prerequisites
RUN apt-get update && apt-get install -y --no-install-recommends \
    wget \
    perl \
    xz-utils \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# TinyTeX installation
ENV TINYTEX_DIST=TinyTeX-0

RUN wget -qO- https://tinytex.yihui.org/install-bin-unix.sh | sh

# Executables for TinyTeX
ENV PATH="/root/bin:${PATH}"

# LaTeX engine and needed packages
RUN tlmgr install \
    latex-bin \
    latex \
    latexconfig \
    latex-fonts \
    geometry \
    enumitem \
    hyperref \
    titlesec \
    psnfss \
    xcolor

# Enable pnpm
RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY tsconfig.json ./
COPY src ./src

RUN pnpm build
RUN mkdir -p app/workspaces

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["node", "dist/server.js"]