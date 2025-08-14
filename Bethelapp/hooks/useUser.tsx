import { getCachedUser, registerCallback } from "@/storage/user";
import { useSyncExternalStore } from "react";

export default function useUser() {
  return useSyncExternalStore(registerCallback, getCachedUser);
}