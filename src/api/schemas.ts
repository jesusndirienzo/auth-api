import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number(),
  createdAt: z.string(),
  username: z.string(),
})

export const BandSchema = z.object({
  id: z.number(),
  createdAt: z.string(),
  name: z.string(),
  gigs: z.array(z.object({})),
})

export const GigSchema = z.object({
  id: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  venue: z.string(),
  date: z.string(),
  bandId: z.number(),
  band: z.object({}),
})

export const UserWithRelationsSchema = UserSchema.extend({
  following: z.array(BandSchema),
  attending: z.array(GigSchema),
})

export const BandWithRelationsSchema = BandSchema.extend({
  followedBy: z.array(UserSchema),
})

export const GigWithRelationsSchema = GigSchema.extend({
  band: BandSchema,
  attendees: z.array(UserSchema),
})
