# Convex Backend for Clerk Expo Demo

This is a minimal Convex backend demonstrating integration with Clerk authentication.

## Schema

The database has a single `items` table:

```typescript
items: {
  name: string;
  description?: string;
  userId: string;
}
```

## Functions

### Queries

- `items.list` - Returns all items from the database

## Setup

1. Install Convex CLI:
```bash
npm install -g convex
```

2. Initialize/deploy:
```bash
npx convex dev
```

This will:
- Create a new Convex project (if needed)
- Deploy the schema and functions
- Provide you with a deployment URL

3. Copy the deployment URL to your app's `.env` file:
```
EXPO_PUBLIC_CONVEX_URL=your_convex_url_here
```

## Clerk Integration

The `auth.config.ts` file configures Clerk authentication for Convex. The Expo app uses `ConvexProviderWithClerk` to automatically pass authentication tokens to Convex.

## Adding Sample Data

You can add items directly in the Convex dashboard or create a mutation:

```typescript
// convex/items.ts
export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");
    
    return await ctx.db.insert("items", {
      name: args.name,
      description: args.description,
      userId: identity.subject,
    });
  },
});
```
