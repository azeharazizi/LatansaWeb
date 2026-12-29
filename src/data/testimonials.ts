export interface TestimonialItem {
  id: string;
  parentName: string;
  childProgram: string;
  quote: string;
  photoUrl?: string;
  approvedForPublication: boolean;
}

/**
 * PRD Section 8 & Section 13 Rule:
 * "If testimonials have not been collected, do not invent any.
 *  Hide the section until verified testimonials are available."
 *
 * Add verified, parent-approved testimonials here when collected.
 */
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];
