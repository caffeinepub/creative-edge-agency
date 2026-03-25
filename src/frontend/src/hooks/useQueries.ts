import { useMutation } from "@tanstack/react-query";
import { Service, type Submission } from "../backend";
import { useActor } from "./useActor";

export { Service };
export type { Submission };

export function useSubmitForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (submission: Submission) => {
      if (!actor) throw new Error("Not connected");
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      await actor.submitForm(id, submission);
    },
  });
}
