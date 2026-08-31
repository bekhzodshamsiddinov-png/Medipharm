import { appendToList } from "@/lib/storage";
import type { InquiryPayload, StoredSubmission, SubmitResult } from "@/types";

const STORAGE_KEY = "medipharm_inquiries";

/**
 * inquiryService — abstraction over the product inquiry ("Contact Sales")
 * submission flow.
 *
 * PHASE 1: persists to localStorage as a demo/local repository so the UI
 * can be fully exercised without a backend.
 * PHASE 2: `submit()` will POST to a real API route backed by the database
 * and an email/CRM integration. The calling components will not change.
 */
export const inquiryService = {
  async submit(payload: InquiryPayload): Promise<SubmitResult> {
    // Simulate network latency for a realistic loading state.
    await new Promise((resolve) => setTimeout(resolve, 600));

    try {
      const record: StoredSubmission<InquiryPayload> = {
        id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        submittedAt: new Date().toISOString(),
        type: "inquiry",
        payload,
      };
      const ok = appendToList(STORAGE_KEY, record);
      if (!ok) {
        return { success: false, message: "storage_unavailable" };
      }
      return { success: true, message: "submitted" };
    } catch {
      return { success: false, message: "unknown_error" };
    }
  },
};
