// Simple in-memory rate limiter
// For production, use Redis or a dedicated rate limiting service

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

const store: RateLimitStore = {};

export interface RateLimitConfig {
  interval: number; // Time window in milliseconds
  uniqueTokenPerInterval: number; // Max requests per interval
}

export async function rateLimit(
  identifier: string,
  config: RateLimitConfig = {
    interval: 60 * 1000, // 1 minute
    uniqueTokenPerInterval: 30, // 30 requests per minute
  }
): Promise<{ success: boolean; remaining: number; reset: number }> {
  const now = Date.now();
  const key = identifier;

  // Clean up old entries
  if (store[key] && store[key].resetTime < now) {
    delete store[key];
  }

  // Initialize or get current state
  if (!store[key]) {
    store[key] = {
      count: 0,
      resetTime: now + config.interval,
    };
  }

  const current = store[key];

  // Check if limit exceeded
  if (current.count >= config.uniqueTokenPerInterval) {
    return {
      success: false,
      remaining: 0,
      reset: current.resetTime,
    };
  }

  // Increment counter
  current.count++;

  return {
    success: true,
    remaining: config.uniqueTokenPerInterval - current.count,
    reset: current.resetTime,
  };
}
