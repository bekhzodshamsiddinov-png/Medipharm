import { appendToList } from "@/lib/storage";
import type { ContactPayload, StoredSubmission, SubmitResult } from "@/types";

const STORAGE_KEY = "medipharm_contact_messages";

/**
 * contactService — abstraction over the general Contact page form.
 * See `inquiryService` for the Phase 1 → Phase 2 migration notes.
 */
export const contactService = {
  async submit(payload: ContactPayload): Promise<SubmitResult> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    try {
      const record: StoredSubmission<ContactPayload> = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        submittedAt: new Date().toISOString(),
        type: "contact",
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
