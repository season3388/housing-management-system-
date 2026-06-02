import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  services: router({
    list: publicProcedure.query(() => db.getServices()),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getServiceById(input.id)),
  }),

  cases: router({
    list: publicProcedure.query(() => db.getCases()),
    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getCaseById(input.id)),
    getImages: publicProcedure
      .input(z.object({ caseId: z.number() }))
      .query(({ input }) => db.getCaseImages(input.caseId)),
  }),

  inquiries: router({
    list: protectedProcedure.query(({ ctx }) =>
      db.getInquiriesByUserId(ctx.user.id)
    ),
    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getInquiryById(input.id)),
    create: protectedProcedure
      .input(z.object({
        name: z.string(),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string(),
        message: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        return db.createInquiry({
          userId: ctx.user.id,
          name: input.name,
          email: input.email,
          phone: input.phone,
          subject: input.subject,
          message: input.message,
        });
      }),
    getAllForAdmin: protectedProcedure
      .use(async ({ ctx, next }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN" });
        }
        return next({ ctx });
      })
      .query(() => db.getAllInquiries()),
  }),

  replies: router({
    getByInquiry: publicProcedure
      .input(z.object({ inquiryId: z.number() }))
      .query(({ input }) => db.getRepliesByInquiryId(input.inquiryId)),
    create: protectedProcedure
      .use(async ({ ctx, next }) => {
        if (ctx.user.role !== "admin") {
          throw new TRPCError({ code: "FORBIDDEN" });
        }
        return next({ ctx });
      })
      .input(z.object({
        inquiryId: z.number(),
        content: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        const result = await db.createReply({
          inquiryId: input.inquiryId,
          userId: ctx.user.id,
          content: input.content,
        });
        await db.updateInquiryStatus(input.inquiryId, "replied");
        return result;
      }),
  }),
});

export type AppRouter = typeof appRouter;
