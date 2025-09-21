import {z} from 'zod'


export const userTokenSchema = z.object({
  userId: z.string().uuid("Invalid userId"),
});
