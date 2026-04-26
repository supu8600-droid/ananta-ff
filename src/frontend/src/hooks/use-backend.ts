import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";

export function useBackendActor() {
  return useActor(createActor);
}

// Placeholder hooks — extend as backend methods are added
export function useBackendHealth() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      if (!actor) return null;
      return true;
    },
    enabled: !!actor && !isFetching,
  });
}
