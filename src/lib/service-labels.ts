import type { ServiceType } from "./services-data";

/** English labels for SMM metrics (followers, likes, views, …). */
export const SERVICE_METRIC_LABELS: Record<ServiceType, string> = {
  followers: "Followers",
  likes: "Likes",
  views: "Views",
  comments: "Comments",
  subscribers: "Subscribers",
  members: "Members",
  shares: "Shares",
};

export function metricLabel(type: ServiceType): string {
  return SERVICE_METRIC_LABELS[type];
}
