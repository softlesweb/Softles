import { createRevalidateHandler } from "@softles/reviews/revalidate";

// The Softles Reviews hub calls this, signed with SOFTLES_REVIEWS_REVALIDATE_SECRET,
// when reviews change, so the homepage section refreshes without a redeploy.
export const POST = createRevalidateHandler();
