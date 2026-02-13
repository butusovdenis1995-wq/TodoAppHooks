import React from "react";
import { formatDistanceToNowStrict } from "date-fns";

export default function Data({ taskCreated }) {
  function formatTaskTime(taskCreated) {
    if (!taskCreated) return "created just now";
    const date = new Date(taskCreated);
    const timeAgo = formatDistanceToNowStrict(date, {
      addSuffix: true,
      roundingMethod: "floor",
    });
    return `created ${timeAgo}`;
  }

  return <span>{formatTaskTime(taskCreated)}</span>;
}
