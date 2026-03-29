/**
 * Shared TypeScript type definitions for the Portfolio Template
 */

// ============================================
// Component Props Types
// ============================================

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

// ============================================
// Navigation Types
// ============================================

export interface NavLink {
  key: string;
  href: string;
}

// ============================================
// Icon Component Props
// ============================================

export interface IconProps {
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
}
