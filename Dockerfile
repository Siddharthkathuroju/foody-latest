# multi-stage Dockerfile for a Next.js app (npm)
FROM node:20-slim AS builder
WORKDIR /app

# Build-time args for Supabase (pass these with --build-arg). These are
# safe for the public anon key / project URL, but do NOT bake secret service
# role keys into the image. Prefer passing sensitive server keys at runtime.
ARG SUPABASE_URL
ARG SUPABASE_ANON_KEY

# Make the values available as env vars during build so server-side code
# that runs at build-time (prerender) can create the Supabase client.
ENV SUPABASE_URL=${SUPABASE_URL}
ENV NEXT_PUBLIC_SUPABASE_URL=${SUPABASE_URL}
ENV SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}

# copy package metadata first to leverage Docker cache
COPY package*.json ./

# install deps (uses package-lock.json if present)
RUN if [ -f package-lock.json ]; then npm ci --prefer-offline --no-audit --progress=false; else npm install --no-audit --progress=false; fi

# copy source and build
COPY . .
RUN npm run build

# production image
FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
EXPOSE 3000

# copy only what is needed for runtime
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# set a non-root user (optional, image has 'node' user)
USER node

# runtime command (expects NEXT_PUBLIC_* env vars to be provided at runtime)
CMD ["npm", "run", "start"]