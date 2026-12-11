import prisma from "@/lib/db";
import { createTRPCRouter, protectedProcedure } from "../init";
import { inngest } from "@/inngest/client";

export const appRouter = createTRPCRouter({

  testAI: protectedProcedure.mutation( async () => {
    await inngest.send({
      name: "execute/ai"
    });

    return { success: true, message: "job queued"};
  }),
  getWorkflows: protectedProcedure.query(() => {
    return prisma.workflow.findMany();
  }),
  createWorkflow: protectedProcedure.mutation( async () => {
    await inngest.send({
    name: "app/task.created",
    data: { id: "task_001" },
  });

    return prisma.workflow.create({
      data: {
        name: "test-workflow",
      },
    });
  }),
});

export type AppRouter = typeof appRouter;