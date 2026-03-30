import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { RuleCategory, ServerInfo, StaffMember, Step } from "../backend";
import { useActor } from "./useActor";

export function useServerInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ServerInfo[]>({
    queryKey: ["serverInfo"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getServerInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRuleCategories() {
  const { actor, isFetching } = useActor();
  return useQuery<RuleCategory[]>({
    queryKey: ["ruleCategories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRuleCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStaffMembers() {
  const { actor, isFetching } = useActor();
  return useQuery<StaffMember[]>({
    queryKey: ["staffMembers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStaffMembers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSteps() {
  const { actor, isFetching } = useActor();
  return useQuery<Step[]>({
    queryKey: ["steps"],
    queryFn: async () => {
      if (!actor) return [];
      const steps = await actor.getSteps();
      return steps.sort((a, b) => Number(a.stepOrder) - Number(b.stepOrder));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateServerInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, ip, description, discord }: ServerInfo) => {
      if (!actor) throw new Error("No actor");
      return actor.updateServerInfo(name, ip, description, discord);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["serverInfo"] }),
  });
}

export function useAddRuleCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ category, rules }: RuleCategory) => {
      if (!actor) throw new Error("No actor");
      return actor.addRuleCategory(category, rules);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["ruleCategories"] }),
  });
}

export function useRemoveRuleCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (category: string) => {
      if (!actor) throw new Error("No actor");
      return actor.removeRuleCategory(category);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["ruleCategories"] }),
  });
}

export function useAddStaffMember() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, role, avatar }: StaffMember) => {
      if (!actor) throw new Error("No actor");
      return actor.addStaffMember(name, role, avatar);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["staffMembers"] }),
  });
}

export function useRemoveStaffMember() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("No actor");
      return actor.removeStaffMember(name);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["staffMembers"] }),
  });
}

export function useAddStep() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ stepOrder, description }: Step) => {
      if (!actor) throw new Error("No actor");
      return actor.addStep(stepOrder, description);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["steps"] }),
  });
}

export function useRemoveStep() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (stepOrder: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.removeStep(stepOrder);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["steps"] }),
  });
}
