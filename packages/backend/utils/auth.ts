import {
  GenericActionCtx,
  GenericMutationCtx,
  GenericQueryCtx,
} from "convex/server";
import {ConvexError} from "convex/values";

export const checkAuth = async (
  ctx: GenericActionCtx<any> | GenericQueryCtx<any> | GenericMutationCtx<any>,
) => {
  const identity = await ctx.auth.getUserIdentity();
  if (identity === null) {
    throw new ConvexError({
      message: "Not authenticated",
      code: "not_authenticated",
    });
  }

  return identity;
};
